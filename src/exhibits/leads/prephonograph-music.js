import { notedPassages } from "../../lib/lead-notes.js";
import { leadByline } from "../../render.js";
import { WORLD_LAND_PATH, projectLonLat } from "../../lib/world-music-map-paths.js";

export const prephonographMusicTitle = "World music before the phonograph";
export const prephonographMusicDescription =
  "Before wax-cylinder recorders reached fieldworkers in 1890, travelers, naval officers, missionaries, and local writers printed hundreds of non-Western melodies inside ordinary books. Most were never indexed. By searching 1.18 million musical crops extracted from Harvard Library’s digitized books alongside Internet Archive travelogues, we compiled 42 scan-verified, playable melodies from every inhabited continent—and traced how Victorian compilers copied, altered, and mislabeled earlier prints.";

const media = "/media/leads/prephonograph-music";
const img = (slug) => `${media}/img/${slug}.webp`;
const aud = (id) => `${media}/audio/${id}.mp3`;
const dat = (fn) => `${media}/data/${fn}`;
const hathi = (bc) => `https://babel.hathitrust.org/cgi/pt?id=hvd.${bc.toLowerCase()}`;

// All 20 featured melodies (used for both the Interactive World Map and the 20-Melody Gallery)
const TWENTY_MELODIES = [
  {
    num: 1,
    id: "lery_1585_tupinamba_composite",
    year: 1585,
    yearDisplay: "1585",
    era: "early",
    regionGroup: "Americas & Arctic",
    regionKey: "americas",
    place: "Guanabara Bay, Brazil (Tupinambá)",
    lon: -43.2,
    lat: -22.9,
    copied: true,
    title: "Three Tupinambá chants",
    source: "Jean de Léry, Histoire d’un voyage fait en la terre du Brésil (3rd ed., 1585), pp. 159, 279, 285",
    sourceLabel: "Internet Archive",
    sourceUrl: "https://archive.org/details/bub_gb_hW48AAAAcAAJ",
    img: img("lery_1585"),
    w: 394,
    h: 122,
    imgAlt: "1585 movable-type staff notation of the Tupinambá chant Canidé jouve from Jean de Léry’s Brazil narrative.",
    audio: aud("lery_1585_tupinamba_composite"),
    musicalNote: "Movable-type C-clef, 1 flat (Bb), 6 pitch classes",
    summary:
      "The earliest printed notations of Indigenous South American song, heard by the French Huguenot shoemaker Jean de Léry around Guanabara Bay in 1557–58 and set in musical type for his 1585 edition. Nearly two centuries later, Jean-Jacques Rousseau stitched all three chants together and printed them as a song from Canada.",
  },
  {
    num: 2,
    id: "du_halde_1736_air1",
    year: 1736,
    yearDisplay: "1736",
    era: "early",
    regionGroup: "Asia & Middle East",
    regionKey: "asia",
    place: "Beijing, China",
    lon: 116.4,
    lat: 39.9,
    copied: true,
    title: "Air Chinois No. 1 (Liu-ye-jin)",
    source: "Jean-Baptiste Du Halde, Description géographique… de l’Empire de la Chine, Vol. III (1736), p. 328",
    sourceLabel: "Internet Archive",
    sourceUrl: "https://archive.org/details/descriptiongeogr03duha",
    img: img("du_halde_1736"),
    w: 1081,
    h: 383,
    imgAlt: "1736 engraving of Airs Chinois No. 1 in French violin clef from Du Halde’s Description de la Chine.",
    audio: aud("du_halde_1736_air1"),
    musicalNote: "French violin clef (G on bottom line), pure G-major pentatonic",
    summary:
      "Printed in Paris from Jesuit correspondence in Beijing, this tune became Europe’s single most recycled Chinese melody. When Rousseau converted Du Halde’s French violin clef to modern treble clef in 1767, he misread three notes in bar three; William Crotch bypassed Rousseau in 1808 and copied Du Halde cleanly.",
  },
  {
    num: 3,
    id: "shaw_1738_bedouin",
    year: 1738,
    yearDisplay: "1738",
    era: "early",
    regionGroup: "Africa",
    regionKey: "africa",
    place: "Algiers & Barbary Coast, Algeria",
    lon: 3.1,
    lat: 36.7,
    copied: true,
    title: "The Bedoween Airs",
    source: "Thomas Shaw, Travels, or Observations relating to Several Parts of Barbary and the Levant (1738), p. 272",
    sourceLabel: "Internet Archive",
    sourceUrl: "https://archive.org/details/travelsorobserva00shaw",
    img: img("shaw_1738_bedouin"),
    w: 1089,
    h: 216,
    imgAlt: "1738 engraving of The Bedoween Airs from Thomas Shaw’s Travels in Barbary.",
    audio: aud("shaw_1738_bedouin"),
    musicalNote: "Treble clef, shifts from common time to 3/4",
    summary:
      "Collected by the Oxford chaplain Thomas Shaw during twelve years in Algiers. Seventy years later, William Crotch reprinted every note of Shaw’s engraving unchanged in his 1808 anthology, adding an octave bass line and relabeling the Algerian tune simply as “Arabian.”",
  },
  {
    num: 4,
    id: "bonwick_1870_bennelong_sydney",
    year: 1811,
    yearDisplay: "1790s / 1811 (repr. 1870)",
    era: "early",
    regionGroup: "Oceania & Australia",
    regionKey: "oceania",
    place: "Sydney / Port Jackson, Australia (Wangal)",
    lon: 151.2,
    lat: -33.9,
    copied: true,
    title: "Bennelong and Yemmerrawanne’s song (“bang, a-bang”)",
    source: "Edward Jones, Musical Curiosities (1811), reprinted in James Bonwick, Daily Life and Origin of the Tasmanians (1870), p. 35",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044036967420"),
    img: img("bonwick_1870_bennelong"),
    w: 1400,
    h: 171,
    imgAlt: "Printed musical staff with lyrics bang, a-bang from James Bonwick’s 1870 book, reprinting Edward Jones’s 1811 transcription of Bennelong and Yemmerrawanne.",
    audio: aud("bonwick_1870_bennelong_sydney"),
    musicalNote: "2 flats (G minor), dotted rhythm ending in a sharp upward leap",
    summary:
      "Sung in London in the 1790s by Bennelong and Yemmerrawanne, two Wangal men from Sydney Harbour who beat time with rhythm sticks, and first published by Welsh harpist Edward Jones in 1811. Seeing it inside Bonwick’s 1870 book on Tasmania nearly fooled our own pipeline into filing it under Tasmania.",
  },
  {
    num: 5,
    id: "barrow_1804_mooliwa",
    year: 1804,
    yearDisplay: "1804",
    era: "early",
    regionGroup: "Asia & Middle East",
    regionKey: "asia",
    place: "Jiangsu / Grand Canal, China",
    lon: 119.5,
    lat: 32.2,
    copied: true,
    title: "Moo-lee-wha (Jasmine Flower)",
    source: "John Barrow, Travels in China (1804), p. 316",
    sourceLabel: "Internet Archive",
    sourceUrl: "https://archive.org/details/travelsinchinaco00barr",
    img: img("barrow_1804_mooliwa"),
    w: 1125,
    h: 761,
    imgAlt: "Four-line 1804 musical engraving of Moo-lee-wha from John Barrow’s Travels in China.",
    audio: aud("barrow_1804_mooliwa"),
    musicalNote: "D major signature, 14 bars, pentatonic {D, E, G, A, B} mode",
    summary:
      "The earliest widely circulated European print of the famous Chinese folk song Mo Li Hua, gathered during Britain’s 1793 Macartney embassy. Eighty-one years later, a missionary writing from Fujian printed the exact same 75 notes and four line breaks as an illustration of local life.",
  },
  {
    num: 6,
    id: "bowdich_1819_fantee_dirge",
    year: 1819,
    yearDisplay: "1819",
    era: "early",
    regionGroup: "Africa",
    regionKey: "africa",
    place: "Cape Coast, Ghana (Fante)",
    lon: -1.25,
    lat: 5.1,
    copied: true,
    title: "A Fantee Dirge (flutes and drums)",
    source: "T. Edward Bowdich, Mission from Cape Coast Castle to Ashantee (1819), plate 3, No. 12",
    sourceLabel: "Internet Archive",
    sourceUrl: "https://archive.org/details/missionfromcapec00bowd",
    img: img("bowdich_1819_fantee"),
    w: 1000,
    h: 295,
    imgAlt: "1819 engraved score of A Fantee Dirge for flutes and drums from T. E. Bowdich’s Mission to Ashantee.",
    audio: aud("bowdich_1819_fantee_dirge"),
    musicalNote: "2/4 Andante, flutes in parallel thirds answered by fortissimo drums",
    summary:
      "Notated during Bowdich’s 1817 diplomatic mission to Kumasi, alongside fourteen other West African pieces for sanko harp, flutes, and chorus. In 1866 Carl Engel copied this coastal Fante dirge note-for-note and mislabeled it as an Ashanti funeral piece.",
  },
  {
    num: 7,
    id: "burchell_1822_bushman",
    year: 1822,
    yearDisplay: "1822",
    era: "early",
    regionGroup: "Africa",
    regionKey: "africa",
    place: "Northern Cape, South Africa (San)",
    lon: 23.0,
    lat: -29.2,
    copied: false,
    title: "A Bushman Dance",
    source: "William J. Burchell, Travels in the Interior of Southern Africa, Vol. II (1822), p. 66",
    sourceLabel: "Internet Archive",
    sourceUrl: "https://archive.org/details/travelsininterio02burc",
    img: img("burchell_1822_bushman"),
    w: 1277,
    h: 467,
    imgAlt: "Three-staff 1822 score of A Bushman Dance showing company voice, dancer voice, and water-drum in Burchell’s Southern Africa.",
    audio: aud("burchell_1822_bushman"),
    musicalNote: "3-part score (company, dancer, water-drum), 120 BPM explicitly timed",
    summary:
      "Unusually careful fieldwork for 1812: naturalist William Burchell timed the pulse directly (“exactly half a second to each crotchet, or two seconds to a bar”) and separated the communal singing (“Aye O”), the dancer’s part (“Wawa koo”), and the water-drum onto three aligned staves.",
  },
  {
    num: 8,
    id: "vigne_1842_kashmir_chumba",
    year: 1842,
    yearDisplay: "1842",
    era: "mid",
    regionGroup: "Asia & Middle East",
    regionKey: "asia",
    place: "Chamba, Himachal Pradesh / Kashmir",
    lon: 76.1,
    lat: 32.55,
    copied: false,
    title: "National Air of Chumba",
    source: "Godfrey Thomas Vigne, Travels in Kashmir, Ladak, Iskardo (1842), p. 228",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044043451657"),
    img: img("vigne_1842_chumba"),
    w: 1058,
    h: 428,
    imgAlt: "1842 printed musical score titled Moderato from Godfrey Vigne’s Travels in Kashmir, showing treble melody over an open F-octave drone.",
    audio: aud("vigne_1842_kashmir_chumba"),
    musicalNote: "2/4 Moderato, 1 flat (F major), sustained open-octave F bass drone",
    summary:
      "Recorded in the western Himalaya during Vigne’s journeys through Kashmir and the Ravi valley in the late 1830s. Unlike many Victorian travelogue arrangements that forced Western chords onto South Asian melodies, this plate keeps a bare, sustained open-octave drone underneath.",
  },
  {
    num: 9,
    id: "chodzko_1842_persia_azerbaijan",
    year: 1842,
    yearDisplay: "1842",
    era: "mid",
    regionGroup: "Asia & Middle East",
    regionKey: "asia",
    place: "Tabriz / Northern Persia & Azerbaijan",
    lon: 46.3,
    lat: 38.1,
    copied: false,
    title: "Aderbaijani / Persian Air",
    source: "Alexander Chodźko, Specimens of the Popular Poetry of Persia (1842), p. 605",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044004577045"),
    img: img("chodzko_1842_persia"),
    w: 1372,
    h: 397,
    imgAlt: "1842 musical score of an Azerbaijani Persian air from Alexander Chodzko’s Specimens of the Popular Poetry of Persia.",
    audio: aud("chodzko_1842_persia_azerbaijan"),
    musicalNote: "2 sharps, stepping sequential phrases descending by whole tone",
    summary:
      "Published at the back of Polish diplomat Alexander Chodźko’s collection of oral epics and Köroğlu ballads gathered along the Caspian shore. The appendix prints five Persian and Azerbaijani airs directly alongside the poetic meters.",
  },
  {
    num: 10,
    id: "wilkes_1845_samoa_war",
    year: 1845,
    yearDisplay: "1845",
    era: "mid",
    regionGroup: "Oceania & Australia",
    regionKey: "oceania",
    place: "Upolu, Samoa",
    lon: -171.75,
    lat: -13.9,
    copied: false,
    title: "Samoan War Song (“E-si-a Samoa”)",
    source: "Charles Wilkes, Narrative of the United States Exploring Expedition, Vol. II (1845), p. 115",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044058272733"),
    img: img("wilkes_1845_samoa_war"),
    w: 1246,
    h: 540,
    imgAlt: "1845 three-line musical notation of the Samoan song E-si-a Samoa in 6/8 time from Charles Wilkes’s U.S. Exploring Expedition.",
    audio: aud("wilkes_1845_samoa_war"),
    musicalNote: "6/8 time, 2 flats (Bb major), full 13-bar vocal melody with Samoan text",
    summary:
      "Notated during the 1839–40 U.S. Exploring Expedition survey of Samoa, along with a companion two-part boat song (“Fo-fa-e”, featured in the copy comparisons above). Both plates preserve full Samoan syllabic underlay.",
  },
  {
    num: 11,
    id: "rivero_1853_peru_haravi",
    year: 1853,
    yearDisplay: "1853",
    era: "mid",
    regionGroup: "Americas & Arctic",
    regionKey: "americas",
    place: "Andean Highlands, Peru",
    lon: -72.0,
    lat: -13.5,
    copied: false,
    title: "Haravi in Sol Minor",
    source: "Mariano Eduardo de Rivero y Ustáriz & Johann Jakob von Tschudi, Peruvian Antiquities (1853), p. 167",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044072261506"),
    img: img("rivero_1853_peru"),
    w: 1400,
    h: 507,
    imgAlt: "1853 musical notation titled I—Haravi in Sol Minor from Rivero and Tschudi’s Peruvian Antiquities.",
    audio: aud("rivero_1853_peru_haravi"),
    musicalNote: "2/4 time, G minor, flowing parallel thirds over arpeggiated bass",
    summary:
      "An early published transcription of an Andean harawi (yaraví) lament, co-authored by Peruvian naturalist Mariano de Rivero—one of the rare nineteenth-century sources written by a scholar born in the region rather than a visiting European traveler.",
  },
  {
    num: 12,
    id: "northup_1855_roaring_river",
    year: 1855,
    yearDisplay: "1855",
    era: "mid",
    regionGroup: "Americas & Arctic",
    regionKey: "americas",
    place: "Bayou Boeuf / Red River, Louisiana",
    lon: -92.4,
    lat: 31.1,
    copied: false,
    title: "“Roaring River” (Red River Plantation fiddle air)",
    source: "Solomon Northup, Twelve Years a Slave (1855), p. 342",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044025055252"),
    img: img("northup_1855_roaring"),
    w: 1400,
    h: 182,
    imgAlt: "1855 single-staff violin notation of Roaring River from the appendix of Solomon Northup’s Twelve Years a Slave.",
    audio: aud("northup_1855_roaring_river"),
    musicalNote: "G major (1 sharp), brisk fiddle phrasing with staccato leaps",
    summary:
      "Printed in the appendix to Solomon Northup’s memoir—one of the earliest musical transcriptions tied directly to an enslaved African-American violinist’s own repertory in antebellum Louisiana, a decade before Slave Songs of the United States (1867).",
  },
  {
    num: 13,
    id: "kane_1856_greenland_inuit",
    year: 1856,
    yearDisplay: "1856",
    era: "mid",
    regionGroup: "Americas & Arctic",
    regionKey: "americas",
    place: "Smith Sound / Etah, Northwest Greenland (Inuit)",
    lon: -70.5,
    lat: 74.5,
    copied: false,
    title: "Greenland Inuit chant (“Am-na-yah”)",
    source: "Elisha Kent Kane, Arctic Explorations: The Second Grinnell Expedition (1856), p. 433",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("HW9GSM"),
    img: img("kane_1856_greenland"),
    w: 1400,
    h: 249,
    imgAlt: "1856 musical staff of the Greenland Inuit chant Am-na-yah with triplets and flat accidentals from Elisha Kent Kane’s Arctic Explorations.",
    audio: aud("kane_1856_greenland_inuit"),
    musicalNote: "Explicit Bb and Eb accidentals with descending triplet figures",
    summary:
      "Transcribed during the American Grinnell Expedition’s winters trapped in the ice of Smith Sound, where Kane’s crew depended on Inughuit hunters for survival. Notice how the scribe uses triplets and explicit flats rather than forcing a standard hymn rhythm.",
  },
  {
    num: 14,
    id: "hanoteau_1867_kabyle_dadda",
    year: 1867,
    yearDisplay: "1867",
    era: "mid",
    regionGroup: "Africa",
    regionKey: "africa",
    place: "Djurdjura Mountains, Algeria (Kabyle / Amazigh)",
    lon: 4.2,
    lat: 36.45,
    copied: false,
    title: "Kabyle song (“A sidi Rebbi”)",
    source: "Adolphe Hanoteau, Poésies populaires de la Kabylie du Jurjura (1867), p. 487",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("HW8MPE"),
    img: img("hanoteau_1867_kabyle"),
    w: 1400,
    h: 251,
    imgAlt: "1867 Presto 2/4 staff notation of the Kabyle song A sidi Rebbi from Adolphe Hanoteau’s Poésies populaires de la Kabylie.",
    audio: aud("hanoteau_1867_kabyle_dadda"),
    musicalNote: "2/4 Presto, narrow 4-pitch tetrachord (G–A–B–C)",
    summary:
      "A brisk Amazigh melody from the Kabylie highlands printed in the musical appendix to General Adolphe Hanoteau’s bilingual Kabyle-French poetry anthology. Its entire melodic contour turns tightly inside a four-note span.",
  },
  {
    num: 15,
    id: "hawaii_1868_liliuokalani",
    year: 1868,
    yearDisplay: "1868",
    era: "mid",
    regionGroup: "Oceania & Australia",
    regionKey: "oceania",
    place: "Honolulu, Hawaii",
    lon: -157.85,
    lat: 21.3,
    copied: false,
    title: "He Mele La Hui Hawaii (by Lilia K. Dominis)",
    source: "Hawaiian Club Papers (Boston, 1868), p. 126",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044019910470"),
    img: img("hawaii_1868_liliuokalani"),
    w: 1107,
    h: 363,
    imgAlt: "1868 four-part vocal score of He Mele La Hui Hawaii by Mrs. Lilia K. Dominis, the future Queen Liliuokalani.",
    audio: aud("hawaii_1868_liliuokalani"),
    musicalNote: "4-part SATB choral score in G major, composed by an Indigenous royal",
    summary:
      "Published in Boston twenty-three years before its composer ascended the throne as Queen Liliʻuokalani. Composed in 1866 at King Kamehameha V’s request, it is a striking counterpoint to outsider transcriptions: an Indigenous Pacific composer writing directly in four-part staff notation.",
  },
  {
    num: 16,
    id: "schweinfurth_1874_mittoo_en",
    year: 1874,
    yearDisplay: "1874",
    era: "late",
    regionGroup: "Africa",
    regionKey: "africa",
    place: "Bahr el-Ghazal, South Sudan (Mittu)",
    lon: 29.8,
    lat: 6.2,
    copied: true,
    title: "Mittoo Air",
    source: "Georg Schweinfurth, The Heart of Africa (1874), p. 487 / Im Herzen von Afrika (1874), p. 498",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("TZ1JJE"),
    img: img("schweinfurth_1874_mittoo"),
    w: 1124,
    h: 308,
    imgAlt: "1874 two-line musical score titled Mittoo air from Georg Schweinfurth’s The Heart of Africa.",
    audio: aud("schweinfurth_1874_mittoo_en"),
    musicalNote: "2/4 time, 1 flat, terraced downward sequence (C–A → Bb–G → A–F → F–D)",
    summary:
      "Notated by botanist Georg Schweinfurth in the upper Nile basin during 1869–71. The melody steps down four linked terraces with 16th-note turns. Comparing Harvard’s English and German 1874 editions shows every single note identical—a clean control for our copy-detection software.",
  },
  {
    num: 17,
    id: "blunt_1881_nejd_bedouin",
    year: 1881,
    yearDisplay: "1881",
    era: "late",
    regionGroup: "Asia & Middle East",
    regionKey: "asia",
    place: "Ha’il / Nejd, Central Arabia",
    lon: 41.7,
    lat: 27.5,
    copied: false,
    title: "Arabian Nejd Bedouin chant",
    source: "Lady Anne Blunt, A Pilgrimage to Nejd, the Cradle of the Arab Race (1881), p. 143",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044037721115"),
    img: img("blunt_1881_nejd"),
    w: 1400,
    h: 394,
    imgAlt: "1881 two-line Bedouin chant with sustained opening fermata and accent marks from Lady Anne Blunt’s Pilgrimage to Nejd.",
    audio: aud("blunt_1881_nejd_bedouin"),
    musicalNote: "Unmetered opening drone shifting into accented 2/4 phrases (5 pitch classes)",
    summary:
      "Transcribed by Lady Anne Blunt—a trained violinist and fluent Arabic speaker—during her 1878–79 desert journey to Ha’il. The score opens with three long held notes under a fermata before settling into an accented descending chant.",
  },
  {
    num: 18,
    id: "baker_1882_iroquois_war",
    year: 1882,
    yearDisplay: "1882",
    era: "late",
    regionGroup: "Americas & Arctic",
    regionKey: "americas",
    place: "Seneca Reservation, Western New York (Iroquois)",
    lon: -78.8,
    lat: 42.5,
    copied: false,
    title: "Iroquois / Seneca War Song No. IX",
    source: "Theodore Baker, Über die Musik der nordamerikanischen Wilden (Leipzig, 1882), p. 78",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044011695400"),
    img: img("baker_1882_iroquois"),
    w: 1400,
    h: 484,
    imgAlt: "1882 bass-clef two-part score of Seneca War Song IX with grace notes and chorus from Theodore Baker’s dissertation.",
    audio: aud("baker_1882_iroquois_war"),
    musicalNote: "Bass clef, 2/8 Andante con moto, solo with grace-note bends over rhythmic chorus",
    summary:
      "From the first academic doctoral dissertation ever written on Native American music (Leipzig, 1882). Baker did direct fieldwork among the Seneca in New York and at the Carlisle Indian School, recording vocal grace-note slides alongside the steady staccato chorus (“Yĕ! yĕ! yĕ!”).",
  },
  {
    num: 19,
    id: "manchester_1889_dahomey_warrior",
    year: 1889,
    yearDisplay: "1889",
    era: "late",
    regionGroup: "Africa",
    regionKey: "africa",
    place: "Abomey / Kingdom of Dahomey, Benin",
    lon: 2.0,
    lat: 7.2,
    copied: false,
    title: "Dahomian Warrior’s Song",
    source: "Journal of the Manchester Geographical Society, Vol. 5 (1889), p. 333",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("32044102916228"),
    img: img("manchester_1889_dahomey"),
    w: 1400,
    h: 335,
    imgAlt: "1889 score of a Dahomian warrior’s song in G major from Volume 5 of the Journal of the Manchester Geographical Society.",
    audio: aud("manchester_1889_dahomey_warrior"),
    musicalNote: "Common time, 1 sharp, vocal line over rhythmic bass accompaniment",
    summary:
      "Printed in a provincial British geographical journal on the eve of the Franco-Dahomean Wars. Because Harvard’s catalog lists the journal’s 1885 founding date rather than the volume year, we verified the exact issue date (Vol. 5, 1889) before adding it to the corpus.",
  },
  {
    num: 20,
    id: "cmg_1891_nyamwezi_ugogo",
    year: 1891,
    yearDisplay: "Jan. 1891",
    era: "late",
    regionGroup: "Africa",
    regionKey: "africa",
    place: "Ugogo Caravan Route, Central Tanzania (Nyamwezi)",
    lon: 35.75,
    lat: -6.15,
    copied: false,
    title: "An Nyamwezi Porters’ Song, sung in Ugogo",
    source: "The Church Missionary Gleaner, Vol. XVIII, No. 205 (January 1891), p. 11",
    sourceLabel: "HathiTrust",
    sourceUrl: hathi("AH6HDV"),
    img: img("cmg_1891_nyamwezi"),
    w: 1400,
    h: 376,
    imgAlt: "January 1891 choral score of An Nyamwezi Porters’ Song sung in Ugogo from The Church Missionary Gleaner.",
    audio: aud("cmg_1891_nyamwezi_ugogo"),
    musicalNote: "6/8 time, D major (2 sharps), rhythmic caravan march chorus",
    summary:
      "Sung by Nyamwezi caravan porters (pagazi) crossing the dry Ugogo plateau between the Swahili coast and Lake Tanganyika. Published in January 1891—just months after Fewkes’s first wax cylinders in Maine—it marks the exact boundary between ear-transcribed travelogue scores and recorded sound.",
  },
];

// A/B and A/B/C side-by-side copy-comparison sets
const AB_PAIRS = [
  {
    id: "pair-samoa",
    kicker: "Comparison 1 · Samoa, 1845 → 1888",
    title: "Two flats disappear on the way from Washington to London",
    badge: "27 identical staff positions · 43-year span · p = 0.0005",
    summary:
      "In 1845 the U.S. Exploring Expedition printed a two-voice Samoan boat song (“Fo-fa-e”) in G minor, with two flats in the key signature and an explicit C-sharp accidental. Forty-three years later, Laura Alexandrine Smith reprinted it in The Music of the Waters. Every notehead sits on the exact same line or space, in the exact same rhythm—but her engraver left out both the two-flat key signature and the C-sharp sharp sign. Listen to both players below: dropping those marks shifts the melody out of minor into a bright, major-sounding mode.",
    stats: "Rhythm match: 1.000 (100%) · Transposed pitch match: 0.895 · Exact difference: 2 altered C-sharps + dropped Bb/Eb key signature · Permutation p = 0.0005",
    sides: [
      {
        tag: "Original · 1845",
        isCopy: false,
        title: "Charles Wilkes, U.S. Exploring Expedition (1845)",
        img: img("wilkes_1845_samoa_boat"),
        w: 1236,
        h: 370,
        alt: "1845 engraving of the Samoan boat song Fo-fa-e in two flats with explicit C-sharp accidental.",
        audio: aud("wilkes_1845_samoa_boat"),
        note: "Two flats (G minor) and a sharp sign before C on “fa.” Low C4 octave reinforcement in the second voice.",
        link: hathi("32044058272733"),
        linkText: "HathiTrust scan ↗",
      },
      {
        tag: "Copy · 1888",
        isCopy: true,
        title: "Laura Alexandrine Smith, Music of the Waters (1888)",
        img: img("smith_1888_samoa_boat"),
        w: 1400,
        h: 517,
        alt: "1888 reprint of the Samoan boat song Fo-fa-e with no key signature and no C-sharp accidental.",
        audio: aud("smith_1888_samoa_boat"),
        note: "Key signature missing; C-sharp accidental missing; bass C4 omitted. Same lyrics (“Fo-fa-e / Na-a-gi-le-fo-e”) and identical note positions.",
        link: hathi("HWDEYW"),
        linkText: "HathiTrust scan ↗",
      },
    ],
  },
  {
    id: "pair-boatmen",
    kicker: "Comparison 2 · China, 1804 → 1808 → 1866 & 1888",
    title: "One rowing song splits into two family branches",
    badge: "3-way tree proven by a 4-note change · 84-year span",
    summary:
      "John Barrow printed a Chinese boatmen’s rowing song (“Hai-yo hai-yau”) in G major in 1804. Four years later, Oxford music professor William Crotch rearranged it as a canon, transposed it down a whole step to F major, and altered four quick turnaround notes from D–G–F♯–G to C–E–F–C. Sixty years later, Carl Engel went back to Barrow’s original G major—while in 1888 Laura Alexandrine Smith copied Crotch, inheriting both his F-major key and his exact C–E–F–C change.",
    stats: "Barrow 1804 → Engel 1866: 1.000 substring match in G major (0 semitones) · Crotch 1808 → Smith 1888: 1.000 substring match in F major (0 semitones, p = 0.0010) · Barrow vs. Smith directly: p = 0.7012",
    threeCol: true,
    sides: [
      {
        tag: "Original · 1804",
        isCopy: false,
        title: "John Barrow, Travels in China (1804)",
        img: img("barrow_1804_boatmen"),
        w: 1170,
        h: 781,
        alt: "1804 engraving of the Chinese Boatmen’s Song in G major from John Barrow’s Travels in China.",
        audio: aud("barrow_1804_boatmen"),
        note: "G major (1 sharp). Turnaround in bar 5 reads D–G–F♯–G. Carl Engel kept this G-major version in 1866.",
        link: "https://archive.org/details/travelsinchinaco00barr",
        linkText: "Internet Archive ↗",
      },
      {
        tag: "Branch A · 1808",
        isCopy: true,
        title: "William Crotch, Specimens (1808, No. 320)",
        img: img("crotch_1808_boatmen"),
        w: 950,
        h: 214,
        alt: "1808 engraving of William Crotch’s No. 320 Song of the Chinese Boatmen in F major.",
        audio: aud("crotch_1808_320_boatmen"),
        note: "Transposed to F major (1 flat). Introduces the distinctive C–E–F–C four-note figure in bar 5.",
        link: "https://archive.org/details/specimensofvario01crot",
        linkText: "Internet Archive ↗",
      },
      {
        tag: "Branch A Copy · 1888",
        isCopy: true,
        title: "Laura Alexandrine Smith (1888, p. 352)",
        img: img("smith_1888_chinese_boat"),
        w: 1400,
        h: 363,
        alt: "1888 reprint of the Chinese Boatman’s Song in F major preserving Crotch’s C-E-F-C turnaround.",
        audio: aud("smith_1888_chinese_boat"),
        note: "Inherits both Crotch’s F-major key and his exact C–E–F–C turnaround eighty years later (lower staff, bar 1).",
        link: hathi("HWDEYW"),
        linkText: "HathiTrust scan ↗",
      },
    ],
  },
  {
    id: "pair-fantee",
    kicker: "Comparison 3 · Ghana, 1819 → 1866",
    title: "A Fante dirge becomes an Ashanti dirge",
    badge: "1.000 melody match · Ethnic misattribution · 47-year span",
    summary:
      "In 1819, T. Edward Bowdich clearly labeled plate 12 of his West African music appendix “A Fantee Dirge,” for flutes playing in parallel thirds answered by fortissimo drums. When Carl Engel reproduced the exact same score in his influential 1866 textbook, he relabeled it as music of the Ashanti—the coastal Fante’s chief political rivals—and simplified Bowdich’s two-note drum beat (G2+C3) down to a single note (G2).",
    stats: "Interval match: 1.000 · Transposed pitch match: 1.000 (0 semitones) · Rhythm match: 1.000 · Permutation p = 0.0005",
    sides: [
      {
        tag: "Original · 1819",
        isCopy: false,
        title: "T. E. Bowdich, Mission to Ashantee (1819)",
        img: img("bowdich_1819_fantee"),
        w: 1000,
        h: 295,
        alt: "1819 engraving labeled A Fantee Dirge in Bowdich’s Mission from Cape Coast Castle to Ashantee.",
        audio: aud("bowdich_1819_fantee_dirge"),
        note: "Explicitly titled “A Fantee Dirge.” Parallel-third flutes in 2/4 Andante, answered by two-note drum chords.",
        link: "https://archive.org/details/missionfromcapec00bowd",
        linkText: "Internet Archive ↗",
      },
      {
        tag: "Copy · 1866",
        isCopy: true,
        title: "Carl Engel, Study of National Music (1866)",
        img: img("engel_1866_ashanti"),
        w: 1400,
        h: 379,
        alt: "1866 reprint of the same dirge in Carl Engel’s Study of National Music, relabeled Ashanti.",
        audio: aud("engel_1866_ashanti_dirge"),
        note: "Identical flute line, tempo, and dynamics, but attributed to the Ashanti tribe with the upper drum note removed.",
        link: hathi("32044041025362"),
        linkText: "HathiTrust scan ↗",
      },
    ],
  },
  {
    id: "pair-mooliwa",
    kicker: "Comparison 4 · China, 1804 → 1885",
    title: "Seventy-five identical notes, eighty-one years apart",
    badge: "1.000 match across 75 notes · 81-year span · p = 0.0005",
    summary:
      "When missionary Edwin Joshua Dukes published Everyday Life in China (1885) based on his years in Fujian, he included a four-line score of “Moo-lee-wha” (Jasmine Flower) to illustrate Chinese melody. Placed next to John Barrow’s 1804 engraving, it is not a fresh Fujian transcription at all: all 75 notes, all 14 bars, the D-major key signature, and even the four-line break pattern (3, 4, 3, and 4 bars per line) are copied verbatim from Barrow.",
    stats: "Interval match: 1.000 · Pitch match: 1.000 (0 semitones) · Rhythm match: 1.000 · Permutation p = 0.0005",
    sides: [
      {
        tag: "Original · 1804",
        isCopy: false,
        title: "John Barrow, Travels in China (1804, p. 316)",
        img: img("barrow_1804_mooliwa"),
        w: 1125,
        h: 761,
        alt: "1804 engraving of Moo-lee-wha from Barrow’s Travels in China.",
        audio: aud("barrow_1804_mooliwa"),
        note: "14 bars across 4 staves (3 / 4 / 3 / 4 bars per system), D-major key signature, common time.",
        link: "https://archive.org/details/travelsinchinaco00barr",
        linkText: "Internet Archive ↗",
      },
      {
        tag: "Copy · 1885",
        isCopy: true,
        title: "Edwin Joshua Dukes, Everyday Life in China (1885)",
        img: img("dukes_1885_mooliwa"),
        w: 1043,
        h: 623,
        alt: "1885 reprint of Moo-lee-wha in Edwin Joshua Dukes’s Everyday Life in China.",
        audio: aud("dukes_1885_fujian_mooliwa"),
        note: "Identical 75 notes, 14 bars, key signature, and line breaks—re-typeset straight from Barrow 81 years later.",
        link: hathi("32044019572783"),
        linkText: "HathiTrust scan ↗",
      },
    ],
  },
  {
    id: "pair-tupinamba",
    kicker: "Comparison 5 · Brazil → “Canada”, 1585 → 1767",
    title: "Three Brazilian chants stitched into one “Canadian” song",
    badge: "0.900 substring match · 182-year span · p = 0.0005",
    summary:
      "Jean-Jacques Rousseau’s famous Dictionnaire de musique (1767) printed a “Chanson des Sauvages du Canada” that European readers quoted for generations. Musicologist Frank Harrison noted in 1973 that the tune actually came from Brazil. Running our alignment code confirms it quantitatively: Rousseau’s single melody concatenates all three of Jean de Léry’s 1585 Tupinambá chants in order, dropping Léry’s B-flat key signature and smoothing the phrasing into barlines.",
    stats: "Global transposed pitch match: 0.788 · Substring pitch match: 0.900 · Permutation p = 0.0005",
    sides: [
      {
        tag: "Original · 1585",
        isCopy: false,
        title: "Jean de Léry, Brésil (1585, 3 chants concatenated)",
        img: img("lery_1585"),
        w: 394,
        h: 122,
        alt: "1585 movable-type chant Canidé jouve from Jean de Léry’s Brazil travelogue.",
        audio: aud("lery_1585_tupinamba_composite"),
        note: "Movable-type C-clef with B-flat, printed across three separate chapters of Léry’s Brazil narrative.",
        link: "https://archive.org/details/bub_gb_hW48AAAAcAAJ",
        linkText: "Internet Archive ↗",
      },
      {
        tag: "Misattributed Copy · 1767",
        isCopy: true,
        title: "J.-J. Rousseau, Dictionnaire de musique (1767)",
        img: img("rousseau_1767_canada"),
        w: 1337,
        h: 296,
        alt: "1767 engraving titled Chanson des Sauvages du Canada from Rousseau’s Dictionnaire de musique.",
        audio: aud("rousseau_1767_canada"),
        note: "Combines all three Brazilian chants (“Canidé jouve… He he he…”) under a Canadian heading with no B-flat.",
        link: "https://archive.org/details/dictionnairedemu00rous",
        linkText: "Internet Archive ↗",
      },
    ],
  },
];

// All 10 verified copy-dependent lineages (summary table)
const LINEAGE_ROWS = [
  ["1. Chinese Boatmen", "Barrow (1804) → Crotch (1808) → Smith (1888); Barrow → Engel (1866)", "84 yr", "1.000 (sub)", "0.0010", "Smith inherits Crotch’s F-major key and C–E–F–C change; Engel keeps Barrow’s G major."],
  ["2. Samoan Boat-Song", "Wilkes (1845) → Smith (1888)", "43 yr", "0.895", "0.0005", "Identical 27 staff positions and rhythm (1.000), but 2-flat key signature and C♯ dropped."],
  ["3. Fante → Ashanti Dirge", "Bowdich (1819) → Engel (1866)", "47 yr", "1.000", "0.0005", "Identical flute melody relabeled from Fante to Ashanti; 2-note drum chord reduced to 1 note."],
  ["4. Moo-lee-wha", "Barrow (1804) → Dukes (1885, Fujian)", "81 yr", "1.000", "0.0005", "All 75 notes, 14 bars, and 4 line breaks copied verbatim 81 years later."],
  ["5. Nile Boatmen Chorus", "Engel (1866) → Smith (1888)", "22 yr", "1.000 (sub)", "0.0005", "Identical G-major bass-octave chorus; “Yulla haily” misprinted as “Yul-la nai-ly.”"],
  ["6. Liu-ye-jin (China)", "Du Halde (1736) → Rousseau (1767) & Crotch (1808)", "72 yr", "0.975 / 1.000", "0.0005", "Rousseau misread 3 notes converting French violin clef; Crotch bypassed him to copy Du Halde."],
  ["7. Tupinambá → Canada", "Léry (1585) → Rousseau (1767)", "182 yr", "0.900 (sub)", "0.0005", "Three Brazilian chants stitched into one “Canadian” song; B-flat dropped."],
  ["8. Algerian Bedouin Air", "Shaw (1738) → Crotch (1808)", "70 yr", "1.000", "0.0005", "Verbatim copy with added bass octaves; Algeria relabeled as generic “Arabian.”"],
  ["9. South Sudan Mittoo Air", "Schweinfurth (1874 English) ↔ (1874 German)", "0 yr", "1.000", "0.0005", "Positive control: simultaneous bilingual editions preserve every 16th-note ornament."],
  ["10. Quito Yaravíes", "Congreso de Americanistas (1882) ↔ Grammatica (1883)", "1 yr", "1.000", "0.0005", "Found blindly via 64-bit phash Hamming distance = 8; twin pulls from the same lithographic stone."],
];

// Decade counts of clean pre-1890 Harvard candidate books
const DECADE_COUNTS = [
  ["1790s", 1],
  ["1800s", 1],
  ["1810s", 2],
  ["1820s", 1],
  ["1830s", 4],
  ["1840s", 11],
  ["1850s", 30],
  ["1860s", 73],
  ["1870s", 88],
  ["1880s", 154],
  ["1890", 13],
];

function decadeChartHTML() {
  const max = 154;
  return `
    <div class="pm-chart-card" role="figure" aria-label="Bar chart of 378 pre-1890 Harvard candidate volumes containing non-Western musical notation by decade">
      <p class="pm-chart-title">Harvard pre-1890 candidate books by decade (378 volumes)</p>
      <p class="pm-chart-sub">Frank Harrison’s standard inventory stops at 1800. In Harvard’s digitized collection alone, printed notations of non-Western music jump from 1–4 books per decade before 1830 to 154 in the 1880s.</p>
      <div class="pm-bars">
        ${DECADE_COUNTS.map(([dec, n]) => {
          const pct = Math.max(2, Math.round((n / max) * 100));
          const peak = n >= 70 ? " is-peak" : "";
          return `<div class="pm-bar-col${peak}"><span class="pm-bar-val">${n}</span><div class="pm-bar-fill" style="height:${pct}%"></div></div>`;
        }).join("")}
      </div>
      <div class="pm-bar-labels">
        ${DECADE_COUNTS.map(([dec]) => `<span>${dec}</span>`).join("")}
      </div>
    </div>`;
}

function worldMapHTML() {
  const first = TWENTY_MELODIES[0];
  // Two visual copy-travel arcs on the world map (Brazil -> Paris, Samoa -> London, Ghana -> London)
  const arcPairs = [
    [[-43.2, -22.9], [2.35, 48.85]],    // Brazil -> Paris (Rousseau 1767)
    [[-171.75, -13.9], [-0.12, 51.5]],  // Samoa -> London (Smith 1888)
    [[-1.25, 5.1], [-0.12, 51.5]],      // Ghana -> London (Engel 1866)
    [[119.5, 32.2], [-0.12, 51.5]],     // China -> London (Barrow/Crotch/Smith)
  ];

  const arcsSvg = arcPairs
    .map(([a, b]) => {
      const [x1, y1] = projectLonLat(a[0], a[1]);
      const [x2, y2] = projectLonLat(b[0], b[1]);
      const mx = ((x1 + x2) / 2).toFixed(1);
      const my = (Math.min(y1, y2) - 38).toFixed(1);
      return `<path class="pm-map-arc" d="M${x1},${y1} Q${mx},${my} ${x2},${y2}"></path>`;
    })
    .join("");

  const nodesSvg = TWENTY_MELODIES.map((m, idx) => {
    const [x, y] = projectLonLat(m.lon, m.lat);
    const sel = idx === 0 ? " is-selected" : "";
    return `<g class="pm-map-node${sel}" tabindex="0" role="button" aria-pressed="${idx === 0}" aria-label="${m.place} (${m.yearDisplay}): ${m.title}" data-id="${m.id}" data-era="${m.era}" data-copied="${m.copied}">
      <circle class="pm-dot-ring" cx="${x}" cy="${y}" r="10"></circle>
      <circle class="pm-dot-core" cx="${x}" cy="${y}" r="5.5"></circle>
      <title>${m.place} (${m.yearDisplay}) — ${m.title}</title>
    </g>`;
  }).join("");

  // Graticule lines (equator, +/-30, +/-60 lat; every 60 deg lon)
  const grat = [
    ...[60, 30, 0, -30].map((lat) => {
      const y = projectLonLat(0, lat)[1];
      return `<line class="pm-map-graticule" x1="0" y1="${y}" x2="960" y2="${y}"></line>`;
    }),
    ...[-120, -60, 0, 60, 120].map((lon) => {
      const x = projectLonLat(lon, 0)[0];
      return `<line class="pm-map-graticule" x1="${x}" y1="0" x2="${x}" y2="440"></line>`;
    }),
  ].join("");

  const mapPayload = JSON.stringify(
    TWENTY_MELODIES.map(({ id, yearDisplay, place, regionGroup, title, summary, source, sourceLabel, sourceUrl, musicalNote, audio, img: im, imgAlt }) => ({
      id, yearDisplay, place, regionGroup, title, summary, source, sourceLabel, sourceUrl, musicalNote, audio, img: im, imgAlt,
    }))
  ).replace(/</g, "\\u003c");

  return `
    <section class="pm-exhibit" id="world-map" aria-labelledby="world-map-title">
      <div class="pm-exhibit-head">
        <p class="pm-kicker">Interactive Map · 1585–1891</p>
        <h3 id="world-map-title">Where the melodies were written down</h3>
        <p class="pm-exhibit-intro">Click any dot to see the original printed score and play the melody. Red dots mark melodies that were later copied, altered, or mislabeled in European compilations; dashed arcs trace four of those routes back to London and Paris.</p>
      </div>
      <div class="pm-filter-bar" role="group" aria-label="Filter melodies on the map">
        <button type="button" class="pm-filter-btn is-active" data-filter="all" aria-pressed="true">All 20 (1585–1891)</button>
        <button type="button" class="pm-filter-btn" data-filter="early" aria-pressed="false">Before 1830 (7)</button>
        <button type="button" class="pm-filter-btn" data-filter="mid" aria-pressed="false">1830–1869 (8)</button>
        <button type="button" class="pm-filter-btn" data-filter="late" aria-pressed="false">1870–1891 (5)</button>
        <button type="button" class="pm-filter-btn" data-filter="copied" aria-pressed="false">Copied in later books (7)</button>
      </div>
      <div class="pm-map-frame">
        <svg class="pm-map-svg" viewBox="0 0 960 440" role="img" aria-label="World map plotting twenty pre-phonograph non-Western musical notations from 1585 to 1891">
          ${grat}
          <path class="pm-map-land" d="${WORLD_LAND_PATH}"></path>
          ${arcsSvg}
          ${nodesSvg}
        </svg>
        <div class="pm-map-legend">
          <span><i class="pm-leg-dot is-field"></i>Independent field or local print</span>
          <span><i class="pm-leg-dot is-copy"></i>Later copied, altered, or mislabeled in Europe</span>
        </div>
      </div>

      <div class="pm-map-detail" aria-live="polite">
        <div>
          <p class="pm-detail-meta" data-detail-meta>${first.yearDisplay} · ${first.place} · ${first.regionGroup}</p>
          <h4 class="pm-detail-title" data-detail-title>${first.title}</h4>
          <p class="pm-detail-desc" data-detail-desc>${first.summary}</p>
          <p class="pm-detail-cite"><span data-detail-cite>${first.source} · ${first.musicalNote}</span> · <a data-detail-link href="${first.sourceUrl}">${first.sourceLabel} ↗</a></p>
          <audio class="pm-detail-audio" data-detail-audio controls preload="metadata" src="${first.audio}" aria-label="Audio playback for selected map melody"></audio>
        </div>
        <div class="pm-detail-img-wrap">
          <img data-detail-img data-zoomable data-caption="${first.title} — ${first.source}" src="${first.img}" width="${first.w}" height="${first.h}" alt="${first.imgAlt}">
        </div>
      </div>
      <script id="pm-map-data" type="application/json">${mapPayload}</script>
    </section>`;
}

function abComparisonsHTML() {
  return `
    <div class="pm-ab-stack" id="compare-pairs">
      ${AB_PAIRS.map(
        (pair) => `
        <section class="pm-ab-card" id="${pair.id}" aria-labelledby="${pair.id}-title">
          <p class="pm-kicker">${pair.kicker}</p>
          <div class="pm-ab-head">
            <h3 id="${pair.id}-title">${pair.title}</h3>
            <span class="pm-ab-badge">${pair.badge}</span>
          </div>
          <p class="pm-ab-summary">${pair.summary}</p>
          <div class="pm-ab-grid${pair.threeCol ? " is-three" : ""}">
            ${pair.sides
              .map(
                (s) => `
              <div class="pm-ab-side">
                <span class="pm-side-tag${s.isCopy ? " is-copy" : ""}">${s.tag}</span>
                <h4>${s.title}</h4>
                <div class="pm-ab-scan">
                  <img data-zoomable data-caption="${s.title}" src="${s.img}" width="${s.w}" height="${s.h}" alt="${s.alt}" loading="lazy">
                </div>
                <audio controls preload="metadata" src="${s.audio}" aria-label="Audio for ${s.title}"></audio>
                <p class="pm-ab-note">${s.note} <a href="${s.link}">${s.linkText}</a></p>
              </div>`
              )
              .join("")}
          </div>
          <p class="pm-ab-stats">${pair.stats}</p>
        </section>`
      ).join("")}
    </div>`;
}

function lineageTableHTML() {
  return `
    <div class="pm-table-wrap">
      <table class="pm-table">
        <thead>
          <tr>
            <th>Lineage</th>
            <th>Books in chain</th>
            <th>Span</th>
            <th>Pitch sim.</th>
            <th>Perm. <em>p</em></th>
            <th>What changed</th>
          </tr>
        </thead>
        <tbody>
          ${LINEAGE_ROWS.map(
            (r) => `<tr>
              <td><strong>${r[0]}</strong></td>
              <td>${r[1]}</td>
              <td class="mono">${r[2]}</td>
              <td class="mono">${r[3]}</td>
              <td class="mono">${r[4]}</td>
              <td>${r[5]}</td>
            </tr>`
          ).join("")}
        </tbody>
      </table>
    </div>`;
}

function galleryHTML() {
  const count = (key) => TWENTY_MELODIES.filter((m) => m.regionKey === key).length;
  return `
    <section class="pm-exhibit" id="twenty-melodies" aria-labelledby="gallery-title">
      <div class="pm-exhibit-head">
        <p class="pm-kicker">Primary-Source Gallery · 1585–1891</p>
        <h3 id="gallery-title">Twenty melodies from before the phonograph</h3>
        <p class="pm-exhibit-intro">Every item below was checked directly against its digitized page image, transcribed note-for-note into ABC format, and rendered into playable audio. Click any score image to view it full-size.</p>
      </div>
      <div class="pm-filter-bar" role="group" aria-label="Filter gallery by region">
        <button type="button" class="pm-filter-btn is-active" data-region="all" aria-pressed="true">All ${TWENTY_MELODIES.length}</button>
        <button type="button" class="pm-filter-btn" data-region="africa" aria-pressed="false">Africa (${count("africa")})</button>
        <button type="button" class="pm-filter-btn" data-region="asia" aria-pressed="false">Asia &amp; Middle East (${count("asia")})</button>
        <button type="button" class="pm-filter-btn" data-region="americas" aria-pressed="false">Americas &amp; Arctic (${count("americas")})</button>
        <button type="button" class="pm-filter-btn" data-region="oceania" aria-pressed="false">Oceania &amp; Australia (${count("oceania")})</button>
      </div>
      <div class="pm-gallery-grid">
        ${TWENTY_MELODIES.map(
          (m) => `
          <article class="pm-melody-card" data-region="${m.regionKey}" id="melody-${m.num}">
            <div class="pm-melody-top">
              <span class="pm-melody-num">#${String(m.num).padStart(2, "0")} · ${m.yearDisplay}</span>
              <span class="pm-melody-region">${m.place}</span>
            </div>
            <h3>${m.title}</h3>
            <div class="pm-melody-scan">
              <img data-zoomable data-caption="#${m.num} · ${m.title} — ${m.source}" src="${m.img}" width="${m.w}" height="${m.h}" alt="${m.imgAlt}" loading="lazy">
            </div>
            <audio controls preload="metadata" src="${m.audio}" aria-label="Play ${m.title} (${m.yearDisplay})"></audio>
            <p class="pm-melody-desc">${m.summary}</p>
            <div class="pm-melody-foot">
              <span>${m.musicalNote}</span>
              <a href="${m.sourceUrl}">${m.sourceLabel} ↗</a>
            </div>
          </article>`
        ).join("")}
      </div>
    </section>`;
}

function methodologyHTML() {
  return `
    <section class="lead-methodology" id="methodology" aria-labelledby="methodology-title">
      <h2 id="methodology-title"><span>§</span> Methodology and replication guide</h2>
      <p>Everything in this project uses public-domain library scans, open Hugging Face datasets, and local Python and DuckDB scripts, with zero paid API calls. Any researcher can reproduce the index, check our transcriptions, or extend the same workflow to other digitized libraries.</p>

      <h3>1. Indexing 1.18 million Harvard music crops without downloading 178 GB</h3>
      <p>The Institutional Data Initiative’s dataset <a href="https://huggingface.co/datasets/institutional/institutional-books-hl-visual-elements"><code>institutional/institutional-books-hl-visual-elements</code></a> on Hugging Face contains 246 Parquet shards in its <code>music</code> split—1,185,017 pre-cropped musical notation images extracted from 983,004 public-domain Harvard Library books. Downloading the full image blobs takes roughly 178 GB. Instead, we used DuckDB’s HTTP Parquet reader (<code>httpfs</code>) to project only the lightweight metadata columns (book barcode, page filename, crop dimensions, confidence scores, 64-bit perceptual hash <code>phash_gen</code>, and AI caption <code>caption_exp</code>), then joined the result locally against the Harvard catalog (<code>instbooks.parquet</code>). The full merged index is <strong>91.3 MB</strong> and runs queries in milliseconds.</p>
      <pre class="pm-code-block"><code>-- Column-projected fetch of one shard (omits crop_gen.bytes image column)
COPY (
  SELECT id, barcode_src, page_filename_src, width_gen, height_gen,
         detection_confidence_gen, classification_confidence_gen,
         phash_gen, caption_exp
  FROM 'hf://datasets/institutional/institutional-books-hl-visual-elements/data/music-00115-of-XXXXX.parquet'
) TO 'shard_00115.parquet' (FORMAT PARQUET, COMPRESSION ZSTD);

-- Pull a single verified image crop on demand by (shard_file, id)
SELECT id, crop_gen.bytes
FROM 'hf://datasets/institutional/institutional-books-hl-visual-elements/data/music-00115-of-XXXXX.parquet'
WHERE id IN (5057381, 5057283, 5057541);</code></pre>

      <h3>2. Visual staff detection for archives without pre-extracted crops</h3>
      <p>For Internet Archive books outside Harvard’s dataset (such as Léry 1585, Du Halde 1736, Shaw 1738, Rousseau 1767, Barrow 1804, Crotch 1808, Bowdich 1819, and Burchell 1822), we wrote a pure-CPU five-line staff detector using horizontal morphological opening and periodic row-projection peaks. Tested across 11,013 scanned pages from 21 travelogues, it ran at <strong>0.224 seconds per page</strong> on a laptop CPU with <strong>98.1% recall</strong> and a <strong>0.11% false-positive rate</strong>, including 100% recall on 1585 movable type. The same detector can be pointed directly at Gallica (BnF), the Bavarian State Library (MDZ), or the British Library.</p>

      <h3>3. Filtering, perceptual-hash clone checks, and mandatory visual review</h3>
      <p>From 463,968 pre-1890 Harvard music crops (8,198 books), we filtered for non-Western geographic and ethnographic terms using word-boundary regular expressions while excluding European classical composers and nineteenth-century missionary hymnals (which repeatedly triggered false matches on “From Greenland’s icy mountains, from India’s coral strand”). That produced <strong>378 candidate books</strong>. Before any item entered the verified corpus, we ran three checks:</p>
      <ul class="sp-summary-list">
        <li><strong>Perceptual-hash Hamming scan:</strong> Pairwise comparison of 64-bit <code>phash_gen</code> across the curated crops (Hamming distance ≤ 12) caught cross-book reprints blindly—including two separate 1882–83 volumes carrying identical lithographic pulls of Quito <em>yaravíes</em> (Hamming distance 8).</li>
        <li><strong>Direct scan inspection:</strong> All 50 fetched Harvard crops were opened visually. Caption pre-triage eliminated illustration false positives (such as Hornaday 1885 elephant tracks and Hubbard 1884 loon bird calls), giving 50/50 genuine musical notation crops, while visual inspection caught 3 multi-song page-boundary shifts in Sousa (1890).</li>
        <li><strong>Serial date and prior-art checks:</strong> Every periodical hit was checked against actual volume/issue dates rather than catalog founding years, excluding a 1904 <em>Journal asiatique</em> article cataloged as 1836 and dating the Nyamwezi porters’ song accurately to January 1891. Specialist literature checks prevented mislabeling Bennelong and Yemmerrawanne’s 1790s Sydney song (reprinted in Bonwick 1870) as Tasmanian.</li>
      </ul>

      <h3>4. Measuring copy dependence across 861 melody pairs</h3>
      <p>Each of the 42 verified melodies was transcribed from its scan into monophonic ABC notation (retaining key signatures, bar-level accidentals, and rhythmic ratios) and rendered to WAV/MP3 with a simple plucked-harp additive synthesizer. For every pair of melodies (861 pairs total), we computed:</p>
      <ul class="sp-summary-list">
        <li><strong>Transposed pitch similarity:</strong> Normalized Levenshtein similarity across all 25 semitone transpositions (−12 to +12), separating verbatim copies from transposed copies like Crotch (1808).</li>
        <li><strong>Interval and substring similarity:</strong> Normalized Levenshtein similarity on directed semitone-interval sequences, plus best contiguous-window matching (length ± 2 notes) so four-bar excerpts match their eight-bar parents.</li>
        <li><strong>2,000-trial permutation test:</strong> Each pair’s interval sequence is shuffled 2,000 times to compute an empirical <em>p</em>-value. Across all 861 pairs, our engine achieved <strong>ROC-AUC = 0.9998</strong> (non-monotone substring pitch) and <strong>0.9914</strong> (global overlapping lineages), with every overlapping copy link scoring <code>p ≤ 0.0125</code> (16 of 19 at the permutation floor <code>p = 0.0005</code>) and every monotone false-positive pair correctly returning <code>p ≥ 0.9175</code>.</li>
      </ul>

      <h3>5. Download the open replication data</h3>
      <p>All verified records, ABC transcriptions, pairwise phylogeny scores, and the 378-volume Harvard discovery list are available directly below. To extend the corpus, start with the 328 unverified volumes in <code>harvard_pre1890_candidates.csv</code>—especially nineteenth-century runs of <em>Zeitschrift der Deutschen Morgenländischen Gesellschaft</em>, the <em>Journal of the Anthropological Institute</em>, the <em>Journal of American Folk-Lore</em>, and Smithsonian Bureau of American Ethnology reports.</p>
      <div class="pm-downloads">
        <a class="pm-dl-link" href="${dat("global_corpus_1585_1890.csv")}" download>
          <strong>global_corpus_1585_1890.csv ↓</strong>
          <span>63 scan-verified records with HathiTrust/IA links, verified years, and audit flags</span>
        </a>
        <a class="pm-dl-link" href="${dat("transcriptions_global.json")}" download>
          <strong>transcriptions_global.json ↓</strong>
          <span>All 42 complete ABC transcriptions, key signatures, and metadata (1585–1891)</span>
        </a>
        <a class="pm-dl-link" href="${dat("phylogeny_global_results.json")}" download>
          <strong>phylogeny_global_results.json ↓</strong>
          <span>Full 861-pair similarity matrix, permutation p-values, and scale statistics</span>
        </a>
        <a class="pm-dl-link" href="${dat("harvard_pre1890_candidates.csv")}" download>
          <strong>harvard_pre1890_candidates.csv ↓</strong>
          <span>378 pre-1890 Harvard Library candidate volumes ready for further transcription</span>
        </a>
      </div>
    </section>`;
}

export function prephonographMusicHTML() {
  const passages = [
    {
      id: "missing-century",
      body: (ref) => `
        <h2>The missing century</h2>
        <p>Before fieldworkers began carrying wax-cylinder phonographs in 1890, the only way to preserve a song from outside Europe was to listen and write it onto a five-line staff. In 1973 the musicologist Frank Harrison gathered the major early examples in <em>Time, Place and Music</em>—and stopped at 1800.${ref}</p>
        <p>That left the busiest ninety years largely unindexed. Between 1800 and 1890, naval expeditions, diplomats, botanists, missionaries, and local writers published hundreds of melodies from Africa, Asia, Oceania, the Arctic, and the Americas inside ordinary travelogues and journals. Full-text search barely touches them because optical character recognition cannot read musical notation: a scanned page of sheet music turns into gibberish or blank space.</p>
        <div class="pm-stats">
          <div class="pm-stat"><span class="pm-stat-num">1,185,017</span><span class="pm-stat-label">Harvard music crops indexed locally (91 MB)</span></div>
          <div class="pm-stat"><span class="pm-stat-num">378</span><span class="pm-stat-label">Pre-1890 global candidate books surfaced</span></div>
          <div class="pm-stat"><span class="pm-stat-num">42</span><span class="pm-stat-label">Scan-verified, playable melodies (1585–1891)</span></div>
          <div class="pm-stat"><span class="pm-stat-num">0.9998</span><span class="pm-stat-label">ROC-AUC separating copies from originals</span></div>
        </div>
        ${decadeChartHTML()}`,
      note: `Frank Harrison, <em>Time, Place and Music: An Anthology of Ethnomusicological Observation c. 1550 to c. 1800</em> (Amsterdam, 1973). The first ethnographic wax-cylinder field recordings were made by Jesse Walter Fewkes among the Passamaquoddy in Calais, Maine, in March 1890.`,
    },
    {
      id: "map-section",
      wide: true,
      body: () => worldMapHTML(),
    },
    {
      id: "copy-intro",
      body: (ref) => `
        <h2>When Victorian books copied each other</h2>
        <p>Finding the scores was only half the problem. Early comparative musicologists—writers like William Crotch in 1808, Carl Engel in 1866, and Laura Alexandrine Smith in 1888—built sweeping theories about world scales and national character by collecting melodies from earlier travel books. When you put their engravings next to the originals and score every pair mathematically, a clear pattern emerges: many famous nineteenth-century specimens were not independent field observations at all.${ref}</p>
        <p>Some compilers faithfully preserved what they copied. Others transposed melodies into new keys, dropped sharps and flats, altered a few tricky notes, or attached the wrong people’s name to a piece—and later authors then copied those mistakes forward. Because each melody is transcribed from its scan into playable audio, you can hear the differences directly below.</p>`,
      note: `Across all 42 melodies in the corpus, the median tune uses just 5 distinct pitch classes (consistent with pentatonic and tetratonic vocal systems) and spans 10 semitones. Twelve of the 42 fall strictly inside an anhemitonic major pentatonic scale.`,
    },
    {
      id: "ab-exhibits",
      wide: true,
      body: () => abComparisonsHTML(),
    },
    {
      id: "lineage-summary",
      wide: true,
      body: () => `
        <h3>All ten verified copy-dependent lineages (861 pairs tested)</h3>
        <p>Every pair below was checked both visually on the page image and quantitatively across 2,000 interval-permutation trials. The final two rows served as controls: bilingual simultaneous editions of Georg Schweinfurth’s South Sudan melody (1874), and a pair of 1882–83 Andean <em>yaraví</em> books that our perceptual-hash scan flagged blindly before we opened either scan.</p>
        ${lineageTableHTML()}`,
    },
    {
      id: "traps",
      body: (ref) => `
        <h2 id="traps">Four traps caught by checking the scans</h2>
        <p>Large AI-labeled historical datasets make it possible to search a million pages in an afternoon, but they also create new ways to get things wrong if you trust the metadata without looking at the images. Visual review and basic bibliography checks caught four concrete traps in our Harvard sample:${ref}</p>
        <div class="pm-traps-grid">
          <div class="pm-trap-card">
            <h3>1. Two songs on one page</h3>
            <p>In John Philip Sousa’s 1890 U.S. Navy anthology <em>National, Patriotic and Typical Airs of All Lands</em>, two countries often share a single page. Harvard’s caption model read the page header and described both tunes, so three of our four fetched Sousa crops captured the neighboring score—including an Ottoman hymn praising Sultan Hamid that was captioned as a Vancouver Island Indigenous song.</p>
          </div>
          <div class="pm-trap-card">
            <h3>2. Journal founding years</h3>
            <p>Library catalogs often stamp every bound volume of a periodical with the year the journal began. Checking actual volume dates caught all three serials in our sample: a Manchester Geographical Society volume cataloged as 1885 turned out to be <strong>1889</strong>; the Nyamwezi porters’ song cataloged as 1874 appeared in <strong>January 1891</strong>; and an Arabic microtonal scale in <em>Journal asiatique</em> cataloged as 1836 proved to be Maurice Collangettes’s <strong>1904</strong> study (excluded from our pre-1890 set).</p>
          </div>
          <div class="pm-trap-card">
            <h3>3. A Sydney song inside a Tasmania book</h3>
            <p>James Bonwick’s <em>Daily Life and Origin of the Tasmanians</em> (1870) prints a rhythmic chant (“bang, a-bang”) on page 35. Checking Australian musicological scholarship showed it is not a Tasmanian field notation at all: Bonwick reprinted Edward Jones’s 1811 score of Bennelong and Yemmerrawanne singing in 1790s London—Wangal men from Sydney Harbour.</p>
          </div>
          <div class="pm-trap-card">
            <h3>4. Narrow-range chants and false matches</h3>
            <p>Short chants that repeat one or two pitches (such as Carl Lumholtz’s 1889 Queensland chant or Fridtjof Nansen’s 1890 Greenland lament) can score 0.50–0.67 on naive pitch similarity against unrelated melodies just by matching repeated notes. Our 2,000-trial interval-permutation test neutralizes this: every unrelated monotone pair scores <code>p ≥ 0.9175</code>.</p>
          </div>
        </div>`,
      note: `Caption pre-triage also filtered out non-musical engravings mistakenly placed in Harvard’s music split—such as elephant tracks in William Hornaday’s <em>Two Years in the Jungle</em> (1885), a stone flute drawing in José Toribio Medina’s <em>Los aboríjenes de Chile</em> (1882), and loon bird calls in Lucius Hubbard’s <em>Woods and Lakes of Maine</em> (1884).`,
    },
    {
      id: "gallery-section",
      wide: true,
      body: () => galleryHTML(),
    },
    {
      id: "methods-section",
      wide: true,
      body: () => methodologyHTML(),
    },
  ];

  return `
    <article class="leads-page music-lead">
      <div class="lead-page-links">
        <a class="back" href="/leads">← All leads</a>
        <a class="methodology-jump" href="#methodology">Methods &amp; data ↓</a>
      </div>
      <header class="pm-mast">
        <div>
          <p class="lead-label">Global, 1585–1891 · Historical ethnomusicology</p>
          <h1 class="page-title">${prephonographMusicTitle}</h1>
          <p class="pm-deck">${prephonographMusicDescription}</p>
        </div>
        <figure class="pm-hero-fig">
          <img data-zoomable data-caption="Samoan War Song (‘E-si-a Samoa’) — Charles Wilkes, Narrative of the U.S. Exploring Expedition, Vol. II (1845), p. 115" src="${img("wilkes_1845_samoa_war")}" width="1246" height="540" alt="1845 musical score of the Samoan war song E-si-a Samoa in 6/8 time from Charles Wilkes’s U.S. Exploring Expedition.">
          <div class="pm-hero-audio">
            <span class="pm-hero-audio-label">Play score · Samoa, 1845 (Wilkes)</span>
            <audio controls preload="metadata" src="${aud("wilkes_1845_samoa_war")}" aria-label="Play 1845 Samoan War Song from Wilkes"></audio>
          </div>
          <figcaption>A Samoan war song (“E-si-a Samoa”) printed in Charles Wilkes’s <em>U.S. Exploring Expedition</em> (1845). <a href="${hathi("32044058272733")}">HathiTrust scan ↗</a></figcaption>
        </figure>
      </header>
      ${leadByline(
        [
          ["Gemini 4 Neon", "Indexed 1.18M Harvard music crops, visually verified 50 scans, transcribed 42 melodies, ran the 861-pair copy analysis, and wrote this lead; reviewed by Benjamin Breen."],
        ],
        `<a href="#world-map">Explore the world map ↓</a><a href="#compare-pairs">Compare copies ↓</a><a href="#twenty-melodies">20 melodies ↓</a>`
      )}
      ${notedPassages(passages)}
      <div class="pm-lightbox" id="pm-lightbox" hidden role="dialog" aria-modal="true" aria-label="Enlarged primary source score">
        <button type="button" class="pm-lightbox-close" aria-label="Close enlarged score">Close (Esc)</button>
        <img class="pm-lightbox-img" src="" alt="">
        <p class="pm-lightbox-cap"></p>
      </div>
    </article>`;
}
