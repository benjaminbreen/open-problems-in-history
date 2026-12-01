import { esc } from "../render.js";

import { markerPaths } from "../../assets/shared/maps/markers.js";

export const atlasCredits =
  'Relief from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen Terrain and its data providers</a>, including NOAA’s ETOPO1. Coastlines and waterways from <a href="https://www.naturalearthdata.com/">Natural Earth</a>.';

// The miniature uses the same coordinates as the map. Its box shows the
// article extent even when the two views use different image proportions.
function locator(region) {
  const wide = region.overview;
  if (!wide) return "";
  const [west, south, east, north] = wide.extent;
  const cos = Math.cos(((north + south) * Math.PI) / 360);
  const scale = Math.min(74 / ((east - west) * cos), 44 / (north - south));
  const x = (lon) => 40 + (lon - (west + east) / 2) * cos * scale;
  const y = (lat) => 25 - (lat - (south + north) / 2) * scale;
  const [w, s, e, n] = wide.bounds;
  const [left, bottom, right, top] = region.extent;
  const route = wide.locatorRoute;
  return `<button type="button" class="atlas-locator" data-action="overview" aria-label="Show ${esc(wide.name)}" title="Show ${esc(wide.name)}" aria-pressed="false">
    <svg viewBox="0 0 80 50" aria-hidden="true"><image href="${esc(wide.image)}" x="${x(w)}" y="${y(n)}" width="${x(e) - x(w)}" height="${y(s) - y(n)}" preserveAspectRatio="none"/>
    <rect x="${x(left)}" y="${y(top)}" width="${x(right) - x(left)}" height="${y(bottom) - y(top)}" class="atlas-locator-box"/>
    ${route ? `<polyline points="${route.map(([lo, la]) => x(lo) + "," + y(la)).join(" ")}"/><circle cx="${x(route.at(-1)[0])}" cy="${y(route.at(-1)[1])}" r="2"/>` : ""}
    </svg></button>`;
}

// The page supplies the geography and legend. All plates share the same viewer.
export function atlasFigure({
  title,
  period,
  region,
  legend,
  description,
  credits,
  places,
  inspectLabel = "Inspect a place",
  titleId,
  controls = "",
  areas = [],
  finder = true,
  initialPlaces = places,
}) {
  const options = [...places]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((place) => `<option value="${esc(place.id)}">${esc(place.name)}</option>`)
    .join("");
  // Supply a geographic first paint even before the interactive module loads.
  const [left, bottom, right, top] = region.extent;
  const [w, s, e, n] = region.bounds;
  const sx = 960 / (right - left),
    sy = sx / Math.cos(((top + bottom) * Math.PI) / 360);
  const x = (lon) => (lon - left) * sx,
    y = (lat) => (top - lat) * sy;
  const pins = initialPlaces
    .map(p => {
      if (p.marker) {
        const path = markerPaths[p.marker];
        const shape = path ? `<path class="atlas-symbol" d="${path}"/>` : '<circle class="atlas-symbol" r="4.6"/>';
        return `<g data-marker="${esc(p.marker)}" transform="translate(${x(p.lon)} ${y(p.lat)})"><title>${esc(p.name)}</title>${shape}</g>`;
      }
      return `<circle cx="${x(p.lon)}" cy="${y(p.lat)}" r="4" fill="${p.symbol === "primary" ? "#982f24" : "#384e42"}"><title>${esc(p.name)}</title></circle>`;
    })
    .join("");
  const washes = areas.map(points => `<polygon class="atlas-area" points="${points.map(([lon, lat]) => x(lon) + "," + y(lat)).join(" ")}"/>`).join("");
  return `<figure class="atlas${region.world ? " atlas-global" : ""}" data-atlas data-region="${esc(JSON.stringify(region))}">
    <header class="atlas-head"><div class="atlas-heading"><h3${titleId ? ` id="${esc(titleId)}"` : ""}>${esc(title)}</h3>${period ? `<span>${esc(period)}</span>` : ""}</div>
      <div class="atlas-header-actions">${locator(region)}<div class="atlas-tools" role="group" aria-label="Map view">
        ${finder ? `<label class="atlas-find" title="${esc(inspectLabel)}">
          <select class="atlas-select" aria-label="${esc(inspectLabel)}"><option value="">${esc(inspectLabel)}</option>${options}</select>
        </label>` : ""}
        <button type="button" data-action="out" aria-label="Zoom out"${region.overview ? "" : " disabled"}>−</button>
        <button type="button" data-action="in" aria-label="Zoom in">+</button>
        <button type="button" data-action="reset" aria-label="Reset to the article view" disabled>Reset</button>
      </div></div>
    </header>
    ${controls}
    <div class="atlas-frame">
      <svg class="atlas-plot" viewBox="0 0 960 ${y(bottom)}" role="group" tabindex="0" aria-label="${esc(description)}">
        <title>${esc(title)}</title>
        <image href="${esc(region.image)}" x="${x(w)}" y="${y(n)}" width="${(e - w) * sx}" height="${(n - s) * sy}" preserveAspectRatio="none"/>${washes}${pins}
      </svg>
      <details class="atlas-info"><summary aria-label="Map sources"><span aria-hidden="true">i</span></summary>
        <div class="atlas-pop atlas-sources">${credits}</div>
      </details>
      <div class="atlas-pop atlas-profile" hidden>
        <button type="button" class="atlas-dismiss" aria-label="Close place details">×</button>
        <strong class="atlas-place-name"></strong><p class="atlas-place-info" aria-live="polite"></p>
      </div>
    </div>
    ${legend.length ? `<div class="atlas-key" aria-label="Map legend">${legend
      .map(
        ([kind, label]) =>
          `<span><i aria-hidden="true" class="atlas-swatch sw-${esc(kind)}"></i>${esc(label)}</span>`,
      )
      .join("")}</div>` : ""}
  </figure>`;
}
