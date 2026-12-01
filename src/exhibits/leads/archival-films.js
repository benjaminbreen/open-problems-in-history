import { esc, leadByline } from "../../render.js";
import { atlasFigure, atlasCredits } from "../../lib/atlas-figure.js";
import world from "../../../assets/shared/maps/world.json" with { type: "json" };
import { places } from "./static/archival-films/places.js";

export const archivalFilmsTitle = "Four figures in unindexed archival film";
export const archivalFilmsDescription =
  "New identifications and uncirculated newsreel footage of Simone de Beauvoir, W. E. B. Du Bois, Claude McKay, and Isaac Babel across French and Russian film archives.";

const media = "/media/leads/archival-films";

const inaBerlinUrl = "https://mediaclip.ina.fr/en/afe00000053-jean-paul-sartre-in-berlin.html";
const rgakfdBeauvoirUrl = "https://www.net-film.ru/film-10247/";
const rgakfdDuBois2kUrl = "https://www.net-film.ru/film-37590/";
const rgakfdDuBoisSoundUrl = "https://www.net-film.ru/film-10909/";
const inaDuBois1949Url = "https://catalogue.ina.fr/doc/TV-RADIO/DA_AFE00003928/le-congres-de-la-paix-salle-pleyel-et-au-stade-buffalo";
const nyplSilentParadeUrl = "https://digitalcollections.nypl.org/items/896ccc00-c6e0-012f-adf9-58d385a7bc34";
const rgakfdMcKayUrl = "https://www.net-film.ru/film-193087/";
const mckayStillCommonsUrl = "https://commons.wikimedia.org/wiki/File:McKay_and_Eastman.jpg";
const rgakfdBabelUrl = "https://www.net-film.ru/film-56091/";

function still({ file, width, height, alt, caption, url, linkLabel }) {
  return `<figure>
    <a href="${media}/${file}" class="still-zoom" data-caption="${esc(caption)}" aria-label="Enlarge ${esc(caption)}">
      <img src="${media}/${file}" width="${width}" height="${height}" alt="${esc(alt)}" loading="lazy">
    </a>
    <figcaption>${esc(caption)} · <a href="${url}">${esc(linkLabel)} ↗</a></figcaption>
  </figure>`;
}

function filmMap() {
  const region = {
    ...world,
    world: false,
    extent: [-92, 26, 52, 65],
    labels: [
      { name: "Atlantic Ocean", lon: -36, lat: 40, kind: "water" },
    ],
    overview: {
      image: world.image,
      bounds: world.bounds,
      extent: world.extent,
      name: "the world",
      title: "World view",
    },
  };
  return `<section class="af-map-section" id="film-map" aria-labelledby="film-map-title">
    ${atlasFigure({
      title: "Where the films were shot",
      titleId: "film-map-title",
      period: "1922–1960",
      region,
      places,
      inspectLabel: "Inspect a city",
      description: "Locations of the four archival film identifications and the 1949 Paris vault lead: Berlin, Moscow, Washington, D.C., and Paris.",
      legend: [
        ["primary", "Digitized footage inspected"],
        ["anchor", "Catalogued vault lead (offline)"],
      ],
      credits: `Locations mark where each newsreel was filmed. ${atlasCredits}`,
    })}
  </section>`;
}

function heroStrip() {
  const cards = [
    { href: "#beauvoir", file: "beauvoir-berlin-1948-ruins.webp", width: 758, height: 576, name: "Simone de Beauvoir", meta: "Berlin, 1948", alt: "Simone de Beauvoir in ruined Berlin, December 1948." },
    { href: "#dubois", file: "dubois-washington-1960-couple.webp", width: 360, height: 270, name: "W. E. B. Du Bois", meta: "Washington, 1960", alt: "W. E. B. Du Bois and Shirley Graham Du Bois in Washington, D.C., June 1960." },
    { href: "#mckay", file: "mckay-moscow-1922-film.webp", width: 370, height: 270, name: "Claude McKay", meta: "Moscow, 1922", alt: "Claude McKay laughing beside Max Eastman in Moscow, late 1922." },
    { href: "#babel", file: "babel-moscow-1934-film.webp", width: 309, height: 240, name: "Isaac Babel", meta: "Moscow, 1934", alt: "Isaac Babel in profile at Eduard Bagritsky’s funeral in Moscow, February 1934." },
  ];
  return `<nav class="af-hero-strip" aria-label="Jump to the four figures">${cards.map(c => `
    <a class="af-hero-card" href="${c.href}">
      <img src="${media}/${c.file}" width="${c.width}" height="${c.height}" alt="${esc(c.alt)}">
      <span class="af-hero-caption"><strong>${esc(c.name)}</strong><span>${esc(c.meta)}</span></span>
    </a>`).join("")}
  </nav>`;
}

export function archivalFilmsHTML() {
  return `<article class="leads-page archival-films">
    <a class="back" href="/leads">← All leads</a>
    <header class="af-mast">
      <h1 class="page-title">${archivalFilmsTitle}</h1>
      <p class="af-deck">A multi-archive sweep surfaced previously unidentified or uncirculated historical film footage of four major twentieth-century figures—Simone de Beauvoir, W. E. B. Du Bois, Claude McKay, and Isaac Babel—sitting in plain sight inside French and Russian newsreel repositories.</p>
      ${heroStrip()}
    </header>
    ${leadByline(
      [
        ["Gemini 4 Neon", "Searched newsreel archives, extracted frames, and verified identifications against dated still photographs; reviewed by Benjamin Breen."],
      ],
      '<a href="#beauvoir">Beauvoir</a><a href="#dubois">Du Bois</a><a href="#mckay">McKay</a><a href="#babel">Babel</a><a href="#method">Method</a><a href="#film-map">Map</a>',
    )}

    <section class="af-case" id="beauvoir">
      <h2>Simone de Beauvoir (1908–1986)</h2>
      <p class="af-meta">Berlin, December 2, 1948 · Moscow, November 1955 · INA AFE00000053 &amp; RGAKFD film-10247</p>
      <p>Simone de Beauvoir was a French existentialist philosopher, novelist, and feminist theorist best known for <i>The Second Sex</i> (1949). Most widely circulated footage of her dates from 1959 onward, and France’s national broadcast archive (INA) begins her curated video dossier in 1962. Yet a 24-second <i>Actualités Françaises</i> clip catalogued solely under Jean-Paul Sartre shows a forty-year-old Beauvoir walking through postwar Berlin ruins and laughing beside Sartre at the Hebbel-Theater on December 2, 1948—eleven years earlier than the usual broadcast baseline, and months before <i>The Second Sex</i> appeared.</p>
      <p>A second, 37-second Soviet sound newsreel (<i>Novosti Dnya</i> No. 58, November 1955) captures Beauvoir and Sartre in Moscow outside the Bolshoi Theatre and meeting director Yuri Zavadsky and actress Lyubov Orlova at the Mossovet Theatre.</p>
      <div class="af-stills cols-3">
        ${still({
          file: "beauvoir-berlin-1948-ruins.webp",
          width: 758, height: 576,
          alt: "Simone de Beauvoir standing between Jean-Paul Sartre and a French officer amid ruined Berlin buildings in December 1948.",
          caption: "Berlin, Dec. 2, 1948 (00:08) · Sartre, Beauvoir, and a French officer",
          url: inaBerlinUrl,
          linkLabel: "INA AFE00000053",
        })}
        ${still({
          file: "beauvoir-berlin-1948-closeup.webp",
          width: 758, height: 576,
          alt: "Simone de Beauvoir smiling between Jean-Paul Sartre and a Hebbel-Theater host in Berlin in December 1948.",
          caption: "Berlin, Dec. 2, 1948 (00:16) · At the Hebbel-Theater (Die Fliegen)",
          url: inaBerlinUrl,
          linkLabel: "INA AFE00000053",
        })}
        ${still({
          file: "beauvoir-moscow-1955-bolshoi.webp",
          width: 312, height: 240,
          alt: "Simone de Beauvoir smiling beside Jean-Paul Sartre outside the Bolshoi Theatre in Moscow in November 1955.",
          caption: "Moscow, Nov. 1955 (00:06:32) · Outside the Bolshoi Theatre",
          url: rgakfdBeauvoirUrl,
          linkLabel: "RGAKFD film-10247",
        })}
      </div>
    </section>

    <section class="af-case" id="dubois">
      <h2>W. E. B. Du Bois (1868–1963)</h2>
      <p class="af-meta">Washington, D.C., June 23, 1960 · Paris, April 28, 1949 (vault lead) · RGAKFD film-37590 &amp; INA AFE00003928</p>
      <p>W. E. B. Du Bois was an American sociologist, historian, civil rights organizer, author of <i>The Souls of Black Folk</i> (1903), and a co-founder of the NAACP. Six minutes of raw 2K footage published by Russia’s state film archive in September 2026 (<code>film-37590</code>), paired with an edited sound newsreel (<code>film-10909</code>), show Du Bois and his wife, writer Shirley Graham Du Bois, at the Soviet Embassy in Washington, D.C. on June 23, 1960, receiving the International Lenin Peace Prize alongside artist Rockwell Kent.</p>
      <p>An offline entry in INA’s official catalogue (<code>AFE00003928</code>) also locates an unstreamed April 28, 1949 French newsreel filming Du Bois at the podium of the World Peace Congress at Paris’s Salle Pleyel—ten years earlier than the 1959 China and Ghana reels usually used in documentaries. By contrast, checking the viral 1917 Silent Parade clip against <a href="${nyplSilentParadeUrl}">NYPL’s front-row photograph</a> confirms Du Bois had already passed the camera before that newsreel started rolling.</p>
      <div class="af-stills">
        ${still({
          file: "dubois-washington-1960-portrait.webp",
          width: 360, height: 270,
          alt: "W. E. B. Du Bois in tuxedo and glasses seated at the dais during his Lenin Peace Prize ceremony in Washington, D.C.",
          caption: "Washington, D.C., June 23, 1960 (00:00:27) · Soviet Embassy ceremony (2K)",
          url: rgakfdDuBois2kUrl,
          linkLabel: "RGAKFD film-37590",
        })}
        ${still({
          file: "dubois-washington-1960-couple.webp",
          width: 360, height: 270,
          alt: "W. E. B. Du Bois and Shirley Graham Du Bois smiling and applauding side by side in Washington, D.C., June 1960.",
          caption: "Washington, D.C., June 23, 1960 (00:02:58) · With Shirley Graham Du Bois",
          url: rgakfdDuBoisSoundUrl,
          linkLabel: "RGAKFD film-10909",
        })}
      </div>
      <p class="af-meta">Offline Paris vault lead: <a href="${inaDuBois1949Url}">INA AFE00003928 · Salle Pleyel, April 28, 1949 ↗</a></p>
    </section>

    <section class="af-case" id="mckay">
      <h2>Claude McKay (1889–1948)</h2>
      <p class="af-meta">Moscow, November–December 1922 · RGAKFD film-193087 (00:08:21–00:08:47)</p>
      <p>Claude McKay was a Jamaican-American poet and novelist whose sonnets and bestseller <i>Home to Harlem</i> (1928) helped launch the Harlem Renaissance. In a 35mm Russian newsreel of the Fourth Congress of the Comintern (<code>film-193087</code>), sixteen seconds of close-ups capture McKay talking with a North African delegate and then laughing beside American editor Max Eastman—whom the Russian catalogue misidentified as “Australian delegate M. Eastman.”</p>
      <p>Comparing the film frame to the well-known 1922 Moscow photograph of McKay and Eastman matches the exact sitting, tweed jacket, patterned tie, and lapel badge, establishing what appears to be McKay’s first identified moving-image footage.</p>
      <div class="af-stills">
        ${still({
          file: "mckay-moscow-1922-film.webp",
          width: 370, height: 270,
          alt: "35mm newsreel frame from late 1922 showing Claude McKay and Max Eastman laughing together in Moscow.",
          caption: "Moscow, Nov.–Dec. 1922 (00:08:41) · 35mm close-up with Max Eastman",
          url: rgakfdMcKayUrl,
          linkLabel: "RGAKFD film-193087",
        })}
        ${still({
          file: "mckay-moscow-1922-still.webp",
          width: 960, height: 575,
          alt: "Contemporary 1922 Moscow photograph of Claude McKay and Max Eastman in the same suits, tie, and lapel badge.",
          caption: "Reference still, Moscow 1922 · Same sitting, jacket, tie, and badge",
          url: mckayStillCommonsUrl,
          linkLabel: "Wikimedia Commons",
        })}
      </div>
    </section>

    <section class="af-case" id="babel">
      <h2>Isaac Babel (1894–1940)</h2>
      <p class="af-meta">Moscow, February 18, 1934 · RGAKFD film-56091 (00:01:05–00:01:11)</p>
      <p>Isaac Babel was a Ukrainian-born Soviet short-story writer celebrated for <i>Red Cavalry</i> and <i>Odessa Stories</i>; he was arrested during Stalin’s Great Purge and executed in 1940. Inside an uncirculated Russian newsreel of poet Eduard Bagritsky’s funeral (<code>film-56091</code>), a continuous six-second 35mm close-up shows Babel standing in the honor guard, identifiable by his round wire-rimmed glasses, high forehead, and profile.</p>
      <div class="af-stills">
        ${still({
          file: "babel-moscow-1934-film.webp",
          width: 309, height: 240,
          alt: "35mm close-up of Isaac Babel in profile wearing round glasses at Eduard Bagritsky’s funeral in Moscow, February 1934.",
          caption: "Moscow, Feb. 18, 1934 (00:01:08) · Honor guard at Bagritsky’s funeral",
          url: rgakfdBabelUrl,
          linkLabel: "RGAKFD film-56091",
        })}
        ${still({
          file: "babel-reference-portrait.webp",
          width: 556, height: 827,
          alt: "1930s portrait photograph of Isaac Babel wearing round wire-rimmed glasses.",
          caption: "1930s reference portrait · Matching glasses, brow, and nose profile",
          url: rgakfdBabelUrl,
          linkLabel: "RGAKFD film-56091",
        })}
      </div>
    </section>

    <section class="af-method" id="method">
      <h2>How Gemini 4 Neon found them</h2>
      <p>Rather than querying film sites only under a subject’s own name—where spouses, foreign guests, and writers at political congresses are routinely omitted or misspelled—Gemini 4 Neon worked from dated itineraries. For each target, the model checked the earliest circulating footage baseline, listed public events likely to draw newsreel cameras (congresses, funerals, theatre tours, embassy ceremonies), and dispatched parallel browser agents across digitized French (INA Mediaclip), Russian (RGAKFD / net-film.ru), American (UCLA/PHI Hearst, MIRC Fox Movietone), and British (Pathé, Movietone, AP) collections. Candidate reels were downloaded locally, sliced into frame contact sheets with <code>ffmpeg</code>, and inspected face-by-face against dated still photographs, discarding unconfirmed or misattributed hits along the way.</p>
    </section>

    ${filmMap()}

    <dialog class="af-viewer" aria-label="Enlarged archival still">
      <header>
        <h2>Archival still</h2>
        <div class="viewer-actions">
          <a class="viewer-source" href="#" target="_blank" rel="noopener">Archive record ↗</a>
          <button type="button" class="viewer-close" aria-label="Close">×</button>
        </div>
      </header>
      <div class="viewer-body"></div>
    </dialog>
  </article>`;
}
