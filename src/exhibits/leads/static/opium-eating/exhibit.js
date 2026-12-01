const article = document.querySelector(".neely");
const viewer = article?.querySelector(".neely-viewer");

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

  article.addEventListener("click", (event) => {
    const trigger = event.target.closest("a.scan-zoom");
    if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    title.textContent = trigger.dataset.caption;
    source.href = trigger.closest("figure").querySelector("figcaption a").href;
    body.replaceChildren(trigger.querySelector(".scan-frame").cloneNode(true));
    body.style.setProperty("--scan-width", trigger.querySelector("img").getAttribute("width") + "px");
    setMagnification(false);
    viewer.showModal();
  });
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
}
