export const NIGHT_IDS = ["9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"];

// Rows run from nearest the 1770 magnetic pole (top) to farthest (bottom).
export const PLACES = [
  { id: "trondhjem", name: "Trondhjem", region: "Norway", mlat: "+66°", lon: 10.39, lat: 63.43, source: "https://www.nb.no/items/a59bbf03bc5bbf288fa67d7251cdc455" },
  { id: "brunflo", name: "Brunflo", region: "Sweden", mlat: "+65°", lon: 14.83, lat: 63.08, source: "https://www.biodiversitylibrary.org/item/105428" },
  { id: "norrbarke", name: "Norrbärke", region: "Sweden", mlat: "+62°", lon: 15.42, lat: 60.14, source: "https://www.biodiversitylibrary.org/item/105428" },
  { id: "stockholm", name: "Stockholm", region: "Sweden", mlat: "+61°", lon: 18.07, lat: 59.33, source: "https://www.biodiversitylibrary.org/item/105428" },
  { id: "spb", name: "St. Petersburg", region: "Russia", mlat: "+59°", lon: 30.31, lat: 59.94, source: "https://www.biodiversitylibrary.org/item/38626" },
  { id: "lund", name: "Lund", region: "Sweden", mlat: "+58°", lon: 13.19, lat: 55.7, source: "https://www.biodiversitylibrary.org/item/105428" },
  { id: "lubeck", name: "Lübeck", region: "Germany", mlat: "+57°", lon: 10.69, lat: 53.87, source: "https://spdf.gsfc.nasa.gov/pub/data/aaa_special-purpose-datasets/aaa_historical_aurora/misc/temp01.txt" },
  { id: "london", name: "London", region: "Britain", mlat: "+56°", lon: -0.13, lat: 51.51, source: "https://archive.org/details/sim_gentlemans-magazine_1771-08_41_8" },
  { id: "berlin", name: "Berlin", region: "Prussia", mlat: "+55°", lon: 13.4, lat: 52.52, source: "https://spdf.gsfc.nasa.gov/pub/data/aaa_special-purpose-datasets/aaa_historical_aurora/misc/temp01.txt" },
  { id: "montmorency", name: "Montmorency", region: "near Paris", mlat: "+53°", lon: 2.32, lat: 48.99, source: "https://archive.org/details/b30411968/page/26/mode/2up" },
  { id: "denain", name: "Denainvilliers", region: "France", mlat: "+53°", lon: 2.24, lat: 48.18, source: "https://www.biodiversitylibrary.org/item/89160" },
  { id: "cambridge", name: "Cambridge", region: "Massachusetts", mlat: "+52°", lon: -71.11, lat: 42.37, source: "https://archive.org/details/jstor-25057995" },
  { id: "bohringen", name: "Böhringen", region: "Germany", mlat: "+52°", lon: 9.52, lat: 48.49, source: "https://spdf.gsfc.nasa.gov/pub/data/aaa_special-purpose-datasets/aaa_historical_aurora/misc/temp01.txt" },
  { id: "gurzelen", name: "Gurzelen", region: "Switzerland", mlat: "+50°", lon: 7.54, lat: 46.78, source: "https://www.biodiversitylibrary.org/item/43610" },
  { id: "vienna", name: "Vienna", region: "Austria", mlat: "+50°", lon: 16.37, lat: 48.21, source: "http://resolver.kb.nl/resolve?urn=ddd:010713472:mpeg21:a0003:ocr" },
  { id: "nimes", name: "Nîmes", region: "southern France", mlat: "+48°", lon: 4.36, lat: 43.84, source: "https://archive.org/details/b30531871_0001/page/212/mode/2up" },
  { id: "cererols", name: "Cererols", region: "Catalonia", mlat: "+47°", lon: 1.76, lat: 41.78, source: "https://museucienciesjournals.cat/tmgb/issue/vol-17-2010/auroras-boreales-observadas-en-la-peninsula-iberica-baleares-y-canarias-durante-el-siglo-xviii?lang=en" },
  { id: "beijing", name: "Beijing", region: "Father Amiot", mlat: "+30°", lon: 116.4, lat: 39.9, source: "https://archive.org/details/b30411968/page/602/mode/2up" },
  { id: "eastasia", name: "China & Japan", region: "~110 records", mlat: "+19–30°", lon: 128.5, lat: 30.0, source: "https://arxiv.org/abs/1711.00690" },
  { id: "timor", name: "HMS Endeavour", region: "off Timor", mlat: "−21°", lon: 122.0, lat: -10.5, source: "https://library.dbca.wa.gov.au/FullTextFiles/926449.pdf#page=391", mapName: "Off Timor" },
  { id: "mauritius", name: "Mauritius", region: "Le Gentil", mlat: "−24°", lon: 57.5, lat: -20.16, source: "https://archive.org/details/gri_33125012932931" },
];
export const BY_ID = Object.fromEntries(PLACES.map((p) => [p.id, p]));

const fill = (from, to, kind, note) => Object.fromEntries(NIGHT_IDS.filter((n) => +n >= from && +n <= to).map((n) => [n, [kind, note]]));

// [kind, short note] per place per night. Blank = no record.
export const CELLS = {
  trondhjem: {
    9: ["cloud", "Drifting clouds"], 10: ["clear", "Clear and windy; no aurora"], 11: ["new", "Northern lights, clear and calm"],
    12: ["cloud", "Overcast and rain"], ...fill(13, 16, "cloud", "Drifting clouds"), 17: ["new", "Northern lights, clear and calm"],
    18: ["new", "Northern lights again"], 19: ["cloud", "Overcast and rain"], 20: ["cloud", "Overcast"],
  },
  brunflo: { 19: ["new", "Aurora in the evening"] },
  norrbarke: { 10: ["new", "High aurora before dawn on the 11th"] },
  stockholm: { 20: ["new", "Weak aurora all evening"] },
  spb: fill(12, 20, "cloudm", "A month of cloud and rain (2 clear days); no aurora"),
  lund: { 20: ["new", "Faint aurora at 8:30 PM"] },
  lubeck: { 17: ["known", "Aurora"] },
  london: {
    15: ["clear", "“Very fine warm day”; no aurora"], 16: ["clear", "Clear; no aurora"], 17: ["cloud", "“Very hot and gloomy”"],
    18: ["clear", "“An exceeding bright, hot day”; no aurora"], 19: ["cloud", "Stormy"],
  },
  berlin: { 9: ["known", "Aurora"], 17: ["known", "Aurora"] },
  montmorency: { 17: ["known", "Aurora; compass needle restless all day"] },
  denain: {
    9: ["cloud", "Partly cloudy"], 10: ["cloud", "Partly cloudy"], 11: ["cloud", "Overcast"], 12: ["cloud", "Rain"], 13: ["cloud", "Changeable"],
    14: ["clear", "Clear; no aurora"], 16: ["clear", "Clear; no aurora"], 17: ["clear", "Clear; no aurora logged, though one was seen near Paris"],
    18: ["clear", "Clear; no aurora"], 19: ["cloud", "Cloudy"], 20: ["cloud", "Cloudy"],
  },
  cambridge: { 9: ["known", "Aurora"], 10: ["known", "Aurora (the entry NASA misdates to Sept 16)"], 16: ["bug", "NASA lists an aurora here: a misprint for Sept 10"] },
  bohringen: { 17: ["known", "Aurora"], 20: ["known", "Aurora"] },
  gurzelen: { 17: ["known", "“A small northern light”"] },
  vienna: { 17: ["known", "“A very strong northern light” at 9 PM"] },
  nimes: { 17: ["new", "Red aurora beneath Capella, 7–9 PM"] },
  cererols: { 17: ["cand", "Undated “blood-colored rays”; this night is a guess"] },
  beijing: { 17: ["known", "Aurora from 9 PM to 3 AM"] },
  eastasia: {
    10: ["asia1", "Storm begins: a few sightings"], 11: ["asia1", "A few sightings"], 12: ["asia1", "A few sightings"], 13: ["asia1", "A few sightings"],
    14: ["asia2", "Many sightings"], 15: ["asia2", "Many sightings"], 16: ["asia3", "Major surge"], 17: ["asia4", "Peak: 74 of the ~110 records"],
    18: ["asia3", "Strong"], 19: ["asia2", "Final night"],
  },
  timor: { 16: ["known", "Red southern lights seen from the ship"] },
  mauritius: fill(9, 20, "none", "No aurora recorded all month"),
};

export const KIND_LABEL = {
  new: "Aurora, newly found", known: "Aurora, already known", cand: "Possible aurora, date uncertain",
  clear: "Clear sky, no aurora", cloud: "Cloud or rain", cloudm: "Mostly cloud and rain", none: "No aurora recorded",
  bug: "Date error in NASA catalog", asia1: "Aurora", asia2: "Aurora", asia3: "Aurora", asia4: "Aurora",
};

// The China and Japan bracket labels a regional series, offshore between the two.
export function mapMarker(id, kind) {
  if (id === "eastasia") return "aggregate";
  if (kind === "clear") return "ring";
  if (kind === "cloud") return "square";
  if (kind === "none" || kind === "cloudm") return "dash";
  if (kind === "bug") return "cross";
  if (kind === "cand") return "triangle";
  return "solid";
}
