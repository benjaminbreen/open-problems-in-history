import { createAtlas } from "/shared/maps/atlas.js";

// Interactive controller for the Pre-Phonograph World Music exhibit:
// 1. Single-active audio playback (starting one player pauses any other)
// 2. Interactive Natural Earth world map (click markers, era & copied-lineage filters)
// 3. Region filter for the 20-melody gallery
// 4. Click-to-enlarge lightbox for all primary-source score crops

document.addEventListener("DOMContentLoaded", () => {
  // 1. Ensure only one <audio> element plays at a time
  const allAudios = () => [...document.querySelectorAll(".music-lead audio")];
  document.addEventListener(
    "play",
    (e) => {
      const target = e.target;
      if (!(target instanceof HTMLAudioElement)) return;
      for (const a of allAudios()) {
        if (a !== target && !a.paused) a.pause();
      }
    },
    true
  );

  // 2. Interactive World Map
  const mapSection = document.querySelector("#world-map");
  if (mapSection) {
    const filterBtns = [...mapSection.querySelectorAll(".pm-filter-btn")];
    const dataEl = document.querySelector("#pm-map-data");
    const items = dataEl ? JSON.parse(dataEl.textContent || "[]") : [];
    const byId = new Map(items.map((it) => [it.id, it]));

    const dMeta = mapSection.querySelector("[data-detail-meta]");
    const dTitle = mapSection.querySelector("[data-detail-title]");
    const dDesc = mapSection.querySelector("[data-detail-desc]");
    const dCite = mapSection.querySelector("[data-detail-cite]");
    const dLink = mapSection.querySelector("[data-detail-link]");
    const dAudio = mapSection.querySelector("[data-detail-audio]");
    const dImg = mapSection.querySelector("[data-detail-img]");

    const selectNode = (id) => {
      const item = byId.get(id);
      if (!item) return;
      active = id;
      if (dMeta) dMeta.textContent = `${item.yearDisplay} · ${item.name} · ${item.regionGroup}`;
      if (dTitle) dTitle.textContent = item.title;
      if (dDesc) dDesc.textContent = item.summary;
      if (dCite) dCite.textContent = `${item.source} · ${item.musicalNote}`;
      if (dLink) {
        dLink.href = item.sourceUrl;
        dLink.textContent = `${item.sourceLabel} ↗`;
      }
      if (dAudio) {
        dAudio.pause();
        dAudio.src = item.audio;
        dAudio.load();
      }
      if (dImg) {
        dImg.src = item.img;
        dImg.alt = item.imgAlt;
        dImg.dataset.caption = `${item.title} — ${item.source}`;
      }
    };

    let active = items[0].id;
    const map = createAtlas(mapSection.querySelector("[data-atlas]"), items, {
      describe: item => item.yearDisplay+" · "+item.title,
      onActivate: selectNode,
    });
    const routes = [
      ["lery_1585_tupinamba_composite",[2.35,48.85]],
      ["wilkes_1845_samoa_war",[-0.12,51.5]],
      ["bowdich_1819_fantee_dirge",[-0.12,51.5]],
      ["barrow_1804_mooliwa",[-0.12,51.5]],
    ].map(([from,to]) => ({from,to,style:"arc"}));
    function setFilter(filter) {
      for (const button of filterBtns) {
        const on = button.dataset.filter === filter;
        button.classList.toggle("is-active",on);
        button.setAttribute("aria-pressed", String(on));
      }
      const matches = items.filter(item => filter === "all" || (filter === "copied" ? item.copied : item.era === filter)).map(item => item.id);
      if(!matches.includes(active)) selectNode(matches[0]);
      map.setScene({active,matches,routes,dimRoutes:filter!=="all" && filter!=="copied"});
    }
    for(const button of filterBtns) button.addEventListener("click",()=>setFilter(button.dataset.filter));
    setFilter("all");
  }

  // 3. 20-Melody Gallery Region Filter
  const gallerySection = document.querySelector("#twenty-melodies");
  if (gallerySection) {
    const gBtns = [...gallerySection.querySelectorAll(".pm-filter-btn")];
    const cards = [...gallerySection.querySelectorAll(".pm-melody-card")];
    for (const b of gBtns) {
      b.addEventListener("click", () => {
        const reg = b.dataset.region;
        for (const btn of gBtns) {
          const on = btn === b;
          btn.classList.toggle("is-active", on);
          btn.setAttribute("aria-pressed", String(on));
        }
        for (const c of cards) {
          c.hidden = reg !== "all" && c.dataset.region !== reg;
        }
      });
    }
  }

  // 4. Lightbox for clicking any score crop
  const lb = document.querySelector("#pm-lightbox");
  const lbImg = lb?.querySelector(".pm-lightbox-img");
  const lbCap = lb?.querySelector(".pm-lightbox-cap");
  const lbClose = lb?.querySelector(".pm-lightbox-close");

  const closeLb = () => {
    if (lb) lb.hidden = true;
  };

  if (lb && lbImg && lbCap) {
    document.addEventListener("click", (e) => {
      const img = e.target.closest?.(".music-lead img[data-zoomable]");
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.dataset.caption || img.alt || "";
      lb.hidden = false;
    });
    lbClose?.addEventListener("click", closeLb);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLb();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lb.hidden) closeLb();
    });
  }
});
