import { markerPaths } from "./markers.js";

// Regional, north-up maps. Overlay positions are geographic; type and touch targets
// use CSS pixels and keep their size as the map is resized or magnified.
const svgNS = "http://www.w3.org/2000/svg";
const clamp = (number, low, high) => Math.min(high, Math.max(low, number));

const faces = "Arial, Helvetica, sans-serif";

function mark(tag, attrs, text) {
  const node = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text) node.textContent = text;
  return node;
}

function intersects(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

// Choose a free position around the dot. Crowded priority labels can use a
// leader; a background label can yield when the available space is too small.
function placeLabel(p, width, height, occupied, w, h, important) {
  const offsets = [
    [9, -11],
    [-9, -11],
    [10, 11],
    [-10, 11],
    [10, 0],
    [-10, 0],
    [0, -17],
    [0, 18],
  ];
  if (important) {
    for (const dy of [-28, 28, -42, 42, -58, 58]) offsets.push([12, dy], [-12, dy], [0, dy]);
  }
  for (const [dx, dy] of offsets) {
    const x = p.x + dx - (dx < 0 ? width : dx === 0 ? width / 2 : 0);
    const box = { x: x - 2, y: p.y + dy - height / 2 - 2, w: width + 4, h: height + 4 };
    if (box.x < 5 || box.y < 5 || box.x + box.w > w - 5 || box.y + box.h > h - 5) continue;
    if (occupied.some((other) => intersects(box, other))) continue;
    occupied.push(box);
    return { x, y: p.y + dy, leader: Math.abs(dy) > 22 };
  }
}

export function createAtlas(
  figure,
  places,
  { describe = (place) => place.info, overviewLabels = [], onActivate } = {},
) {
  const region = JSON.parse(figure.dataset.region);
  const levels = region.zoomLevels || [1, 1.6, 2.6, 4.2];
  const svg = figure.querySelector(".atlas-plot");
  const select = figure.querySelector(".atlas-select");
  const profile = figure.querySelector(".atlas-profile");
  const profileName = profile.querySelector(".atlas-place-name");
  const info = profile.querySelector(".atlas-place-info");
  const sourceNote = figure.querySelector(".atlas-info");
  const sourceButton = sourceNote.querySelector("summary");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const buttons = Object.fromEntries(
    [...figure.querySelectorAll("[data-action]")].map((b) => [b.dataset.action, b]),
  );
  const cities = new Map(places.map((p) => [p.id, p]));
  const ctx = document.createElement("canvas").getContext("2d");
  const { overview } = region;
  const heading = figure.querySelector(".atlas-heading h3");
  const regionalTitle = heading.textContent;
  const minLevel = overview ? -1 : 0;
  const [left, bottom, right, top] = region.extent;
  const cos = Math.cos(((top + bottom) * Math.PI) / 360);
  let center,
    scene,
    selected,
    active,
    level = 0,
    sx,
    sy,
    width,
    height,
    drag;
  const midpoint = ([w, s, e, n]) => [(w + e) / 2, (s + n) / 2];
  const home = () => midpoint(scene?.extent || region.extent);
  let restoringFocus = false;
  function setActive(id) {
    const before = active;
    active = id;
    if (before !== id && region.world && level === 0 && width < 580) {
      const focused = document.activeElement?.closest("[data-place]")?.dataset.place;
      draw();
      if (focused) {
        restoringFocus = true;
        svg.querySelector(`[data-place="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
        restoringFocus = false;
      }
      return;
    }
    for (const dot of svg.querySelectorAll("[data-place]")) {
      dot.classList.toggle("is-active", dot.dataset.place === id);
      if (onActivate) dot.setAttribute("aria-pressed", String(dot.dataset.place === id));
    }
  }
  const coord = (lon, lat) => ({
    x: width / 2 + (lon - center[0]) * sx,
    y: height / 2 - (lat - center[1]) * sy,
  });

  let pinnedPlace,
    pinnedSources = false,
    hoverTimer,
    sourceTimer;

  function closeProfile() {
    clearTimeout(hoverTimer);
    pinnedPlace = null;
    selected = null;
    if (select) select.value = active || "";
    profile.hidden = true;
    svg.querySelector(".is-inspected")?.classList.remove("is-inspected");
  }

  function positionProfile() {
    if (profile.hidden || !selected) return;
    const place = cities.get(selected);
    const point = coord(place.lon, place.lat);
    if (point.x < 0 || point.x > width || point.y < 0 || point.y > height) {
      closeProfile();
      return;
    }
    const x = clamp(point.x - profile.offsetWidth / 2, 8, width - profile.offsetWidth - 8);
    const y =
      point.y + 15 + profile.offsetHeight < height - 8 ? point.y + 15 : point.y - profile.offsetHeight - 15;
    profile.style.left = x + "px";
    profile.style.top = Math.max(8, y) + "px";
  }

  function inspect(id, pin = false) {
    clearTimeout(hoverTimer);
    const place = cities.get(id);
    if (!place || (pinnedPlace && !pin && pinnedPlace !== id)) return;
    closeSources();
    if (pin && onActivate) {
      closeProfile();
      setActive(id);
      if (select) select.value = id;
      onActivate(id);
      return;
    }
    if (pin) pinnedPlace = id;
    if (selected === id && !profile.hidden) return;
    selected = id;
    if (select) select.value = id;
    profileName.textContent = place.name;
    const details = describe(place);
    info.textContent = typeof details === "string" ? details : details.text;
    if (details?.source) {
      const link = document.createElement("a");
      link.href = details.source.href;
      link.textContent = details.source.label;
      info.append(" ", link);
    }
    profile.hidden = false;
    positionProfile();
    for (const dot of svg.querySelectorAll("[data-place]"))
      dot.classList.toggle("is-inspected", dot.dataset.place === id);
  }

  function closeSources() {
    clearTimeout(sourceTimer);
    pinnedSources = false;
    sourceNote.open = false;
  }
  function openSources() {
    clearTimeout(sourceTimer);
    closeProfile();
    sourceNote.open = true;
  }
  sourceNote.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") openSources();
  });
  sourceNote.addEventListener("pointerleave", () => {
    if (!pinnedSources && !sourceNote.contains(document.activeElement))
      sourceTimer = setTimeout(closeSources, 150);
  });
  sourceNote.addEventListener("focusin", openSources);
  sourceNote.addEventListener("focusout", (e) => {
    if (!sourceNote.contains(e.relatedTarget)) closeSources();
  });
  sourceButton.addEventListener("click", (e) => {
    e.preventDefault();
    if (pinnedSources) closeSources();
    else {
      openSources();
      pinnedSources = true;
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!sourceNote.contains(e.target)) closeSources();
    if (
      !figure.contains(e.target) ||
      (!profile.contains(e.target) && !e.target.closest("[data-place],[data-label-for],.atlas-tools"))
    )
      closeProfile();
  });
  function dismissProfile() {
    if (profile.contains(document.activeElement)) svg.focus({ preventScroll: true });
    closeProfile();
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (sourceNote.open) {
      if (sourceNote.contains(document.activeElement)) sourceButton.focus({ preventScroll: true });
      closeSources();
    }
    if (!profile.hidden) dismissProfile();
  });
  profile.querySelector("button").addEventListener("click", dismissProfile);
  profile.addEventListener("pointerenter", () => clearTimeout(hoverTimer));
  profile.addEventListener("pointerleave", () => {
    if (!pinnedPlace) hoverTimer = setTimeout(closeProfile, 160);
  });
  profile.addEventListener("focusin", () => {
    pinnedPlace = selected;
    clearTimeout(hoverTimer);
  });

  function draw() {
    if (!scene) return;
    width = svg.clientWidth;
    height = svg.clientHeight;
    if (!width || !height) return;
    const sheet = level < 0 ? overview : scene.sheet || region;
    heading.textContent = sheet.title || regionalTitle;
    const [w, s, e, n] = level < 0 ? sheet.extent : scene.extent || sheet.extent;
    const [west, south, east, north] = sheet.bounds;
    const fit = Math.min(
      (width - Math.min(60, width * 0.07)) / ((e - w) * cos),
      (height - Math.min(48, height * 0.1)) / (n - s),
    );
    // Cover regional views with paper. Wide views must fit the entire extent,
    // including an offshore island or a point at the edge of the world sheet.
    const base =
      level < 0 || region.world
        ? fit
        : Math.max(fit, width / ((east - west) * cos), height / (north - south));
    sy = base * levels[Math.max(0, level)];
    sx = sy * cos;
    const constrain = (value, low, high, half) =>
      high - low <= 2 * half ? (high + low) / 2 : clamp(value, low + half, high - half);
    center[0] = constrain(center[0], west, east, width / (2 * sx));
    center[1] = constrain(center[1], south, north, height / (2 * sy));
    const paper = coord(west, north);
    const layers = mark("g", { class: "atlas-world" });
    layers.append(
      mark("image", {
        href: sheet.image,
        x: paper.x,
        y: paper.y,
        width: (east - west) * sx,
        height: (north - south) * sy,
        preserveAspectRatio: "none",
      }),
    );
    const linePath = (coordinates) =>
      coordinates
        .map(([lon, lat], index) => {
          const p = coord(lon, lat);
          return (index ? "L" : "M") + p.x + "," + p.y;
        })
        .join(" ");
    for (const points of scene.areas || []) {
      layers.append(mark("path", { class: "atlas-area", d: linePath(points) + " Z" }));
    }
    if (level < 0 && sheet.locatorRoute) {
      layers.append(
        mark("path", { class: "atlas-route route-distance", d: linePath(sheet.locatorRoute.slice(1)) }),
      );
    }
    for (const ring of scene.rings || []) {
      const c = cities.get(ring.center),
        pos = coord(c.lon, c.lat);
      layers.append(
        mark("circle", { class: "atlas-ring", cx: pos.x, cy: pos.y, r: (ring.miles / 69.09) * sy }),
      );
    }
    for (const route of scene.routes || []) {
      // Article routes can join named places or supply geographic endpoints.
      const endpoint = (value) =>
        Array.isArray(value) ? coord(...value) : coord(cities.get(value).lon, cities.get(value).lat);
      const a = endpoint(route.from),
        b = endpoint(route.to);
      const attributes = {
        class: "atlas-route route-" + route.style + (scene.dimRoutes ? " is-dimmed" : ""),
      };
      if (route.curves) {
        const d =
          "M" +
          a.x +
          "," +
          a.y +
          route.curves
            .map(
              (segment) =>
                " C" +
                segment
                  .map((value) => {
                    const p = endpoint(value);
                    return p.x + "," + p.y;
                  })
                  .join(" "),
            )
            .join("");
        layers.append(mark("path", { ...attributes, d }));
      } else if (route.style === "arc") {
        const bend = Math.min(42, Math.hypot(b.x - a.x, b.y - a.y) * 0.18);
        layers.append(
          mark("path", {
            ...attributes,
            d: `M${a.x},${a.y} Q${(a.x + b.x) / 2},${Math.min(a.y, b.y) - bend} ${b.x},${b.y}`,
          }),
        );
      } else {
        layers.append(
          mark("line", {
            ...attributes,
            ...(route.style === "solid" ? { pathLength: 1 } : {}),
            x1: a.x,
            y1: a.y,
            x2: b.x,
            y2: b.y,
          }),
        );
      }
    }

    const visible = places
      .filter((p) => !scene.visiblePlaces || scene.visiblePlaces.includes(p.id))
      .map((c) => {
        const kind =
          c.id === scene.primary
            ? "primary"
            : scene.highlights?.includes(c.id)
              ? "related"
              : c.symbol || (c.role === "anchor" ? "anchor" : "context");
        return { ...c, ...coord(c.lon, c.lat), kind };
      })
      .filter((p) => p.x >= 2 && p.x <= width - 2 && p.y >= 2 && p.y <= height - 2);
    const rank = { primary: 0, related: 1, anchor: 2, context: 3 };
    visible.sort((a, b) => rank[a.kind] - rank[b.kind]);
    const occupied = visible.map((p) => ({ x: p.x - 5, y: p.y - 5, w: 10, h: 10 }));
    occupied.push(
      { x: 6, y: 6, w: 33, h: 48 },
      { x: width - 49, y: 5, w: 44, h: 45 },
      { x: 8, y: height - 37, w: 105, h: 29 },
    );
    const labels = mark("g", { class: "atlas-labels", "aria-hidden": "true" });
    const dots = mark("g", { class: "atlas-dots" });
    for (const p of visible) {
      const dimmed = scene.matches && !scene.matches.includes(p.id);
      const key = p.kind !== "context" && !dimmed;
      const focal = p.id === scene.primary;
      const labelSize = focal ? 17 : key ? 14 : 12;
      const weight = focal || (key && p.id === active) ? 700 : key ? 600 : 400;
      ctx.font = weight + " " + labelSize + "px " + faces;
      const name = p.mapName || (width < 420 ? p.shortName || p.name : p.name);
      const labelWidth = ctx.measureText(name).width;
      const showLabel =
        level < 0
          ? focal || p.id === active || sheet.namedPlaces?.includes(p.id)
          : key || level > 0 || overviewLabels.includes(p.id);
      const crowded = region.world && level === 0 && width < 580 && p.id !== active && !scene.compactLabels?.includes(p.id);
      if (showLabel && !dimmed && !crowded) {
        const loc = placeLabel(p, labelWidth, labelSize, occupied, width, height, key);
        if (loc) {
          if (loc.leader)
            labels.append(
              mark("line", {
                class: "atlas-leader",
                x1: p.x,
                y1: p.y,
                x2: clamp(p.x, loc.x, loc.x + labelWidth),
                y2: loc.y,
              }),
            );
          const target = mark("g", { "data-label-for": p.id, class: "atlas-name-target" });
          target.append(
            mark("rect", {
              x: loc.x - 2,
              y: loc.y - labelSize / 2 - 2,
              width: labelWidth + 4,
              height: labelSize + 4,
              fill: "transparent",
              "pointer-events": "all",
            }),
            mark(
              "text",
              {
                class: "atlas-name name-" + p.kind,
                x: loc.x,
                y: loc.y,
                "dominant-baseline": "central",
                "font-size": labelSize,
                "font-weight": weight,
              },
              name,
            ),
          );
          labels.append(target);
        }
      }
      const g = mark("g", {
        class:
          "atlas-place dot-" + p.kind + (dimmed ? " is-dimmed" : "") + (active === p.id ? " is-active" : ""),
        ...(onActivate ? { "aria-pressed": String(active === p.id) } : {}),
        transform: "translate(" + p.x + " " + p.y + ")",
        "data-place": p.id,
        role: "button",
        tabindex: "0",
        "aria-label": "Inspect " + p.name,
      });
      g.append(
        mark("circle", { class: "atlas-hit", r: 12 }),
        mark("circle", { class: "atlas-focus", r: 10 }),
      );
      const marker = scene.markers?.[p.id];
      if (marker) {
        g.setAttribute("data-marker", marker);
        g.append(markerPaths[marker]
          ? mark("path", { class: "atlas-symbol", d: markerPaths[marker] })
          : mark("circle", { class: "atlas-symbol", r: 4.6 }));
      } else if (p.kind === "anchor")
        g.append(mark("path", { class: "atlas-symbol", d: "M0 -5.5 L5.5 0 0 5.5 -5.5 0Z" }));
      else
        g.append(
          mark("circle", {
            class: "atlas-symbol",
            r: p.kind === "primary" ? 6.6 : p.kind === "related" ? 4.5 : 2.6,
          }),
        );
      g.classList.toggle("is-inspected", selected === p.id);
      // Higher-priority places sit above their neighbours when hit areas overlap.
      dots.prepend(g);
    }

    for (const label of sheet.labels || []) {
      const p = width < 500 && label.compact ? coord(...label.compact) : coord(label.lon, label.lat);
      const text = label.name;
      if (label.kind === "city") {
        if (p.x < 0 || p.y < 0 || p.x > width || p.y > height) continue;
        labels.append(mark("circle", { class: "atlas-context-city", cx: p.x, cy: p.y, r: 2.8 }));
        ctx.font = "600 13px " + faces;
        const loc = placeLabel(p, ctx.measureText(text).width, 13, occupied, width, height, true);
        if (loc)
          labels.append(
            mark(
              "text",
              { class: "atlas-region region-city", x: loc.x, y: loc.y, "dominant-baseline": "central" },
              text,
            ),
          );
        continue;
      }
      const size =
        label.kind === "country"
          ? width < 520
            ? 17
            : 22
          : width < 520
            ? 13
            : label.kind === "water"
              ? 21
              : 17;
      ctx.font = "italic " + size + "px Georgia";
      const w = ctx.measureText(text).width + text.length * 0.65 + 6;
      const box = { x: p.x - w / 2, y: p.y - size / 2, w, h: size + 4 };
      if (
        box.x < 8 ||
        box.y < 8 ||
        box.x + w > width - 8 ||
        box.y + box.h > height - 8 ||
        occupied.some((o) => intersects(o, box))
      )
        continue;
      occupied.push(box);
      labels.prepend(
        mark(
          "text",
          {
            class: "atlas-region region-" + (label.kind || "province"),
            x: p.x,
            y: p.y,
            "font-size": size,
            "text-anchor": "middle",
            "dominant-baseline": "central",
          },
          text,
        ),
      );
    }
    layers.append(labels, dots);
    const barLat = clamp(center[1] - (height / 2 - 15) / sy, -84, 84);
    const pxPerMile = sx / (69.09 * Math.cos((barLat * Math.PI) / 180));
    const scaleMiles =
      [5000, 2500, 1000, 500, 250, 100, 50, 25, 10, 5, 1].find((n) => n * pxPerMile <= 88) || 1;
    const bar = scaleMiles * pxPerMile;
    const scale = mark("g", {
      class: "atlas-furniture",
      transform: "translate(17 " + (height - 15) + ")",
      "aria-hidden": "true",
    });
    scale.append(
      mark("path", { d: "M0 -4 V0 H" + bar + " v-4" }),
      mark("text", { x: 0, y: -8 }, scaleMiles + " mi"),
    );
    const northMark = mark("g", {
      class: "atlas-furniture",
      transform: "translate(22 22)",
      "aria-hidden": "true",
    });
    northMark.append(
      mark("text", { "text-anchor": "middle", y: 0 }, "N"),
      mark("path", { d: "M0 5 L-4 20 L0 17 L4 20 Z", class: "atlas-north" }),
    );

    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.replaceChildren(layers, northMark);
    if (!region.world || level > 0) svg.append(scale);
    positionProfile();
    svg.classList.toggle("can-pan", level > 0);
    buttons.in.disabled = level === levels.length - 1;
    buttons.out.disabled = level === minLevel;
    buttons.reset.disabled = level === 0;
    const outLabel = overview && level === 0 ? "Zoom out to " + overview.name : "Zoom out";
    buttons.out.title = outLabel;
    buttons.out.setAttribute("aria-label", outLabel);
    if (buttons.overview) {
      buttons.overview.setAttribute("aria-pressed", String(level < 0));
      buttons.overview.title = level < 0 ? "Return to article view" : "Show " + overview.name;
      buttons.overview.setAttribute("aria-label", buttons.overview.title);
    }
  }

  // Animate the complete geographic layer as one piece. Recompute labels only at
  // the destination so they stay settled, even when a reader presses zoom twice.
  function moveView(next, destination) {
    const oldScale = sx,
      oldCenter = [...center];
    const transform = getComputedStyle(svg.querySelector(".atlas-world")).transform;
    const oldTransform = new DOMMatrix(transform === "none" ? undefined : transform);
    level = next;
    center = destination;
    draw();
    if (!oldScale || reducedMotion.matches) return;
    const ratio = oldScale / sx;
    const tx = (width / 2) * (1 - ratio) + (center[0] - oldCenter[0]) * oldScale;
    const ty = (height / 2) * (1 - ratio) - ((center[1] - oldCenter[1]) * oldScale) / cos;
    const start = oldTransform.multiply(new DOMMatrix([ratio, 0, 0, ratio, tx, ty]));
    svg.querySelector(".atlas-world").animate([{ transform: start.toString() }, { transform: "none" }], {
      duration: 260,
      easing: "cubic-bezier(.2,.75,.25,1)",
    });
  }
  function zoom(next) {
    next = clamp(next, minLevel, levels.length - 1);
    if (next === level) return;
    const focus = cities.get(selected || active || scene.primary);
    const destination =
      next < 0
        ? midpoint(overview.extent)
        : next === 0
          ? home()
          : !level && focus
            ? [focus.lon, focus.lat]
            : [...center];
    closeProfile();
    moveView(next, destination);
  }
  buttons.in.addEventListener("click", () => zoom(level + 1));
  buttons.out.addEventListener("click", () => zoom(level - 1));
  buttons.reset.addEventListener("click", () => zoom(0));
  buttons.overview?.addEventListener("click", () => zoom(level < 0 ? 0 : -1));
  select?.addEventListener("change", () => {
    const place = cities.get(select.value);
    if (!place) {
      closeProfile();
      return;
    }
    if (level > 0) moveView(level, [place.lon, place.lat]);
    inspect(place.id, true);
  });
  function targetPlace(e) {
    const node = e.target.closest("[data-place],[data-label-for]");
    return node?.dataset.place || node?.dataset.labelFor;
  }
  svg.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse" || drag || pinnedPlace || sourceNote.open) return;
    clearTimeout(hoverTimer);
    const id = targetPlace(e);
    if (id) hoverTimer = setTimeout(() => inspect(id), 130);
    else hoverTimer = setTimeout(closeProfile, 160);
  });
  svg.addEventListener("pointerleave", () => {
    clearTimeout(hoverTimer);
    if (!pinnedPlace) hoverTimer = setTimeout(closeProfile, 160);
  });
  svg.addEventListener("click", (e) => {
    const id = targetPlace(e);
    if (id) {
      if (pinnedPlace === id) closeProfile();
      else inspect(id, true);
    }
  });
  svg.addEventListener("focusin", (e) => {
    if (restoringFocus) return;
    const id = targetPlace(e);
    if (id) inspect(id);
  });
  svg.addEventListener("focusout", () => {
    if (!pinnedPlace) closeProfile();
  });
  svg.addEventListener("keydown", (e) => {
    const id = targetPlace(e);
    if (id && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      inspect(id, true);
    }
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (level > 0 && move) {
      e.preventDefault();
      center[0] += ((move[0] * width) / sx) * 0.2;
      center[1] += ((move[1] * height) / sy) * 0.2;
      draw();
      svg.focus();
    }
  });
  svg.addEventListener("pointerdown", (e) => {
    if (level <= 0 || e.button !== 0 || targetPlace(e)) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, center: [...center] };
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    center = [drag.center[0] - (e.clientX - drag.x) / sx, drag.center[1] + (e.clientY - drag.y) / sy];
    draw();
  });
  svg.addEventListener("lostpointercapture", () => {
    drag = null;
  });
  new ResizeObserver(draw).observe(svg);
  return {
    setScene(next) {
      const previous = scene;
      scene = next;
      if (select && (next.visiblePlaces || previous?.visiblePlaces)) {
        for (const option of select.options) {
          const omit = !!option.value && !!next.visiblePlaces && !next.visiblePlaces.includes(option.value);
          option.disabled = option.hidden = omit;
        }
      }
      if (!previous) center = home();
      active = next.active;
      closeSources();
      closeProfile();
      if (previous && next.extent && previous.extent !== next.extent && sx)
        moveView(0, home());
      else draw();
      if (previous && previous.primary !== next.primary && !reducedMotion.matches) {
        for (const route of svg.querySelectorAll(".route-solid"))
          route.animate(
            [
              { strokeDasharray: "1", strokeDashoffset: 1 },
              { strokeDasharray: "1", strokeDashoffset: 0 },
            ],
            { duration: 370, easing: "ease-out" },
          );
        svg.querySelector(".dot-primary .atlas-focus")?.animate(
          [
            { transform: "scale(.65)", opacity: 0.7 },
            { transform: "scale(1.7)", opacity: 0 },
          ],
          { duration: 500, easing: "ease-out" },
        );
      }
    },
  };
}
