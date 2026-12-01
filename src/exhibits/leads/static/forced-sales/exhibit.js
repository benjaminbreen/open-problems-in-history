const article = document.querySelector(".forced-sales");

for (const stage of article?.querySelectorAll("[data-wipe]") ?? []) {
  const range = stage.querySelector(".wipe-range");
  range.addEventListener("input", () => {
    stage.style.setProperty("--split", range.value + "%");
    range.setAttribute("aria-valuetext", range.value + "% museum photograph");
  });
}

// Archival scan viewer
const viewer = article?.querySelector(".fs-viewer");
if (viewer && typeof viewer.showModal === "function") {
  const body = viewer.querySelector(".viewer-body");
  const title = viewer.querySelector("h2");
  const source = viewer.querySelector(".viewer-source");
  const magnify = viewer.querySelector(".magnify");

  function setMagnification(on) {
    body.classList.toggle("magnified", on);
    magnify.setAttribute("aria-pressed", String(on));
    body.scrollTo(0, 0);
  }

  magnify.addEventListener("click", () => setMagnification(!body.classList.contains("magnified")));
  viewer.querySelector(".viewer-close")?.addEventListener("click", () => viewer.close());

  article.addEventListener("click", (event) => {
    const trigger = event.target.closest("a.scan-zoom");
    if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    title.textContent = trigger.dataset.caption || "Archival scan";
    const figLink = trigger.closest("figure")?.querySelector("figcaption a");
    source.href = figLink ? figLink.href : trigger.href;
    body.replaceChildren(trigger.querySelector(".scan-frame").cloneNode(true));
    body.style.setProperty("--scan-width", (trigger.querySelector("img")?.getAttribute("width") || "1000") + "px");
    setMagnification(false);
    viewer.showModal();
  });

  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      viewer.close();
    }
  });
}
