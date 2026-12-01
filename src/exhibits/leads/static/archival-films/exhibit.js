import { createAtlas } from "/shared/maps/atlas.js";
import { places } from "./places.js";

const article = document.querySelector(".archival-films");

const mapFigure = article?.querySelector("#film-map [data-atlas]");
if (mapFigure) {
  createAtlas(mapFigure, places).setScene({ primary: "berlin" });
}

// Click-to-zoom still viewer
const viewer = article?.querySelector(".af-viewer");
if (viewer && typeof viewer.showModal === "function") {
  const body = viewer.querySelector(".viewer-body");
  const title = viewer.querySelector("h2");
  const source = viewer.querySelector(".viewer-source");

  viewer.querySelector(".viewer-close")?.addEventListener("click", () => viewer.close());

  article.addEventListener("click", (event) => {
    const trigger = event.target.closest("a.still-zoom");
    if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    title.textContent = trigger.dataset.caption || "Archival still";
    const figLink = trigger.closest("figure")?.querySelector("figcaption a");
    source.href = figLink ? figLink.href : trigger.href;
    const img = trigger.querySelector("img").cloneNode(true);
    img.removeAttribute("loading");
    body.replaceChildren(img);
    viewer.showModal();
  });

  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      viewer.close();
    }
  });
}
