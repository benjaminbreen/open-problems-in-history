import { scan } from "../findings/scan.js";
import { sourceArticle } from "./source-article.js";

const index = page => `https://books.google.com/books?id=FNz_D84RaDQC&pg=PA${page}`;
const club = leaf => `https://archive.org/details/cu31924029062226/page/n${leaf}/mode/1up`;
const supplement = "https://archive.org/details/sim_scientific-american-supplement_1877-03-31_3_65/page/n6/mode/1up";
const biography = "http://www.biographi.ca/en/bio/hunt_thomas_sterry_12E.html";
const crawford = "https://courses.seas.harvard.edu/climate/eli/Courses/EPS281r/Sources/Greenhouse-effect/Arrhenius/3-optional-Crawford-1997.pdf";
const media = "/media/leads/sterry-hunt";

const lead = {
  slug: "sterry-hunt-1877", published: "2026-12-28T02:20:00-08:00",
  label: "Boston, 1877 · Climate science",
  title: "Coal and the greenhouse effect in 1877",
  description: "Nearly twenty years before Svante Arrhenius calculated how carbon dioxide warms the Earth, the MIT geologist T. Sterry Hunt told a Boston salon that the gas traps heat like greenhouse glass, and that burning coal was steadily adding it to the air. When Hunt rewrote the lecture for a book in 1880, he sharpened the climate claim and left coal out.",
  image: `${media}/thumb.webp`, mast: `${media}/hunt.webp`,
  alt: "Engraved portrait of T. Sterry Hunt in profile, with a short beard.",
  caption: `T. Sterry Hunt in <a href="https://commons.wikimedia.org/wiki/File:PSM_V08_D400_Thomas_Sterry_Hunt.jpg"><cite>Popular Science Monthly</cite></a>, 1876`,
  action: "Compare the versions",
  related: [
    ["/findings/johnston-1855", "A global estimate of CO₂ emissions in 1855"],
    ["/findings/oil-gas-journal-1948", "An oil trade journal on global warming in 1948"],
  ],
};

const passages = [
  { id: "talk", body: ref => `<p>Histories of climate science usually leap from the laboratory experiments of <a href="https://en.wikipedia.org/wiki/Eunice_Newton_Foote">Eunice Foote</a> (1856) and <a href="https://en.wikipedia.org/wiki/John_Tyndall">John Tyndall</a> (1859), which showed that carbon dioxide absorbs heat, straight to <a href="https://en.wikipedia.org/wiki/Svante_Arrhenius">Svante Arrhenius</a>’s 1896 calculations of how shifts in atmospheric carbon dioxide could warm or cool the planet. Nearly two decades before Arrhenius, however, the MIT geologist and chemist <a href="https://en.wikipedia.org/wiki/Thomas_Sterry_Hunt">T. Sterry Hunt</a> brought the <a href="https://en.wikipedia.org/wiki/Greenhouse_effect">greenhouse effect</a> and coal burning together in a single public talk. Speaking without notes to Boston’s Radical Club in February 1877, Hunt explained how carbon dioxide (then called “carbonic acid”) traps solar heat like greenhouse glass, and observed moments later that human coal burning was adding large amounts of it back to the air.${ref}</p>`,
    note: `“Professor Hunt on the Chemical History of the Earth,” <a href="${index(138)}"><cite>The Index</cite></a>, March 22, 1877, pp. 138–139, reporting the Radical Club’s February 19 meeting. For Hunt’s career, see the <a href="${biography}">Dictionary of Canadian Biography</a>.` },
  { id: "report", wide: true, body: () => `<div class="finding-sources scans-only">
      <figure>
        <figcaption><a href="${index(138)}"><cite>The Index</cite></a>, March 22, 1877, p. 138</figcaption>
        ${scan(`${media}/index-138.webp`, 1429, 2077, "932 1746 434 179", "The Index, page 138", "M1078 1779 H1353 V1859 H1135 V1876 H944 V1795 H1078 Z")}
      </figure>
      <figure>
        <figcaption><a href="${index(139)}"><cite>The Index</cite></a>, March 22, 1877, p. 139</figcaption>
        ${scan(`${media}/index-139.webp`, 1425, 2074, "48 360 434 179", "The Index, page 139", "M384 391 H467 V439 H165 V456 H60 V407 H384 Z")}
      </figure>
    </div>` },
  { id: "rewrite", body: ref => `<h2>How the lecture changed in print</h2>
    <p>A second contemporary report, reprinted in the <cite>Scientific American Supplement</cite> from the <cite>Boston Weekly Advertiser</cite>, shows Hunt weighing coal emissions against the oceans: coal burning continually added carbon dioxide to the air, while it was continually washed down into the sea. Three years later, when the club’s hostess, Mary Sargent, asked for a copy of the talk for her anthology <cite>Sketches and Reminiscences of the Radical Club</cite>, Hunt had no manuscript and reconstructed it from two clippings she had kept. In that 1880 rewrite he dropped coal altogether, yet put the climate claim even more strongly, writing that small quantities of carbon dioxide exert a great influence on terrestrial radiation and that even a slight increase in the gas would turn sea-level climates everywhere nearly tropical.${ref}</p>`,
    note: `Hunt’s letter to Mary Sargent, September 27, 1880, appears on <a href="${club(310)}">p. 285</a> of <cite>Sketches and Reminiscences of the Radical Club of Chestnut Street, Boston</cite> (Boston, 1880); his reconstructed lecture runs pp. 286–292.` },
  { id: "versions", wide: true, body: () => `<div class="finding-sources scans-only">
      <figure>
        <figcaption>“The Chemical Harmony of the Universe,” <a href="${supplement}"><cite>Scientific American Supplement</cite></a>, March 31, 1877, p. 1029</figcaption>
        ${scan(`${media}/scientific-american-1029.webp`, 3760, 5448, "2365 405 1070 354", "Scientific American Supplement, page 1029", "M3274 468 H3414 V651 H2494 V688 H2386 V505 H3274 Z")}
      </figure>
      <figure>
        <figcaption>T. Sterry Hunt in <cite>Sketches and Reminiscences of the Radical Club</cite> (1880), pp. <a href="${club(315)}">290</a>–<a href="${club(316)}">291</a></figcaption>
        ${scan(`${media}/radical-club-291.webp`, 1292, 2087, "130 220 1040 344", "Sketches and Reminiscences of the Radical Club, page 291", "M472 235 H1150 V331 H890 V374 H148 V283 H472 Z")}
      </figure>
    </div>` },
  { id: "arrhenius", body: ref => `<p>Taken together, the 1877 reports and Hunt’s 1880 text lay out every piece of the modern argument: carbon dioxide traps heat like greenhouse glass, even a slight rise in its share of the air would produce an almost tropical climate, and burning coal is steadily adding the gas to the atmosphere. Hunt stopped short of predicting global warming only because he thought the oceans might wash the excess carbon dioxide back out as fast as furnaces released it. In 1877 he worried far more about running out of coal and iron than about overheating the planet. Nearly two decades later, Arrhenius published the first quantitative calculation of how rising carbon dioxide would warm the Earth.${ref}</p>`,
    note: `Elisabeth Crawford, “Arrhenius’ 1896 Model of the Greenhouse Effect in Context,” <a href="${crawford}"><cite>Ambio</cite></a> 26 (1997), p. 11.` },
];

export const hunt = { ...lead, html: () => sourceArticle(lead, passages) };
