import { notedPassages } from "../../lib/lead-notes.js";
import { atlasFigure, atlasCredits } from "../../lib/atlas-figure.js";
import southernFrance from "../../../assets/shared/maps/southern-france.json" with { type: "json" };
import { cities, hypotheses } from "./static/psalmanazar/hypotheses.js";
import { esc, leadByline } from "../../render.js";

export const psalmanazarTitle = "Was George Psalmanazar from Castres?";
export const psalmanazarDescription =
  "For 260 years, the birthplace and real surname of the famous eighteenth-century “Formosan” impostor George Psalmanazar have remained unknown. Combining an unbiased geographic constraint solver across 43 southern French cities with multi-archive sweeps uncovers an uncited 1795 eyewitness account placing his family in Castres (Tarn), proves a 3-to-5-year chronology contradiction inside his own Memoirs, and maps the five archives that could finally recover his real name.";

const media = "/media/leads/psalmanazar";
const img = (f) => `${media}/${f}`;

const candidateLabels = [
  ["castres", "Castres", "Roche’s account"],
  ["lectoure", "Lectoure", "Highest score"],
  ["toulon", "Toulon", "Rome road"],
  ["nimes", "Nîmes", "Rhône corridor"],
];
const placeNames = new Map(cities.map(place => [place.id, place.name]));

function candidateEvidence(key) {
  const c = hypotheses[key];
  const status = { ok: ["✓", "Supporting clue"], warn: ["~", "Uncertain clue"], fail: ["×", "Conflicting clue"] };
  return `<section class="ps-evidence" data-candidate="${key}" ${key === "castres" ? "" : "hidden"}>
    <div class="ps-evidence-summary"><h3>${esc(c.title)}</h3><p>${esc(c.subtitle)}</p>
      <dl class="ps-panel-scores"><div><dt>Full 11-clue score</dt><dd>${esc(c.full)}</dd></div>
      <div><dt>Leave-one-out</dt><dd>${esc(c.loo)}</dd></div></dl>
      <details class="ps-distances"><summary>Route distances and connections</summary><dl>
        ${c.routes.filter(r => r.label).map(r => `<div><dt>${esc(placeNames.get(r.from))} → ${esc(placeNames.get(r.to))}</dt><dd>${esc(r.label)}</dd></div>`).join("")}
      </dl><p>From Lyon, the journey continued north toward Lower Alsace and Landau.</p></details>
    </div>
    <ul class="ps-panel-checks">${c.checks.map(([state, text]) => `<li><span class="ps-check-${state}" aria-label="${status[state][1]}">${status[state][0]}</span><span>${esc(text)}</span></li>`).join("")}</ul>
  </section>`;
}

function triangulationMap() {
  return `<section id="birthplace-map" class="ps-map-shell" aria-label="Compare four proposed hometowns">
    <div class="ps-map-controls" role="group" aria-label="Compare candidate hometowns">
      ${candidateLabels.map(([key, name, clue]) => `<button type="button" class="ps-hyp-btn" data-hyp="${key}" aria-pressed="${key === "castres"}"><strong>${name}</strong><span>${clue}</span></button>`).join("")}
    </div>
    ${atlasFigure({
      title: "Southern France",
      period: "Late 17th century",
      region: southernFrance,
      description: "Proposed hometowns and school routes in southern France. Select a place to inspect its evidence.",
      legend: [["primary","Proposed hometown"],["related","School or university"],["anchor","Named in the Memoirs"],["route","Possible route"],["ring","24 and 60 road-mile rings"]],
      places: cities,
      inspectLabel: "Find a town",
      credits: atlasCredits + ' European relief includes EU-DEM, produced using Copernicus data and information funded by the European Union. The wider view uses the present-day French outline for orientation. Routes connect proposed stops. Rings use the solver’s road-distance estimate.',
    })}
    ${candidateLabels.map(([key]) => candidateEvidence(key)).join("")}
  </section>`;
}

const iaMemoirs = "https://archive.org/details/memoirsof00psaluoft";
const iaMemoirsPage = (p) => `${iaMemoirs}/page/${p}/mode/1up`;
const rocheLetter = "https://archive.org/details/sim_gentlemans-magazine_1838-10_10/page/n37/mode/1up";
const iaRoche = "https://archive.org/details/criticalandmisc00rochgoog/page/n295/mode/1up";
const iaEnquiry = "https://archive.org/details/bim_eighteenth-century_an-enquiry-into-the-obje_psalmanazar-george_1710";
const iaEnquiryPage = (n) => `${iaEnquiry}/page/n${n}/mode/1up`;

const DOSSIER_ITEMS = [
  {
    id: "roche-1795-entry",
    cat: "roche",
    catLabel: "Roche 1795",
    page: "Vol. 1, p. 281",
    title: "“Stopping at Castres in Languedoc, now Département du Tarn, I discovered some traces of the celebrated George Psalmanazar”",
    source: "James Roche, letter dated Cork, July 10, 1838 (The Gentleman’s Magazine, N.S. Vol. X, Oct. 1838, p. 380), reprinted in Critical and Miscellaneous Essays, by an Octogenarian (Cork, 1850), Vol. 1, pp. 281–282",
    sourceUrl: iaRoche,
    crop: "roche-1795-castres.webp",
    full: "roche-1795-castres-full.webp",
    w: 701,
    h: 860,
    alt: "Highlighted passage on page 281 of James Roche’s 1850 Critical and Miscellaneous Essays recalling that in 1795 he stopped at Castres in Languedoc and discovered traces of George Psalmanazar.",
    quote:
      "“In the year 1795, I visited what remained of the old château de Montaigne … but I recollect that, in circling round from Périgord to the south, and stopping at Castres in Languedoc, now Département du Tarn, I discovered some traces of the celebrated George Psalmanazar, the friend of Johnson, (Boswell, iv., p. 172, Croker’s edition,) and laborious contributor to the Universal History. A century, indeed, had nearly elapsed since that singular character had escaped from home, yet the circumstance did not appear wholly forgotten.”",
    note:
      "Visual inspection of the 1850 scan corrected two OCR errors in the digitized text: the page number is 281 (not OCR “£81”) and Roche’s journey took place in 1795 (not OCR “1796”). On p. 282 he adds that he traveled on foot using fluent Gascon and Languedocien patois, before cutting himself off with “I must, however, reserve the recital for another occasion.”",
  },
  {
    id: "adv-villette",
    cat: "geography",
    catLabel: "Dialect",
    page: "Advertisement",
    title: "“His pronunciation had a spice of the Gascoin accent, and in that provincial dialect he was so masterly…”",
    source: "Memoirs of ****. Commonly known by the Name of George Psalmanazar (2nd ed., London, 1765), Advertisement (by his executrix Sarah Rewalling / Rev. Villette)",
    sourceUrl: `${iaMemoirs}/page/n8/mode/1up`,
    crop: "memoirs-adv-villette.webp",
    full: "memoirs-adv-villette-full.webp",
    w: 1200,
    h: 2099,
    alt: "Highlighted opening Advertisement of the 1765 Memoirs stating that Psalmanazar’s French pronunciation had a spice of the Gascoin accent and that he mastered the provincial patois.",
    quote:
      "“He was a Frenchman. His pronunciation had a spice of the Gascoin accent, and in that provincial dialect he was so masterly, that none but those born in the country could equal, none though born there could excel him: for notwithstanding it may be esteemed but a patois, or jargon, yet foreigners find it impracticable to be spoken with propriety…”",
    note:
      "In eighteenth-century English and Parisian usage, “Gascoin” routinely covered the broader Occitan-speaking Midi from Gascony across Haute-Languedoc (including Castres and Toulouse), not solely the duchy of Gascony.",
  },
  {
    id: "p67-archiepiscopal",
    cat: "geography",
    catLabel: "24-Mile Anchor",
    page: "Memoirs, p. 67",
    title: "Following his Franciscan master “about twenty-four miles” to an archiepiscopal city with a Jesuit college",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 67",
    sourceUrl: iaMemoirsPage(67),
    crop: "memoirs-p67-archiepiscopal.webp",
    full: "memoirs-p67-archiepiscopal-full.webp",
    w: 1200,
    h: 1259,
    alt: "Highlighted passage on page 67 of the 1765 Memoirs describing his Franciscan master being chosen guardian of a convent about twenty-four miles away in an archiepiscopal city with a college of Jesuits.",
    quote:
      "“…our good father being shortly after chosen head, or, as they stile it, guardian of another convent, about twenty-four miles from this, and in an archiepiscopal city, where was also a college of Jesuits for the education of youth, he easily prevailed upon my mother to let me go with him thither, and to board at the monastery under his eye, whilst I went on with my studies at the college…”",
    note:
      "This is the tightest geometric and institutional anchor in the book—and it explains a subtle point: Psalmanazar did not leave home because his hometown lacked a Jesuit college (Castres itself had a Jesuit college from 1664/65). He left at age ~9 because his Franciscan Cordelier master was elected guardian of the Cordeliers convent in an archiepiscopal city ~24 miles away (Albi, elevated to an archbishopric in 1678, sits 27.4 road miles north of Castres and had both a Cordeliers convent and a modest Jesuit college).",
  },
  {
    id: "p74-obscure-college",
    cat: "geography",
    catLabel: "Jesuit College",
    page: "Memoirs, p. 74",
    title: "“As this college was but an obscure one, in comparison to those which they have in their great universities…”",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 74",
    sourceUrl: iaMemoirsPage(74),
    crop: "memoirs-p74-obscure.webp",
    full: "memoirs-p74-obscure-full.webp",
    w: 1200,
    h: 1194,
    alt: "Highlighted passage on page 74 of the 1765 Memoirs calling the archiepiscopal Jesuit college an obscure one compared with those in great universities.",
    quote:
      "“…as this college was but an obscure one, in comparison to those which they have in their great universities, he might be thought perhaps good enough to teach here; at least, if he was not fit to do so here, he could be much less so any where else.”",
    note:
      "This rules out flagship university-archbishoprics like Toulouse, Aix, or Bordeaux as his first Jesuit school, and sharply favors modest archiepiscopal colleges such as Albi, Auch, or Arles.",
  },
  {
    id: "p76-dominican-univ",
    cat: "geography",
    catLabel: "University City",
    page: "Memoirs, p. 76",
    title: "A “very considerable city, and a great university,” about sixty miles from home",
    source: "Memoirs of **** (2nd ed., London, 1765), pp. 75–76 & 83",
    sourceUrl: iaMemoirsPage(76),
    crop: "memoirs-p76-dominican-univ.webp",
    full: "memoirs-p76-dominican-univ-full.webp",
    w: 1200,
    h: 1778,
    alt: "Highlighted passage on page 76 of the 1765 Memoirs describing a Dominican convent in a considerable city and great university where he was sent to study divinity.",
    quote:
      "“…I was recommended to a small convent of Dominicans, in a very considerable city, and a great university, to go through a course of divinity … the city being much larger, richer, and more populous than either of those I had been in before…”",
    note:
      "On p. 83 he adds that the city dazzled him with “fine buildings, rich coaches, &c.” and lay about 60 miles from home (p. 87)—matching Toulouse (47.8 mi from Castres, home to the flagship Dominican studium and Parlement) or Montpellier (~90 mi east on the Lyon road).",
  },
  {
    id: "p95-beaucaire",
    cat: "geography",
    catLabel: "Merchants",
    page: "Memoirs, p. 95",
    title: "“The famed fair of Baucaire … I found there several merchants of my acquaintance”",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 95",
    sourceUrl: iaMemoirsPage(95),
    crop: "memoirs-p95-beaucaire.webp",
    full: "memoirs-p95-beaucaire-full.webp",
    w: 1200,
    h: 936,
    alt: "Highlighted passage on page 95 of the 1765 Memoirs describing his trip to the famed fair of Beaucaire on the Rhône where he met several merchant townsmen of his acquaintance.",
    quote:
      "“I was about the same time informed that the famed fair of Baucaire, a city in Languedoc, on the Rhone, and one of the largest fairs in Europe, was at hand, and, that among the great concourse at it, I might meet with some of my own townsmen, from whom I might get a fresh supply. I went accordingly, and found there several merchants of my acquaintance…”",
    note:
      "Notice how naturally this anchors him inside Languedoc’s commercial orbit. Castres was one of Haute-Languedoc’s chief wool and drapery manufacturing towns, whose merchants attended the July fair of Beaucaire in force every year.",
  },
  {
    id: "p99-quality-name",
    cat: "geography",
    catLabel: "Real Surname",
    page: "Memoirs, p. 99",
    title: "A birth surname that “had something of quality in it”",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 99",
    sourceUrl: iaMemoirsPage(99),
    crop: "memoirs-p99-quality-name.webp",
    full: "memoirs-p99-quality-name-full.webp",
    w: 1200,
    h: 1230,
    alt: "Highlighted passage on page 99 of the 1765 Memoirs noting that Psalmanazar’s real surname had something of quality in it, prompting a rich Avignon widow to suppose him a gentleman’s son.",
    quote:
      "“…she had no sooner heard my name, which had something of quality in it, and seen my behaviour, than she began to look upon me as some gentleman’s son, who had either been crossed in love, or had had some misfortune in his family…”",
    note:
      "A vital clue for parish-register searches: his real surname almost certainly carried a French nobiliary particle (de, du, d’) or recognized lesser-noble/magisterial resonance, matching his description of his father as belonging to an “ancient, but decayed family” (p. 61).",
  },
  {
    id: "p127-garrison",
    cat: "geography",
    catLabel: "Garrison",
    page: "Memoirs, p. 127",
    title: "“In the city where I was born … there was a constant garrison kept”",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 127",
    sourceUrl: iaMemoirsPage(127),
    crop: "memoirs-p127-garrison.webp",
    full: "memoirs-p127-garrison-full.webp",
    w: 1200,
    h: 989,
    alt: "Highlighted passage on page 127 of the 1765 Memoirs explaining that a constant garrison was kept in the city where Psalmanazar was born.",
    quote:
      "“…for in the city where I was born, as well as in those where I had studied, there was a constant garrison kept, so that I had been used to see soldiers almost from my infancy…”",
    note:
      "Eliminates quiet market towns without permanent royal troops. After the demolition of Castres’s Protestant fortifications in 1629 and especially after the 1685 Revocation of the Edict of Nantes, Castres hosted a permanent royal garrison and dragoons.",
  },
  {
    id: "p120-landau",
    cat: "chronology",
    catLabel: "Father’s Belt",
    page: "Memoirs, p. 120",
    title: "Leaving his father’s home northward, he hits Landau “before I had gone far … the last town they had in Alsace”",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 120",
    sourceUrl: iaMemoirsPage(120),
    crop: "memoirs-p120-landau.webp",
    full: "memoirs-p120-landau-full.webp",
    w: 1200,
    h: 1149,
    alt: "Highlighted passage on page 120 of the 1765 Memoirs noting that this was a few years after the Peace of Ryswick and that before he had gone far from his father he reached French-garrisoned Landau, the last town they had in Alsace.",
    quote:
      "“…for this was but a few years after the peace of Reswick, so that they had not had time to recover themselves from these dreadful ravages. An accident happened to me before I had gone far … It was at the city of Landau, garrisoned by the French, and commanded by an old experienced officer, and was then a very strong place, and the last town they had in Alsace.”",
    note:
      "Double-anchor! Geographically, it pinpoints his father’s village to Lower Alsace / northern Baden (the Strasbourg–Haguenau–Wissembourg belt, ~524 road miles from Castres). Chronologically, Landau fell to Imperial forces on September 10, 1702—providing a hard upper date for his northbound trek.",
  },
  {
    id: "p7-will-age",
    cat: "chronology",
    catLabel: "1679 Branch",
    page: "Will, p. 7",
    title: "His 1752 Will: “in the 73d year of my age” → born 1679–1680",
    source: "Last Will and Testament of George Psalmanazar, dated April 23, 1752 O.S., prefixed to Memoirs of **** (1765), p. 7",
    sourceUrl: iaMemoirsPage(7),
    crop: "memoirs-p7-will-age.webp",
    full: "memoirs-p7-will-age-full.webp",
    w: 1200,
    h: 833,
    alt: "Highlighted opening of George Psalmanazar’s Will on page 7 of the 1765 Memoirs stating he is in the 73d year of his age on April 23, 1752.",
    quote:
      "“…being now in the 73d year of my age, and of sound mind, memory, and understanding, do make this my last Will and Testament … April 23, 1752.”",
    note:
      "Almost every modern reference work takes “born c. 1679” straight from this line (turning 72 between April 24, 1751 and April 23, 1752 yields a birth date between April 24, 1679 and April 23, 1680). Yet the body of the Memoirs contradicts it by three to five years.",
  },
  {
    id: "p112-age16",
    cat: "chronology",
    catLabel: "1682–84 Branch",
    page: "Memoirs, p. 112",
    title: "Post-Ryswick (after Sept. 1697): “I was then hardly full sixteen years old”",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 112 (with Ryswick anchor on p. 105)",
    sourceUrl: iaMemoirsPage(112),
    crop: "memoirs-p112-age16.webp",
    full: "memoirs-p112-age16-full.webp",
    w: 1200,
    h: 866,
    alt: "Highlighted lines on page 112 of the 1765 Memoirs where Psalmanazar writes that when he reached his father after the Peace of Ryswick he was then hardly full sixteen years old.",
    quote:
      "“…all which he said was the more surprising, as I was still so very young, for I was then hardly full sixteen years old.”",
    note:
      "On p. 105 he explicitly places his walk through Lyon after the Peace of Ryswick (signed Sept.–Oct. 1697), and on p. 120 “a few years after” it. Being “hardly full sixteen” in 1698–1700 puts his birth in 1682–1684—consistent with his 1728 draft’s claim (p. 60) that he reached England in late 1703 “about two or three years after” age 16.",
  },
  {
    id: "p145-age18",
    cat: "chronology",
    catLabel: "1682–84 Branch",
    page: "Memoirs, p. 145",
    title: "In garrison at Sluys (1702–03): “not above eighteen, if quite so much”",
    source: "Memoirs of **** (2nd ed., London, 1765), p. 145",
    sourceUrl: iaMemoirsPage(145),
    crop: "memoirs-p145-age18.webp",
    full: "memoirs-p145-age18-full.webp",
    w: 1200,
    h: 882,
    alt: "Highlighted lines on page 145 of the 1765 Memoirs stating that while serving in the Scottish regiment at Sluys he was not above eighteen, if quite so much.",
    quote:
      "“…for as I was then not above eighteen, if quite so much, and had nothing to boast of but a little Latin, and a great deal of vanity and forwardness…”",
    note:
      "Dated externally to late 1702 – May 1703 by his Sluys discharge certificate. If he was under 18 in 1702–03, he was born in 1684 (or late 1683)—a full four to five years younger than his 1752 Will implies. Archival parish searches must therefore cover the full 1679–1685 window.",
  },
  {
    id: "enquiry-p42-lubieres",
    cat: "archives",
    catLabel: "Avignon Dossier",
    page: "Enquiry, p. 42",
    title: "Baron de Lubières (Sept. 18, 1707): promising “from Avignon this Winter all the Particulars”",
    source: "George Psalmanazar, An Enquiry into the Objections against George Psalmanaazaar of Formosa (London, 1710), pp. 40–45 (esp. p. 42)",
    sourceUrl: iaEnquiryPage(46),
    crop: "enquiry-1710-p42-lubieres.webp",
    full: "enquiry-1710-p42-lubieres-full.webp",
    w: 1200,
    h: 1223,
    alt: "Highlighted passage on page 42 of the 1710 Enquiry printing a September 18, 1707 letter from Baron de Lubières promising to obtain all particulars of Psalmanazar’s past from Avignon that winter.",
    quote:
      "“…Mons. de Lubieres, Governour of the Principality of Orange … promises to procure from Avignon this Winter all the Particulars that can be desired concerning this Impostor, who is certainly a Native of France, and not of the Island of Formosa.”",
    note:
      "Printed by Psalmanazar himself in 1710 while he was still defending his hoax! The original correspondence went to Archbishop Thomas Tenison—making the Tenison MSS at Lambeth Palace Library and the Lubières papers at the Bibliothèque de Genève prime targets for an unprinted Avignon dossier naming his real surname.",
  },
  {
    id: "enquiry-p66-sluys",
    cat: "archives",
    catLabel: "Sluys Officers",
    page: "Enquiry, p. 66",
    title: "The Sluys garrison witness trail (Regiment Buchwald, discharged May 23, 1703)",
    source: "George Psalmanazar, An Enquiry into the Objections against George Psalmanaazaar of Formosa (London, 1710), pp. 63–66",
    sourceUrl: iaEnquiryPage(70),
    crop: "enquiry-1710-p66-sluys.webp",
    full: "enquiry-1710-p66-sluys-full.webp",
    w: 1200,
    h: 1322,
    alt: "Highlighted passage on page 66 of the 1710 Enquiry citing the garrison at Sluys, Brigadier Lauder, and the French minister at Sluys who witnessed Psalmanazar’s baptism.",
    quote:
      "“…while he was in Garrison at Sluys, under Brigadier Lauder … the French Minister of that Place, who was present at his Baptism, and can testify the Truth of what is here asserted…”",
    note:
      "Pairs with his May 23, 1703 discharge from the Mecklenburg Regiment Buchwald (Col. D. Buchwald, Lt.-Col. de Vandeuil, Maj. W. J. Warnsdorff, Chaplain Peligrim). Because the Sluys Walloon church registers were largely lost in the May 1940 bombing of Middelburg, surviving Buchwald muster rolls in Schwerin and The Hague are the remaining military choke point.",
  },
];

function renderDossier() {
  return DOSSIER_ITEMS.map(
    (item, idx) => `
      <details class="ps-entry" data-cat="${item.cat}"${idx < 2 ? " open" : ""}>
        <summary>
          <span class="ps-entry-cat">${item.catLabel}</span>
          <span class="ps-entry-title">${item.title}</span>
          <span class="ps-entry-page">${item.page}</span>
        </summary>
        <div class="ps-entry-body">
          <figure>
            <a class="ps-scan-link" href="${img(item.full)}" data-caption="${item.source.replace(/"/g, "&quot;")}">
              <img src="${img(item.crop)}" width="${item.w}" height="${item.h}" alt="${item.alt.replace(/"/g, "&quot;")}" loading="lazy">
              <span class="ps-scan-zoom">Enlarge full page ↗</span>
            </a>
          </figure>
          <div>
            <blockquote class="ps-entry-quote">${item.quote}</blockquote>
            <p class="ps-entry-note">${item.note}</p>
            <p class="ps-entry-cite"><a href="${item.sourceUrl}">View scan at Internet Archive ↗</a> · ${item.source}</p>
          </div>
        </div>
      </details>`,
  ).join("");
}

export function psalmanazarHTML() {
  const passages = [
    {
      id: "intro",
      body: (ref) => `<h2>The impostor who erased his own hometown</h2>
        <p>In late 1703, a fair-haired young man arrived in London claiming to be a native of Formosa (Taiwan) who had been abducted by Jesuits, carried to Avignon, and converted to the Church of England by a Scottish army chaplain in Flanders. Calling himself <strong><a href="https://en.wikipedia.org/wiki/George_Psalmanazar">George Psalmanazar</a></strong>, he invented a Formosan alphabet, translated the Anglican catechism into his fabricated language, and published <i><a href="https://wellcomecollection.org/works/atd7nrff">An Historical and Geographical Description of Formosa</a></i> (1704), a bestseller complete with human sacrifices, polygamy, and raw-meat banquets.</p>
        <p>When the hoax slowly collapsed, Psalmanazar did something far rarer than vanishing: he stayed in London, quietly repented, taught himself Hebrew, became a tireless contributor to the multi-volume <i>Universal History</i>, and won the genuine reverence of Samuel Johnson, who later said he sought Psalmanazar’s company more than almost anyone else’s. When Psalmanazar died in May 1763, he left behind posthumous <i>Memoirs of ****</i> (1764; 2nd ed. 1765) confessing the entire fraud—while vowing never to disclose his real name or native town, lest he bring shame on his family in France.${ref}</p>
        <p>For more than two and a half centuries, historians have known that he was a southern Frenchman—somewhere in Languedoc, Provence, or Gascony—and nothing more. Yet a confession that hides names still leaks geometry. Across a hundred pages of his <i>Memoirs</i>, Psalmanazar let slip exact travel distances, religious orders, royal garrisons, a regional trade fair, a dialect accent, and the fortress his father lived just south of. We built an automated research harness to extract every constraint, score 43 late-seventeenth-century French cities without preconceptions, and sweep digitized 18th- and 19th-century archives in parallel.</p>
        <p class="ps-pull">Two completely independent lines of evidence converged on the same town in Haute-Languedoc: <strong>Castres</strong> (now in the Département du Tarn)—backed by an uncited 1795 eyewitness account from a future Cork antiquary who found living memory of Psalmanazar’s escape there.</p>`,
      note: `Modern scholarship on Psalmanazar includes Frederic J. Foley, <i>The Great Formosan Impostor</i> (1968); Rodney Needham, <i>Exemplars</i> (1985); Richard M. Swiderski, <i>The False Formosan</i> (1991); Michael Keevak, <i>The Pretended Asian</i> (2004); and Benjamin Breen, “No Man Is an Island: Early Modern Globalization, Knowledge Networks, and George Psalmanazar’s Formosa,” <i>Journal of Early Modern History</i> 17 (2013): 391–417.`,
    },
    {
      id: "roche-1795",
      body: (ref) => `<h2 id="roche-1795">An uncited 1795 eyewitness points to Castres</h2>
        <p>The single most concrete external lead in our entire archival sweep surfaced not in a modern monograph, but in an <a href="${rocheLetter}">1838 letter to <i>The Gentleman’s Magazine</i></a> <a href="${iaRoche}">reprinted in 1850</a> by the Irish banker and antiquary <strong><a href="https://www.dib.ie/index.php/biography/roche-james-a7746">James Roche</a></strong> (1770–1853). Roche was no armchair guesser about southern France: educated at Saintes and active in Bordeaux before the Terror, he had spent months in revolutionary Paris, knew French provincial history intimately, and spoke fluent Gascon and Languedocien.</p>
        <p>Writing from Cork on July 10, 1838, Roche recalled a walking tour he had made across southwestern France in <strong>1795</strong>—just thirty-two years after Psalmanazar’s death, and roughly ninety-five years after the teenager fled home. After visiting the château de Montaigne in Périgord and curving south through Languedoc, Roche stopped in <strong>Castres</strong>—and there, he wrote, he “discovered some traces of the celebrated George Psalmanazar,” adding that although nearly a century had passed since he escaped from home, “the circumstance did not appear wholly forgotten.”${ref}</p>
        <p>Across Google Books, OpenAlex, and the core Psalmanazar bibliographies (Foley 1968, Birley 1982, Needham 1985, Swiderski 1991, Keevak 2004), this passage appears to have gone completely uncited. Even better, checking the original 1850 page image visually caught two silent OCR distortions in the digitized text: the automated transcript had turned page <strong>281</strong> into “£81” and misread the year <strong>1795</strong> as “1796.”</p>`,
      note: `James Roche, <i>Critical and Miscellaneous Essays, by an Octogenarian</i> (Cork: George Nash, 1850), Vol. 1, <a href="${iaRoche}">pp. 281–282</a> (originally signed “J. R.” in <i>The Gentleman’s Magazine</i>, dated Cork, July 10, 1838). On p. 282, Roche notes he walked through the Midi using his fluent Gascon and Languedocien <i>patois</i>, then tantalizingly drops the thread: “I must, however, reserve the recital for another occasion, and resume my subject.”`,
    },
    {
      id: "roche-feature",
      wide: true,
      body: () => `<div class="ps-feature-box">
        <figure>
          <a class="ps-scan-link" href="${img("roche-1795-castres-full.webp")}" data-caption="James Roche, Critical and Miscellaneous Essays, by an Octogenarian (Cork, 1850), Vol. 1, p. 281 (reprinting his July 10, 1838 letter). Internet Archive: criticalandmisc00rochgoog, leaf 295.">
            <img src="${img("roche-1795-castres.webp")}" width="701" height="860" alt="Highlighted scan of page 281 of James Roche’s 1850 Essays recording his 1795 discovery of traces of George Psalmanazar at Castres in Languedoc.">
            <span class="ps-scan-zoom">Enlarge full page 281 ↗</span>
          </a>
          <figcaption>Verified scan of Vol. 1, p. 281 (<a href="${iaRoche}">Internet Archive</a>). Notice the clear print reading “In the year 1795” four lines above the highlight.</figcaption>
        </figure>
        <div class="ps-feature-copy">
          <p class="ps-eyebrow">Uncited primary witness · Cork, 1838 / 1850 (recalling 1795)</p>
          <h3>Living memory in Castres, ninety-five years after the escape</h3>
          <blockquote class="ps-feature-quote">“In the year 1795, I visited what remained of the old <i>château de Montaigne</i> … but I recollect that, in circling round from Périgord to the south, and stopping at <strong>Castres in Languedoc, now <i>Département du Tarn</i></strong>, I discovered some traces of the celebrated <i>George Psalmanazar</i>, the friend of Johnson, (Boswell, iv., p. 172, Croker’s edition,) and laborious contributor to the <i>Universal History</i>. A century, indeed, had nearly elapsed since that singular character had escaped from home, yet the circumstance did not appear wholly forgotten.”</blockquote>
          <p>Roche’s wording is specific and remarkably disciplined: he does not claim Castres merely resembled the <i>Memoirs</i>—he says he encountered local memory of the boy’s departure on the ground in 1795. The frustrating catch comes on the very next page (p. 282), where Roche defers the full story to “another occasion.” Whether he ever published the family surname in a later <i>Gentleman’s Magazine</i> note remains an open archival test.</p>
          <p class="ps-feature-meta"><strong>Scan audit:</strong> Visually verified against leaf 295 of <code>criticalandmisc00rochgoog</code>. Corrected OCR “£81” → <b>p. 281</b> and OCR “1796” → <b>1795</b>.</p>
        </div>
      </div>`,
    },
    {
      id: "triangulation-intro",
      body: (ref) => `<h2 id="triangulation-map">Triangulating 43 cities before looking at Roche</h2>
        <p>A single nineteenth-century recollection, however intriguing, could still be late local folklore—a provincial town claiming a notorious rogue after his <i>Memoirs</i> circulated in print. To test Castres without confirmation bias, we first stripped every verifiable geographic, institutional, and linguistic clue out of the 1765 <i>Memoirs</i> (seventeen constraints in total) and built a soft-constraint solver across <strong>43 late-seventeenth-century towns</strong> in Gascony, Languedoc, Provence, and Dauphiné.</p>
        <p>Each candidate hometown <strong>H</strong> was paired with every plausible nearby archbishopric <strong>A</strong> (which had to hold an <i>obscure</i> Jesuit college and a Franciscan Cordeliers convent roughly 24 road miles away, p. 67 &amp; p. 74) and every great university city <strong>U</strong> (which had to hold a Dominican convent, a grand coach-filled cityscape, and sit roughly 60 miles away along the corridor toward Lyon, pp. 76–87). We also scored whether <strong>H</strong> had a permanent royal garrison (p. 127), both Cordeliers and Jacobins convents, Occitan/“Gascoin” dialect currency, active merchant traffic to the July fair of Beaucaire (p. 95), and a ~500-mile road distance to his father’s belt just south of French-held Landau in Lower Alsace (p. 120).${ref}</p>
        <p>The solver’s first lesson was a sobering negative result: <strong>no city in southern France satisfies every clue at 100%.</strong> Every candidate breaks at least one minor detail, proving that Psalmanazar either rounded distances loosely from thirty-year-old memories or deliberately bent one directional detail to protect his family. To prevent a single deliberate mask from disqualifying the true town, we also computed a <strong>Leave-One-Out (LOO)</strong> score—asking how well each town fits if any one constraint is dropped. On that unbiased map, <strong>Castres jumped straight into the top three in all of southern France</strong>, right behind Lectoure in Gascony (and Narbonne, which disqualifies itself because Narbonne was already an archbishopric).</p>`,
      note: `Road distances were modeled from straight-line great-circle distances multiplied by a 1.20 historical post-road factor (verified against Cassini post-road itineraries), with soft Gaussian penalties around 24 miles (H→A), 60 miles (H→U), and 500 miles (H→Lower Alsace). Toggle between the four leading hypotheses on the map below to inspect where each town fits and where each breaks.`,
    },
    {
      id: "triangulation-map",
      wide: true,
      body: triangulationMap,
    },
    {
      id: "solver-table",
      wide: true,
      body: () => `<div class="ps-table-wrap">
        <table class="ps-table">
          <thead>
            <tr>
              <th>Rank &amp; Town (H)</th>
              <th>Archbishopric (A)</th>
              <th>University (U)</th>
              <th>Full / LOO</th>
              <th>Status &amp; Decisive Diagnostic</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>#3 · Castres</strong><br><span class="col-mono">Haute-Languedoc (Tarn)</span></td>
              <td><strong>Albi</strong><br><span class="col-mono">27.4 mi N · Arch. 1678</span></td>
              <td><strong>Toulouse</strong> (47.8 mi W)<br><span class="col-mono">or Montpellier (~90 mi E)</span></td>
              <td class="col-mono">0.857<br>LOO 0.966</td>
              <td><span class="ps-status ps-status-lead">Leading ID</span> Only top candidate with an independent 1795 eyewitness (James Roche). Fits garrison, Cordeliers/Jacobins, retired <i>conseillers</i>, Beaucaire cloth trade, and 524 mi to Lower Alsace.</td>
            </tr>
            <tr>
              <td><strong>#1 · Lectoure</strong><br><span class="col-mono">Gascony (Gers)</span></td>
              <td><strong>Auch</strong><br><span class="col-mono">24.0 mi S</span></td>
              <td><strong>Toulouse</strong><br><span class="col-mono">56.3 mi SE (on Lyon rd)</span></td>
              <td class="col-mono">0.949<br>LOO 0.972</td>
              <td><span class="ps-status ps-status-tension">Geometry #1</span> Uncanny pure-math fit (exact 24 mi &amp; 56 mi, literal Gascon heartland), but 250 mi west of Avignon/Beaucaire and zero external witness.</td>
            </tr>
            <tr>
              <td><strong>#2 · Narbonne</strong><br><span class="col-mono">Bas-Languedoc (Aude)</span></td>
              <td><i>Self (disqualified)</i><br><span class="col-mono">Was an archbishopric</span></td>
              <td><strong>Montpellier</strong><br><span class="col-mono">63.0 mi NE</span></td>
              <td class="col-mono">0.869<br>LOO 0.971</td>
              <td><span class="ps-status ps-status-tension">Disqualified</span> Strong road corridor, but Psalmanazar’s native town was explicitly <i>not</i> the archiepiscopal city 24 miles away (p. 67).</td>
            </tr>
            <tr>
              <td><strong>#4 · Toulon</strong><br><span class="col-mono">Provence (Var)</span></td>
              <td><strong>Arles</strong><br><span class="col-mono">90.7 mi NW (fails)</span></td>
              <td><strong>Aix-en-Provence</strong><br><span class="col-mono">44.4 mi NW (on Lyon rd)</span></td>
              <td class="col-mono">0.853<br>LOO 0.954</td>
              <td><span class="ps-status ps-status-tension">Fails 24-mi clue</span> Best literal fit for “between Avignon and Rome,” plus Aix on the Lyon road—but no archiepiscopal Jesuit college sits anywhere near 24 miles.</td>
            </tr>
            <tr>
              <td><strong>#5 · Nîmes</strong><br><span class="col-mono">Bas-Languedoc (Gard)</span></td>
              <td><strong>Arles</strong><br><span class="col-mono">20.8 mi SE</span></td>
              <td><strong>Valence</strong> (96 mi N)<br><span class="col-mono">Montpellier (32 mi SW)</span></td>
              <td class="col-mono">0.835<br>LOO 0.892</td>
              <td><span class="ps-status ps-status-tension">Fails U &amp; Avignon</span> Too close to Avignon (28 mi) for the “long journey” home (p. 98); Montpellier sits opposite Lyon, while Valence lacked a Jesuit college and grandeur.</td>
            </tr>
            <tr>
              <td><strong>#6 · Condom</strong><br><span class="col-mono">Gascony (Gers)</span></td>
              <td><strong>Auch</strong><br><span class="col-mono">28.8 mi SE</span></td>
              <td><strong>Toulouse</strong><br><span class="col-mono">70.6 mi SE</span></td>
              <td class="col-mono">0.814<br>LOO 0.935</td>
              <td><span class="ps-status ps-status-tension">Weak garrison</span> Similar Gascon geometry to Lectoure, but lacked a permanent royal garrison and sits even farther from Avignon.</td>
            </tr>
          </tbody>
        </table>
      </div>`,
    },
    {
      id: "why-castres",
      body: (ref) => `<h2>Why Castres fits the social world of the <i>Memoirs</i></h2>
        <p>What elevates Castres above a mere geometric coincidence is how tightly its late-seventeenth-century institutions match the casual, unguarded background details of Psalmanazar’s childhood—details he had no reason to invent:</p>
        <ol class="ps-next-list">
          <li><strong>An “obscure” Jesuit college in an archiepiscopal city 24 miles away (pp. 67, 74):</strong> In <strong>1678</strong>—on the very eve of Psalmanazar’s birth—Pope Innocent XI elevated the nearby bishopric of <strong>Albi</strong> (27.4 road miles north of Castres) into an archbishopric. Albi housed both a Franciscan Cordeliers convent (<i>AD Tarn, H 242–H 254</i>) and a modest Jesuit college founded in 1623 (<i>AD Tarn, D 2–D 44</i>). Importantly, Psalmanazar explains on p. 67 that he went there not because his hometown lacked a Jesuit school (Castres in fact received a Jesuit college in 1664–65, <i>AD Tarn, D 45</i>), but because his Franciscan schoolmaster was elected <i>gardien</i> of the archiepiscopal city’s Cordeliers convent and took four or five pupils along to board cheaply under his roof.</li>
          <li><strong>Cordeliers, Jacobins, and an extramuros suburb:</strong> Psalmanazar’s earliest schooling was at a local Franciscan free school (Cordeliers), and he later studied with Dominicans (Jacobins). Both convents existed in late-17th-century Castres (confirmed in the <i>Archives départementales du Tarn</i>), with the Jacobins near today’s Place Jean-Jaurès and the historic suburb of Villegoudou sitting across the Agout river outside the old core.</li>
          <li><strong>Permanent royal troops (p. 127):</strong> Psalmanazar remarks casually that in the city where he was born “there was a constant garrison kept, so that I had been used to see soldiers almost from my infancy.” Castres—once a major Huguenot stronghold whose fortifications Richelieu demolished in 1629—was heavily garrisoned by royal troops and dragoons before and after the 1685 Revocation of the Edict of Nantes.</li>
          <li><strong>The “counsellor” patron and Beaucaire drapery merchants (pp. 88, 95):</strong> Castres had been the seat of the royal <i>Chambre de l’Édit</i> for Languedoc until Louis XIV abolished it in 1679, leaving behind a well-documented class of retired <i>conseillers</i> and magisterial families with nobiliary surnames (fitting his hint on p. 99 that his surname “had something of quality in it”). Meanwhile, Castres’s wool and cloth merchants were fixtures every July at the great fair of Beaucaire on the Rhône—where Psalmanazar walked in broke and immediately bumped into “several merchants of my acquaintance.”</li>
        </ol>${ref}`,
      note: `On Castres’s 17th-century religious houses, abolished <i>Chambre de l’Édit</i> magistrates, post-1685 military garrison, and Beaucaire drapery trade, see the inventories of the <i>Archives départementales du Tarn</i> (Albi) and Stéphane Capot, <i>Justice et religion en Languedoc au temps de l’Édit de Nantes: La Chambre de l’Édit de Castres</i> (1998).`,
    },
    {
      id: "chronology-split",
      body: (ref) => `<h2 id="chronology-split">A proved 3-to-5-year chronology contradiction inside the <i>Memoirs</i></h2>
        <p>Before anyone opens a single Castres baptismal register, our textual audit uncovered an error that has quietly misled researchers for generations. Almost every biography, encyclopedia entry, and library catalog gives Psalmanazar’s birth year as <strong>c. 1679</strong>. That date comes from a single sentence in his Last Will and Testament, signed April 23, 1752 (Old Style), where he calls himself “in the 73d year of my age” (p. 7)—forcing a birth between <strong>April 24, 1679 and April 23, 1680</strong>.</p>
        <p>Yet when we cross-checked the dated historical anchors inside the body of the <i>Memoirs</i>—drafted twenty-four years earlier, in April 1728—every single one pointed to a boy born <strong>three to five years later, in 1682–1684</strong>.${ref} He explicitly dates his walk northward through Lyon to <i>after</i> the Treaty of Ryswick (signed September–October 1697, p. 105), calls himself “hardly full sixteen years old” when he reaches his father (p. 112), passes French-garrisoned Landau “a few years after the peace of Reswick” (before Landau fell in September 1702, p. 120), and describes himself in the garrison of Sluys (externally dated to late 1702–May 1703) as “not above eighteen, if quite so much” (p. 145).</p>
        <p>Either Psalmanazar shaved years off his youth in 1728 to make his teenage escapades look more precocious, or he miscounted his own age by four years in his seventies. Either way, the practical consequence for archival sleuthing is decisive: <strong>searching Castres (or any southern French) parish registers only around 1679 risks missing him entirely. Searches must span 1679–1685.</strong></p>`,
      note: `Click any of the three scans below to inspect the full 1765 printed pages (pp. 7, 112, and 145). On p. 60 of the same edition, Psalmanazar also states that he reached England in late 1703 “about two or three years after” age sixteen—locking the entire 1728 narrative internally to a 1682–1684 birth.`,
    },
    {
      id: "chronology-cards",
      wide: true,
      body: () => `<div class="ps-chrono-grid">
        <article class="ps-chrono-card">
          <span class="ps-chrono-tag is-older">Older branch · Born 1679–1680</span>
          <h4>Will of April 23, 1752 (p. 7)</h4>
          <a class="ps-scan-link" href="${img("memoirs-p7-will-age-full.webp")}" data-caption="Memoirs of **** (2nd ed., 1765), p. 7: Last Will and Testament dated April 23, 1752 O.S., stating he is 'in the 73d year of my age.'">
            <img src="${img("memoirs-p7-will-age.webp")}" width="1200" height="833" alt="Highlighted scan of page 7 of the 1765 Memoirs showing Psalmanazar’s Will stating he is in the 73d year of his age on April 23, 1752." loading="lazy">
            <span class="ps-scan-zoom">Full page ↗</span>
          </a>
          <p>“Being now in the 73d year of my age” on April 23, 1752 O.S. requires him to have turned 72 between April 24, 1751 and April 23, 1752 → <strong>born 1679–1680</strong>.</p>
        </article>
        <article class="ps-chrono-card">
          <span class="ps-chrono-tag is-younger">Younger branch · Born 1682–1684</span>
          <h4>Post-Ryswick walk (p. 112)</h4>
          <a class="ps-scan-link" href="${img("memoirs-p112-age16-full.webp")}" data-caption="Memoirs of **** (2nd ed., 1765), p. 112: After the Sept./Oct. 1697 Peace of Ryswick (p. 105), Psalmanazar says he was 'then hardly full sixteen years old.'">
            <img src="${img("memoirs-p112-age16.webp")}" width="1200" height="866" alt="Highlighted scan of page 112 of the 1765 Memoirs stating he was then hardly full sixteen years old after the Peace of Ryswick." loading="lazy">
            <span class="ps-scan-zoom">Full page ↗</span>
          </a>
          <p>Walking north <i>after</i> the Sept.–Oct. 1697 Peace of Ryswick (p. 105) while “hardly full sixteen years old” forces a birth in <strong>1682–1684</strong>.</p>
        </article>
        <article class="ps-chrono-card">
          <span class="ps-chrono-tag is-younger">Younger branch · Born 1683–1684</span>
          <h4>Garrison at Sluys, 1702–03 (p. 145)</h4>
          <a class="ps-scan-link" href="${img("memoirs-p145-age18-full.webp")}" data-caption="Memoirs of **** (2nd ed., 1765), p. 145: Serving in the Dutch frontier garrison at Sluys (1702–May 1703) when 'not above eighteen, if quite so much.'">
            <img src="${img("memoirs-p145-age18.webp")}" width="1200" height="882" alt="Highlighted scan of page 145 of the 1765 Memoirs stating that at Sluys he was not above eighteen, if quite so much." loading="lazy">
            <span class="ps-scan-zoom">Full page ↗</span>
          </a>
          <p>Externally dated by his May 23, 1703 Sluys discharge. Being “not above eighteen, if quite so much” in 1702–03 forces a birth in <strong>1683–1684</strong>.</p>
        </article>
      </div>`,
    },
    {
      id: "scan-dossier",
      wide: true,
      body: () => `<section id="scan-dossier" aria-labelledby="dossier-heading">
        <p class="ps-eyebrow">Primary-source exhibit archive · 14 verified page scans</p>
        <h2 id="dossier-heading" style="margin:.2rem 0 .5rem;font:500 clamp(1.56rem,2.9vw,2.06rem)/1.15 var(--serif);letter-spacing:-.025em;color:var(--ink);">Read every key passage in the original print</h2>
        <p style="margin:0 0 .85rem;max-width:62ch;color:var(--ink-2);font:1.05rem/1.55 var(--serif);">Every quote used in our triangulation solver, chronology audit, and archival roadmap was verified visually against high-resolution scans from the 1765 <i>Memoirs</i>, the 1710 <i>Enquiry</i>, and James Roche’s 1850 <i>Essays</i>. Filter by topic or click any scan to open the full page.</p>
        <div class="ps-filters" role="group" aria-label="Filter primary-source exhibits">
          <button type="button" class="ps-filter-btn is-active" data-filter="all" aria-pressed="true">All exhibits (14)</button>
          <button type="button" class="ps-filter-btn" data-filter="roche" aria-pressed="false">Roche 1795 (1)</button>
          <button type="button" class="ps-filter-btn" data-filter="geography" aria-pressed="false">Geography &amp; Society (7)</button>
          <button type="button" class="ps-filter-btn" data-filter="chronology" aria-pressed="false">Chronology &amp; Father (4)</button>
          <button type="button" class="ps-filter-btn" data-filter="archives" aria-pressed="false">Archival Bridges (2)</button>
        </div>
        <div class="ps-dossier-list">${renderDossier()}</div>
      </section>`,
    },
    {
      id: "killer-audit",
      body: (ref) => `<h2 id="killer-audit">Honest audit: four ways Castres could still be wrong</h2>
        <p>History’s worst biographical identifications happen when a researcher falls in love with a clever match and sweeps its misfits under the rug. Castres is by far the strongest documented lead we now have for George Psalmanazar’s origin—but it is <strong>not proved</strong>. Four real tensions remain on the table:${ref}</p>`,
      note: `Following the grading discipline of <i>Open Problems in History</i>, Castres stands as a strong, converging historical lead—not a settled proof—until a Castres parish baptism, Avignon pass register, or Tenison/Lubières letter supplies a verifiable surname.`,
    },
    {
      id: "killer-cards",
      wide: true,
      body: () => `<div class="ps-audit-grid">
        <article class="ps-audit-card">
          <h4>1. The Toulouse vs. Montpellier direction tension</h4>
          <p>On p. 105 of the <i>Memoirs</i>, Psalmanazar implies that walking from his hometown toward Lyon carried him near his former university city (~60 miles from home). From Castres, <strong>Toulouse</strong> (47.8 mi) lies <i>west</i>—away from Lyon—while <strong>Montpellier</strong> lies directly on the road to Lyon, but roughly 90 miles east rather than 60. Either he stretched Montpellier’s distance, detoured via Toulouse, or bent the compass to mask his town.</p>
        </article>
        <article class="ps-audit-card">
          <h4>2. “Turned to the left” toward Rome (p. 98)</h4>
          <p>Walking home from Avignon, Psalmanazar says he changed his mind 20–30 miles short of home and “turned to the left” toward Rome. Castres lies 156 miles west of Avignon. (Curiously, for a walker heading <i>west</i> from Avignon toward Castres, turning left actually points south/southeast back toward the Mediterranean road to Italy—yet Castres is still much farther west than a straightforward Provence candidate like Toulon.)</p>
        </article>
        <article class="ps-audit-card">
          <h4>3. Could Roche’s 1795 note be late local folklore?</h4>
          <p>Roche visited Castres in 1795—thirty-one years after the <i>Memoirs</i> were published in London—and printed his memory forty-three years later (1838), without naming his informants or the family surname. Until a pre-1764 Castres document or Roche’s promised sequel turns up, we cannot completely exclude provincial folklore attaching a famous rogue to a local runaway.</p>
        </article>
        <article class="ps-audit-card">
          <h4>4. Lectoure still wins on pure geometry</h4>
          <p>If you throw out external testimony entirely, <strong>Lectoure</strong> in Gascony (24.0 mi to Auch, 56.3 mi to Toulouse directly on the Lyon road, literal Gascon heartland) scores higher than Castres (0.949 vs. 0.857). Its glaring weakness is distance—250 miles from Avignon and Beaucaire—and total silence in external records, but it remains the sharpest backup if Castres archives come up empty.</p>
        </article>
      </div>`,
    },
    {
      id: "archival-roadmap",
      body: (ref) => `<h2 id="archival-roadmap">Five archives that can recover his real name</h2>
        <p>Why has nobody found Psalmanazar’s birth surname yet? Because people keep searching for “Psalmanazar.” As his own <i>Memoirs</i> reveal on p. 141, he did not invent the name <strong>Salmanazar</strong> until <i>after</i> his winter 1701–02 discharge in Bonn from the Elector of Cologne’s army. Every record created before late 1701—his baptism, his Jesuit and Dominican enrollment, his Avignon Vice-Legate passport—was written under his real French surname, which “had something of quality in it” (p. 99).${ref}</p>
        <p>The convergence on Castres, combined with our 1679–1685 chronology window and two documentary bridges from the 1710 <i>Enquiry</i>, narrows the hunt for that name to five concrete, mostly un-digitized archival targets:</p>
        <ol class="ps-next-list">
          <li><strong>Archives départementales du Tarn (Albi) — Castres parish registers &amp; convent/college fonds:</strong> Castres Catholic baptisms across our <strong>1679–1685</strong> window survive online at <code>archives.tarn.fr</code> for <strong>Notre-Dame de la Platé</strong> (<code>GG 13</code> [1673–79] &amp; <code>GG 14</code> [1680–87]) and <strong>Saint-Jacques de Villegoudou</strong> (<code>GG 8</code> [1679–80, microfilm <code>2 MIEC 219/1</code>], <code>GG 9</code> [1681–84], <code>GG 10</code> [1685–92]), while <strong>Saint-Benoît</strong> has communal gaps requiring the greffe series (<code>6 E</code>). Equally high-leverage: check <strong>Cordeliers d’Albi</strong> (<code>H 242–H 254</code>) for a <i>gardien</i> transferred from Castres c. 1688–1694, alongside <strong>Collège d’Albi</strong> (<code>D 2–D 44</code>), <strong>Collège de Castres</strong> (<code>D 45</code>), and <strong>Jacobins de Castres</strong> (<code>Série H</code>, 1255–1787).</li>
          <li><strong>Archives départementales de Vaucluse (Avignon, Série A — Légation d’Avignon):</strong> Psalmanazar obtained a papal passport at Vice-Legate Giovanni-Battista Cicci’s office in Avignon under his true surname before forging his Irish pilgrim pass (<i>Memoirs</i>, pp. 99, 108). Bernard Thomas’s 2004 inventory of Série A notes Revolutionary losses in the <i>Secrétairerie d’État</i>, but surviving <i>patentes et sauf-conduits</i> for 1698–1700 remain a direct real-name choke point.</li>
          <li><strong>Lambeth Palace Library (MS 954 &amp; Tenison/Gibson MSS 929–930, 941–942) &amp; Bibliothèque de Genève (Papiers Ami Lullin):</strong> Lambeth <strong>MS 954 (item 27)</strong> already preserves Archbishop Tenison’s ~1703 Psalmanazar Formosan drawings and early linguistic sheets. Check the adjacent Tenison/Gibson volumes (<code>MS 929–930</code>, <code>941–942</code>)—and the <strong>Papiers Ami Lullin</strong> / <strong>Archives de la famille de Saussure</strong> at the Bibliothèque de Genève (into which Baron de Lubières’s family married in 1724)—for the follow-up Avignon dossier promised on September 18, 1707 (<i>Enquiry</i>, pp. 40–45) through the exiled 1703 Orange pastors (likely Charles Petit, Jacques/André Chion, Étienne Aunet, or Jean Convenant).</li>
          <li><strong>Landeshauptarchiv Schwerin (Bestände 2.1-3 / Militärakten) &amp; Nationaal Archief (The Hague) — Regiment Buchwald (1702–1703):</strong> Reading Isaac d’Amalvy’s 1706 <i>Éclaircissemens nécessaires</i> directly confirms exact Sluys dates: Regiment Buchwald arrived in early 1703, the Sluys Walloon Consistory met on <strong>Sunday evening, February 25, 1703</strong>, and d’Amalvy issued a signed formal attestation to Lutheran regimental chaplain <strong>Peligrim</strong> on <strong>March 1, 1703</strong>. Because Sluys’s local Walloon archive burned in the May 1940 bombing of Middelburg, Peligrim’s copy and Regiment Buchwald’s <i>Musterlisten</i> in Schwerin (or <i>Raad van State</i> rolls in The Hague) are the best surviving military bridge.</li>
          <li><strong>James Roche’s uncollected Cork manuscripts:</strong> Our full-text sweep of <i>The Gentleman’s Magazine</i> (1838–1854) and <i>Notes &amp; Queries</i> (1849–1865) confirmed a clean negative result: Roche’s original Castres letter appeared in <i>The Gentleman’s Magazine</i>, N.S. Vol. X (October 1838), <strong>p. 380</strong>, and he never printed his promised sequel in either journal before his death in April 1853—leaving only his private Cork papers or local Irish periodicals (such as <i>The Cork Magazine</i>) as possible repositories for the missing Castres family name.</li>
        </ol>`,
      note: `Psalmanazar’s May 23, 1703 Sluys discharge certificate—naming Colonel D. Buchwald, Lieutenant-Colonel de Vandeuil, Major W. J. Warnsdorff, and Chaplain Peligrim—was reprinted in <i>The Penny Magazine</i> (1844) and discussed alongside the Brigadier Lauder / French minister testimony in the 1710 <i>Enquiry</i> (pp. 63–66).`,
    },
    {
      id: "methodology",
      body: (ref) => `<h2 id="methodology">Methodology and dry wells</h2>
        <p>This investigation was run in a structured research harness designed to prevent confirmation bias. First, we downloaded full-text editions of the 1764 and 1765 <i>Memoirs</i>, the 1710 <i>Enquiry</i>, and the 1707 <i>Dialogue between a Japonese and a Formosan</i> from the Internet Archive, extracting seventeen page-cited constraints into a machine-readable dataset before testing any city hypotheses. Next, a Python constraint solver scored 43 late-seventeenth-century southern French cities across every plausible (Hometown, Archbishopric, University) triple under both full and leave-one-out weighting.</p>
        <p>In parallel, automated archive sweeps queried the Internet Archive full-text index, Google Books, the Dutch historical newspaper archive Delpher (1700–1770), OpenAlex, and OpenArchives.nl (Zeeland Archives / <code>zar</code>) for Psalmanazar, Castres, Avignon, Lubières, Buchwald, Lauder, and Sluys. Finally, every passage quoted on this page was fetched as a high-resolution scan and verified visually pixel-by-pixel against the original print—catching the OCR corruptions on James Roche’s p. 281 (“£81” and “1796” → <strong>p. 281</strong> and <strong>1795</strong>) and calibrating the exact leaf-to-page mapping of the 1765 <i>Memoirs</i>.${ref}</p>
        <p><strong>Notable dry wells:</strong> Delpher (1700–1770) returned zero contemporary Dutch newspaper notices of Psalmanazar’s 1703 Sluys baptism; OpenArchives.nl (<code>zar</code>) returned zero surviving 1703 Walloon baptism entries for Sluys (consistent with the 1940 Middelburg archive losses); OpenAlex and Google Books showed zero modern scholarly citations linking James Roche’s 1795 Castres sighting to Psalmanazar’s biography; and Gallica’s automated SRU endpoint was blocked during this run, leaving French Bibliothèque nationale catalog sweeps open for a follow-up pass.</p>`,
      note: `All primary-source scans on this page are public-domain holdings digitized by the Internet Archive (University of Toronto Libraries copy of the 1765 <i>Memoirs</i>, <code>memoirsof00psaluoft</code>; Bodleian/ECCO copy of the 1710 <i>Enquiry</i>; and Google-digitized copy of James Roche’s 1850 <i>Critical and Miscellaneous Essays</i>, <code>criticalandmisc00rochgoog</code>).`,
    },
  ];

  return `<article class="leads-page ps-lead">
    <div class="lead-page-links">
      <a class="back" href="/leads">← All leads</a>
      <a class="methodology-jump" href="#methodology">Methodology ↓</a>
    </div>

    <header class="ps-mast">
      <div class="ps-opening">
        <p class="lead-label">Southern France &amp; London · c. 1679–1764 · Biographical mystery</p>
        <h1 class="page-title">${psalmanazarTitle}</h1>
        <p class="ps-deck">The famous eighteenth-century “Formosan” impostor scrubbed his real name and birthplace from his posthumous <i><a href="${iaMemoirs}">Memoirs</a></i>—yet left seventeen geographic, institutional, and chronological clues behind. Triangulating 43 French cities and sweeping digitized archives converges on a single town in Languedoc, backed by an uncited 1795 eyewitness.</p>
        <p class="ps-jumps">
          <a href="#roche-1795">1795 Castres witness</a> <span aria-hidden="true">·</span>
          <a href="#triangulation-map">Interactive map</a> <span aria-hidden="true">·</span>
          <a href="#chronology-split">1679 vs. 1682–84 split</a> <span aria-hidden="true">·</span>
          <a href="#scan-dossier">14 verified scans</a> <span aria-hidden="true">·</span>
          <a href="#killer-audit">Honest audit</a> <span aria-hidden="true">·</span>
          <a href="#archival-roadmap">5 archives to check</a>
        </p>
      </div>
      <div class="ps-plates">
        <figure>
          <a class="ps-scan-link" href="${img("portrait-1765.webp")}" data-caption="Engraved frontispiece portrait of 'Mr. George Psalmanazar' from Memoirs of **** (2nd ed., London, 1765). Internet Archive: memoirsof00psaluoft.">
            <img src="${img("portrait-1765.webp")}" width="800" height="1197" alt="Engraved eighteenth-century portrait of George Psalmanazar resting his head on his hand beside a book.">
          </a>
          <figcaption>George Psalmanazar<br>Frontispiece, 1765</figcaption>
        </figure>
        <figure>
          <a class="ps-scan-link" href="${img("titlepage-1765.webp")}" data-caption="Title page of Memoirs of ****. Commonly known by the Name of George Psalmanazar; a Reputed Native of Formosa (2nd ed., London, 1765).">
            <img src="${img("titlepage-1765.webp")}" width="800" height="1434" alt="Title page of the 1765 second edition of Memoirs of ****, commonly known by the name of George Psalmanazar.">
          </a>
          <figcaption><i>Memoirs of ****</i><br>2nd ed., London, 1765</figcaption>
        </figure>
      </div>
    </header>

    ${leadByline([
      ["Gemini 4", "Built the constraint-extraction and geographic triangulation harness, audited digitized eighteenth- and nineteenth-century archives, verified the page scans against print, and wrote this lead; reviewed by Benjamin Breen."],
    ])}

    ${notedPassages(passages)}

    <dialog class="ps-lightbox" id="ps-lightbox" aria-label="Full-resolution primary-source scan">
      <div class="ps-lightbox-bar">
        <p class="ps-lightbox-caption" id="ps-lightbox-caption"></p>
        <button type="button" class="ps-lightbox-close" aria-label="Close scan">Close ×</button>
      </div>
      <div class="ps-lightbox-stage">
        <img id="ps-lightbox-img" src="" alt="">
      </div>
    </dialog>
  </article>`;
}
