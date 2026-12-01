import { createAtlas } from "/shared/maps/atlas.js";
import { cities, hypotheses } from "./hypotheses.js";

const root = document.querySelector(".ps-lead");
if (root) {
  const figure = root.querySelector("[data-atlas]");
  if (figure) {
    const map = createAtlas(figure, cities, {
      overviewLabels: ["castres", "lectoure", "nimes", "toulon", "bordeaux", "narbonne"],
      describe: place => place.info + (place.full == null ? "" : " Full score " + place.full.toFixed(3) + "."),
    });
    const buttons = [...root.querySelectorAll("[data-hyp]")];
    function showCandidate(key) {
      const candidate = hypotheses[key];
      map.setScene({
        primary: candidate.H,
        highlights: [candidate.A, candidate.U, candidate.U2].filter(Boolean),
        routes: candidate.routes,
        // The solver estimates road distance as 1.20 times straight-line distance.
        rings: candidate.rings.map(miles => ({ center: candidate.H, miles: miles / 1.20 })),
      });
      for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.hyp === key));
      for (const panel of root.querySelectorAll("[data-candidate]")) panel.hidden = panel.dataset.candidate !== key;
    }
    for (const button of buttons) button.addEventListener("click", () => showCandidate(button.dataset.hyp));
    showCandidate("castres");
  }

  // --- 2. Primary-source dossier category filter ---
  const filterBtns = Array.from(root.querySelectorAll(".ps-filter-btn"));
  const entries = Array.from(root.querySelectorAll(".ps-entry"));
  for (const btn of filterBtns) {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      for (const b of filterBtns) {
        const on = b.dataset.filter === f;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      }
      let firstVis = null;
      for (const entry of entries) {
        const show = f === "all" || entry.dataset.cat === f;
        entry.hidden = !show;
        if (show && !firstVis) firstVis = entry;
      }
      if (f !== "all" && firstVis) firstVis.open = true;
    });
  }

  // --- 3. Full-page scan lightbox ---
  const dialog = document.getElementById("ps-lightbox");
  const dialogImg = document.getElementById("ps-lightbox-img");
  const dialogCap = document.getElementById("ps-lightbox-caption");
  const closeBtn = dialog?.querySelector(".ps-lightbox-close");
  if (dialog && dialogImg && dialogCap && typeof dialog.showModal === "function") {
    for (const link of root.querySelectorAll("a.ps-scan-link")) {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        const href = link.getAttribute("href");
        const img = link.querySelector("img");
        dialogImg.src = href;
        dialogImg.alt = img?.alt || "";
        dialogCap.textContent = link.dataset.caption || img?.alt || "";
        dialog.showModal();
      });
    }
    closeBtn?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
}
