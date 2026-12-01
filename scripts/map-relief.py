"""Paint a regional atlas plate from elevation tiles and Natural Earth hydrography."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import io
import json
import math
from pathlib import Path
from urllib.request import urlopen

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("region", type=Path, help="JSON with image and west/south/east/north bounds")
parser.add_argument("--cache", type=Path, required=True, help="directory for downloaded source files")
parser.add_argument("--overview", action="store_true", help="paint the optional wider context sheet")
parser.add_argument("--width", type=int, default=1800)
parser.add_argument("--zoom", type=int, default=7, help="Terrarium source tile zoom")
args = parser.parse_args()
region = json.loads(args.region.read_text())
if args.overview:
    region = region["overview"]
west, south, east, north = region["bounds"]
width = args.width
midlat = (south + north) / 2
height = round(width * (north - south) / ((east - west) * math.cos(math.radians(midlat))))
args.cache.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(37)


def cached(url, name):
    path = args.cache / name
    if not path.exists():
        with urlopen(url, timeout=45) as response:
            data = response.read()
        tmp = path.with_suffix(".part")
        tmp.write_bytes(data)
        tmp.replace(path)
    return path.read_bytes()


def elevation():
    count = 2 ** args.zoom
    lon = west + (np.arange(width) + .5) * (east - west) / width
    lat = north - (np.arange(height) + .5) * (north - south) / height
    x = (lon + 180) / 360 * count * 256 - .5
    y = (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2 * count * 256 - .5
    x = np.clip(x, 0, count*256-1)
    y = np.clip(y, 0, count*256-1)
    x0, x1 = int(x.min() // 256), int(x.max() // 256)
    y0, y1 = int(y.min() // 256), int(y.max() // 256)
    mosaic = np.empty(((y1-y0+1)*256, (x1-x0+1)*256), dtype=np.float32)

    def tile(xy):
        tx, ty = xy
        url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{args.zoom}/{tx}/{ty}.png"
        raw = cached(url, f"dem-{args.zoom}-{tx}-{ty}.png")
        rgb = np.asarray(Image.open(io.BytesIO(raw)).convert("RGB"), dtype=np.float32)
        return tx, ty, rgb[:,:,0]*256 + rgb[:,:,1] + rgb[:,:,2]/256 - 32768

    with ThreadPoolExecutor(max_workers=5) as pool:
        for tx, ty, tile_dem in pool.map(tile, [(a,b) for a in range(x0,x1+1) for b in range(y0,y1+1)]):
            row, col = (ty-y0)*256, (tx-x0)*256
            mosaic[row:row+256, col:col+256] = tile_dem
    coords = np.meshgrid(y - y0*256, x - x0*256, indexing="ij")
    return map_coordinates(mosaic, coords, order=1, mode="nearest")


def vectors(layer):
    name = "ne_10m_" + layer + ".geojson"
    url = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/" + name
    return json.loads(cached(url, name))["features"]


def page_points(coords):
    p = np.asarray(coords)
    if (p[:,0].max() < west or p[:,0].min() > east or
            p[:,1].max() < south or p[:,1].min() > north):
        return []
    return list(zip((p[:,0]-west)*width/(east-west), (north-p[:,1])*height/(north-south)))


def masks():
    land = Image.new("L", (width,height))
    pen = ImageDraw.Draw(land)
    for f in vectors("land"):
        geom = f["geometry"]
        polygons = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
        for polygon in polygons:
            for idx, ring in enumerate(polygon):
                points = page_points(ring)
                if points:
                    pen.polygon(points, fill=255 if idx == 0 else 0)
    rivers = Image.new("L", (width,height))
    pen = ImageDraw.Draw(rivers)
    for f in vectors("rivers_lake_centerlines"):
        geom = f["geometry"]
        lines = geom["coordinates"] if geom["type"] == "MultiLineString" else [geom["coordinates"]]
        for line in lines:
            points = page_points(line)
            if points:
                major = f["properties"]["scalerank"] <= 4
                pen.line(points, fill=190 if major else 110, width=2 if major else 1)
    return np.asarray(land)>0, gaussian_filter(np.asarray(rivers,dtype=float)/255, .52)


def wash(cell_size):
    coarse = rng.normal(128, 28, (height//cell_size+2, width//cell_size+2)).clip(0,255).astype('uint8')
    return (np.asarray(Image.fromarray(coarse).resize((width,height), Image.Resampling.BICUBIC)).astype(float)-128)/28


def palette(field, levels, colors):
    return np.stack([np.interp(field, levels, np.array(colors)[:,i]) for i in range(3)], axis=-1)


def paint():
    dem = elevation()
    land, rivers = masks()
    # Broad pigment blooms and broken washes follow the relief. All marks on the
    # published map are separate vectors, so the paper texture never blurs type.
    bloom = .56*wash(95) + .33*wash(34) + .18*wash(11)
    pigment = gaussian_filter(np.maximum(dem,0), 1.4) + 55*bloom
    colors = palette(pigment, [-80, 30, 180, 500, 1000, 1700, 2500, 4000],
                     [(251,240,208),(243,231,194),(220,219,174),(190,204,164),
                      (172,190,154),(183,179,151),(199,184,162),(240,223,197)])
    relief = np.zeros_like(dem)
    for radius, strength in [(1.4,.55),(4,.43),(13,.28)]:
        dy, dx = np.gradient(gaussian_filter(np.maximum(dem,0), radius))
        relief += strength * np.tanh((dx + .9*dy)/67)
    colors += relief[:,:,None] * np.array([40,37,32])
    colors += bloom[:,:,None] * np.array([5,4,3])
    coast = distance_transform_edt(~land) * (1800/width)
    depth = np.maximum(-dem,0)
    ocean = palette(np.sqrt(depth) + 2.7*np.sqrt(coast) + bloom*4, [0,14,40,80,150],
                    [(210,224,200),(178,210,197),(152,193,186),(135,177,177),(125,164,169)])
    # A broken rim of pigment collects at the waterline.
    ocean -= (7*np.exp(-coast/2))[:,:,None]
    colors = np.where(land[:,:,None],colors,ocean)
    colors += (bloom*3 + wash(4)*1.2 + rng.normal(0,1.8,dem.shape))[:,:,None]
    ink = (rivers * land * .72)[:,:,None]
    colors = colors*(1-ink) + np.array([86,143,140])*ink
    image = Image.fromarray(np.uint8(np.clip(colors,0,255)))
    if region.get("outline"):
        country_file = "ne_10m_admin_0_countries.geojson"
        base = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/"
        countries = json.loads(cached(base + country_file, country_file))["features"]
        geometry = next(f["geometry"] for f in countries if f["properties"]["ADMIN"] == region["outline"])
        polygons = geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]]
        pen = ImageDraw.Draw(image)
        for polygon in polygons:
            points = page_points(polygon[0])
            if points:
                pen.line(points, fill=(126, 122, 98), width=max(2, width//800))
    out = args.region.parent / Path(region["image"]).name
    image.save(out, quality=89, method=6)
    print(f"{out}: {width} × {height}, {out.stat().st_size//1024} KiB")


if __name__ == "__main__":
    paint()
