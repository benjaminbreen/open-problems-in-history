import { createAtlas } from "/shared/maps/atlas.js";

const section = document.querySelector("#archipelago-map");
if (section) {
  const { places, captions } = JSON.parse(section.querySelector("#sp-map-data").textContent);
  const buttons = [...section.querySelectorAll("[data-window]")];
  const cards = [...section.querySelectorAll("[data-detail]")];
  const caption = section.querySelector("#map-window-caption");
  let active = places[0].id;
  function selectPlace(id) {
    active = id;
    for (const card of cards) card.hidden = card.dataset.detail !== id;
  }
  const map = createAtlas(section.querySelector("[data-atlas]"), places, { onActivate: selectPlace });
  const routes = [
    {
      from: "makassar",
      to: "marege",
      style: "dashed",
      curves: [
        [
          [119.937, -6.714],
          [121.579, -6.786],
          [126.368, -7.214],
        ],
        [[130.132, -7.571], [132.526, -9.679], "marege"],
      ],
    },
  ];
  function setWindow(windowId) {
    for (const button of buttons) {
      const on = button.dataset.window === windowId;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", String(on));
    }
    caption.textContent = captions[windowId];
    const matches = places.filter((p) => p.windows.includes(windowId)).map((p) => p.id);
    if (!matches.includes(active)) selectPlace("makassar");
    map.setScene({ active, matches, routes });
  }
  for (const button of buttons) button.addEventListener("click", () => setWindow(button.dataset.window));
  setWindow("all");
}
