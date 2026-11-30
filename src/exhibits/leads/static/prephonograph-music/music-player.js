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
    const nodes = [...mapSection.querySelectorAll(".pm-map-node")];
    const filterBtns = [...mapSection.querySelectorAll(".pm-filter-btn")];
    const arcs = [...mapSection.querySelectorAll(".pm-map-arc")];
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
      for (const n of nodes) {
        const on = n.dataset.id === id;
        n.classList.toggle("is-selected", on);
        n.setAttribute("aria-pressed", String(on));
      }
      if (dMeta) dMeta.textContent = `${item.yearDisplay} · ${item.place} · ${item.regionGroup}`;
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

    const setFilter = (filter) => {
      for (const b of filterBtns) {
        const on = b.dataset.filter === filter;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      }
      let firstVisible = null;
      for (const n of nodes) {
        const era = n.dataset.era || "";
        const copied = n.dataset.copied === "true";
        const show =
          filter === "all" ||
          (filter === "copied" ? copied : era === filter);
        n.classList.toggle("is-dimmed", !show);
        if (show && !firstVisible) firstVisible = n.dataset.id;
      }
      for (const arc of arcs) {
        arc.style.opacity = filter === "copied" || filter === "all" ? ".72" : ".12";
      }
      const active = nodes.find((n) => n.classList.contains("is-selected"));
      if (active && active.classList.contains("is-dimmed") && firstVisible) {
        selectNode(firstVisible);
      }
    };

    for (const n of nodes) {
      n.addEventListener("click", () => selectNode(n.dataset.id));
      n.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectNode(n.dataset.id);
        }
      });
    }
    for (const b of filterBtns) {
      b.addEventListener("click", () => setFilter(b.dataset.filter));
    }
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
