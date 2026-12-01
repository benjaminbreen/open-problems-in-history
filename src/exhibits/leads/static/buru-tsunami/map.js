import { createAtlas } from "/shared/maps/atlas.js";
import { places } from "./places.js";

const figure = document.querySelector("#buru-locator [data-atlas]");
if (figure) createAtlas(figure, places).setScene({ primary: "kayeli" });
