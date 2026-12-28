import { scan } from "../findings/scan.js";
import { sourceArticle } from "./source-article.js";

const read = leaf => `https://archive.org/details/b-3-33-medecine-pratique-et-moderne-appuyee-sur-lobservation-...-tome-premier/page/n${leaf}/mode/1up`;
const manuscript = "http://bibliotheque.academie-medecine.fr/static/SRM/SRM140Bdossiers51-65.html";
const kelsch = "https://archive.org/details/b21985091_0001/page/n27/mode/1up";
const waltz = canvas => `https://www.digitale-sammlungen.de/en/view/bsb10086180?page=${canvas}`;
const snow = page => `https://archive.org/details/b28985266/page/${page}/mode/1up`;
const cdc = "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson1/section2.html";
const parkes = "https://archive.org/details/b21933029/page/54/mode/1up";
const pow = "https://digital.sulb.uni-saarland.de/viewer/image/1894676475_1931/252/";
const media = "/media/leads/broad-street";
const medecine = '<cite lang="fr">Médecine pratique et moderne</cite>';
const magazin = '<cite lang="de">Magazin für die gesammte Heilkunde</cite>';
const mode = '<cite>On the Mode of Communication of Cholera</cite>';
const english = text => `<blockquote><span class="finding-translation">English translation</span>${text}</blockquote>`;

const lead = {
  slug: "before-broad-street", published: "2026-12-28T06:20:00-08:00",
  label: "Metz & Saarlouis, 1770–1822 · Disease history",
  title: "Before the Broad Street pump",
  description: "John Snow’s 1854 investigation of London’s Broad Street pump is famous as the birth of modern epidemiology. Decades earlier, army doctors at Metz in 1770 and Saarlouis in 1822 had already traced barracks outbreaks to fouled wells and persuaded commanders to close them.",
  image: `${media}/thumb.webp`, mast: `${media}/plan-1767.webp`,
  alt: "Plan of the center of Saarlouis in 1767, a grid of streets inside star-shaped walls.",
  caption: `The center of Saarlouis in 1767. The barracks are among the long gray buildings just inside the walls. <a href="https://commons.wikimedia.org/wiki/File:Plan_de_Sarrelouis_-_btv1b53100452z.jpg">Bibliothèque nationale de France</a>`,
  action: "Read the doctors’ reports",
};

const passages = [
  { id: "opening", body: ref => `<p>Textbooks routinely trace modern epidemiology to <a href="https://en.wikipedia.org/wiki/John_Snow">John Snow</a> and the <a href="https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak">1854 Broad Street cholera outbreak</a>, when he linked a cluster of deaths in Soho to a single public pump and convinced parish officials to remove its handle. That story makes Snow look like a lone dissenter breaking free from an age ruled by <a href="https://en.wikipedia.org/wiki/Miasma_theory">miasma theory</a>, the idea that epidemics rose from foul air. In practice, European military doctors had already been tracing outbreaks to contaminated drinking water for generations. Two forgotten garrison reports, from <a href="https://en.wikipedia.org/wiki/Metz">Metz</a> in 1770 and <a href="https://en.wikipedia.org/wiki/Saarlouis">Saarlouis</a> in 1822, show army physicians comparing exposed and unexposed soldiers, isolating suspect wells, and getting commanders to shut them down decades before Broad Street.${ref}</p>`,
    note: `The CDC’s <a href="${cdc}">epidemiology training manual</a> calls Snow “the father of field epidemiology.” Snow’s Broad Street investigation appears in <a href="${snow(38)}">${mode}</a>, 2nd ed. (London, 1855), pp. 38–55.` },
  { id: "metz", body: ref => `<h2>Metz, 1770</h2>
    <p>When <a href="https://en.wikipedia.org/wiki/Dysentery">dysentery</a> swept the French garrison at Metz in 1770, Dr. Read, a physician at the military hospital there, noticed a stark split inside the Chambière barracks: the Béarn regiment had 91 sick men, while the Champagne regiment in the adjoining wing had only nine. Diet and drill were the same across the garrison, so Read looked at the four wells lined up parallel to the barracks, two serving each wing. Testing the water, he found foul organic contamination only in the two wells near the town gate used by the Béarn regiment, which sat in loose filled ground beside the town ditch and latrines. He took his findings to the garrison commander, <a href="https://en.wikipedia.org/wiki/Louis_de_Brienne_de_Conflans_d%27Armenti%C3%A8res">Marshal d’Armentières</a>, who ordered the tainted wells closed. Five days later, both regiments were sending equal numbers of dysentery patients to the hospital.${ref}</p>`,
    note: `Read, “Mémoire sur les causes &amp; le traitement des Dyssenteries épidémiques,” extract in <a href="${read(299)}">${medecine}</a> 1, ed. <a href="https://en.wikipedia.org/wiki/Pierre-Joseph_Buc%27hoz">Pierre-Joseph Buc’hoz</a> (Paris, 1782), pp. 296–304 (spelled Réad). His papers of 1779–1781, including a memoir on dysentery around Saint-Malo and Saint-Brieuc, are in Paris, <a href="${manuscript}">Archives de la Société royale de médecine, SRM 140B, dossier 51</a>.` },
  { id: "wells", wide: true, body: () => `<div class="finding-sources">
      <figure>
        <figcaption>Dr. Read in <a href="${read(300)}">${medecine}</a> 1 (1782), p. 297</figcaption>
        ${scan(`${media}/read-297.webp`, 1498, 2480, "75 1279 1045 500", "Read, page 297", "M145 1280 H1108 V1514 H655 V1552 H86 V1338 H145 Z")}
        <div>
          <blockquote lang="fr">Je remarquai avec étonnement, dit ce Médecin, que le Regiment de Béarn avoit quatre-vingt-onze malades, tandis que celui de Champagne, qui occupoit le même corps de Casernes, n’en avoit que neuf.</blockquote>
          ${english("I noticed with astonishment, says this doctor, that the Béarn regiment had ninety-one sick, while the Champagne regiment, which occupied the same block of barracks, had only nine.")}
        </div>
      </figure>
      <figure>
        <figcaption>Dr. Read in <a href="${read(301)}">${medecine}</a> 1 (1782), p. 298</figcaption>
        ${scan(`${media}/read-298.webp`, 1498, 2480, "392 1500 1045 500", "Read, page 298", "M455 1662 H1428 V1886 H1188 V1944 H396 V1714 H455 Z")}
        <div>
          <blockquote lang="fr">Je fis part de mon travail &amp; de mes observations à M. le Maréchal d’Armantieres. Il fit fermer ces puits, &amp; cinq jours après, les deux Régimens furent de niveau pour les dyssentériques qui arrivoient à notre Hôpital.</blockquote>
          ${english("I reported my work and my observations to Marshal d’Armentières. He had these wells closed, and five days later the two regiments were level in the number of dysentery patients arriving at our hospital.")}
        </div>
      </figure>
    </div>` },
  { id: "saarlouis", body: ref => `<h2>Saarlouis, 1822</h2>
    <p>Fifty-two years later and thirty miles away, in the Prussian fortress town of Saarlouis, a severe fever struck the 29th Infantry Regiment in late July, sickening 155 men in eight days and eventually 180, three of whom died. Every patient belonged to the regiment’s first five companies, quartered in one of the town’s seven three-story barracks, while every other unit in the garrison escaped untouched. A company surgeon who fell ill himself, Dr. Mattfeld, first pointed suspicion at the drinking water. Soldiers had strict orders to use the barracks pump only for washing, but many drank its cloudy, foul-tasting water rather than walk to the town’s spring-fed fountains. Older residents told the regimental physician, Dr. Waltz, who published an account in 1831, that the same well had been closed for years two decades earlier after a deadly outbreak among English prisoners of war held in that barracks. Once Colonel von Sacken sealed off the pump, new cases dropped off and stopped within days.${ref}</p>`,
    note: `Dr. Waltz, “Beiträge zur medicinischen Erfahrung,” <a href="${waltz(184)}">${magazin}</a> 35 (Berlin, 1831), pp. 166–182 (case counts pp. 167, 171; barracks, pump, and closing pp. 175–177). Saarlouis held English prisoners of war from about 1804 to 1813: “Sarrelouis,” <a href="${pow}"><cite lang="fr">Bulletin de la Société des Amis des Pays de la Sarre</cite></a> 7 (1931), pp. 238, 241.` },
  { id: "pump", wide: true, body: () => `<div class="finding-sources">
      <figure>
        <figcaption>Dr. Waltz, <a href="${waltz(194)}">${magazin}</a> 35 (1831), p. 176</figcaption>
        ${scan(`${media}/waltz-176.webp`, 1315, 2240, "225 1570 1010 430", "Waltz, page 176", "M750 1758 H1216 V1874 H968 V1934 H238 V1818 H750 Z")}
        <div>
          <blockquote lang="de">Alle an unserm Fieber erkrankten Individuen hatten, wie die Untersuchung herausstellte, von diesem Wasser getrunken.</blockquote>
          ${english("All those who had fallen ill with our fever had, as the inquiry showed, drunk this water.")}
        </div>
      </figure>
      <figure>
        <figcaption>Dr. Waltz, <a href="${waltz(195)}">${magazin}</a> 35 (1831), p. 177</figcaption>
        ${scan(`${media}/waltz-177.webp`, 1283, 2250, "50 1375 1010 430", "Waltz, page 177", "M434 1384 H1042 V1676 H946 V1736 H66 V1444 H434 Z")}
        <div>
          <blockquote lang="de">… dessen Quelle, auf Befehl des Reg. Commandeurs Herrn Obersten von Sacken, sogleich jedem unzugänglich gemacht wurde. — Mit ihr war auch die Quelle unserer Krankheit abgeschnitten, denn von dem Tage ab erkrankten nur noch wenige Einzelne an ihr, was binnen wenigen Tagen ganz aufhörte.</blockquote>
          ${english("… the source of [this water], by order of the regiment’s commander, Colonel von Sacken, was at once made inaccessible to everyone. With it the source of our disease was also cut off, for from that day only a few more individuals fell ill, and within a few days this stopped altogether.")}
        </div>
      </figure>
    </div>` },
  { id: "water", body: ref => `<h2>What was in the water?</h2>
    <p>Snow argued that cholera spread when waste from the sick contaminated drinking water. Waltz did not go that far at Saarlouis: he blamed the foul water directly and saw no sign that his fever passed from person to person. Read came much closer to Snow’s reasoning. Writing about dysentery in Metz and Brittany, he observed that sewage-tainted water grew far more dangerous during an active epidemic, when “the disease essentially feeds on its own substance,” and urged authorities to keep patients’ soiled linen away from town fountains and to boil drinking water, almost the exact advice Snow gave Londoners seventy-three years later.${ref}</p>`,
    note: `Read in <a href="${read(302)}">${medecine}</a> 1 (1782), p. 299 (“la maladie se nourrit essentiellement de sa propre substance”). Snow on cholera transmission: <a href="${snow(53)}">p. 53</a>. Waltz on contagion: <a href="${waltz(197)}">p. 179</a>.` },
  { id: "advice", wide: true, body: () => `<div class="finding-sources">
      <figure>
        <figcaption>Dr. Read’s advice in <a href="${read(304)}">${medecine}</a> 1 (1782), p. 301</figcaption>
        ${scan(`${media}/read-301.webp`, 1498, 2480, "90 908 1045 556", "Read, page 301", "M900 972 H1120 V1080 H926 V1130 H102 V1028 H900 Z M612 1296 H1122 V1458 H106 V1354 H612 Z")}
        <div>
          <blockquote lang="fr">Il faudroit encore […] empêcher que les linges des malades ne fussent lavés aux fontaines dans l’intérieur de la Ville; […] enfin, énerver l’activité des principes putrides contenus dans les eaux, en faisant bouillir celles destinées à la boisson.</blockquote>
          ${english("It would also be necessary […] to keep the linen of the sick from being washed at the fountains inside the town; […] and finally, to weaken the action of the putrid principles in the water by boiling what is meant for drinking.")}
        </div>
      </figure>
      <figure>
        <figcaption>John Snow, <a href="${snow(133)}">${mode}</a>, 2nd ed. (1855), pp. 133–134</figcaption>
        ${scan(`${media}/snow-133.webp`, 2212, 4065, "200 2652 1812 940", "Snow, page 133", "M286 3230 H2004 V3586 H206 V3318 H286 Z")}
        <div><blockquote>3rd. Care should be taken that the water employed for drinking and preparing food (whether it come from a pump-well, or be conveyed in pipes) is not contaminated with the contents of cesspools, house-drains, or sewers; or, in the event that water free from suspicion cannot be obtained, it should be well boiled, and, if possible, also filtered.</blockquote></div>
      </figure>
    </div>` },
  { id: "legacy", body: ref => `<h2>Where these reports fit</h2>
    <p>Snow’s fame rests on much more than a single pump handle; as he noted himself, the Broad Street outbreak was already subsiding when the handle came off on September 8, 1854. He worked out a systematic theory of how cholera spread through sewage-tainted water and backed it with a citywide comparison of London’s rival water companies. Still, Read and Waltz show that he did not invent waterborne outbreak investigation from scratch. Long before germ theory, army doctors managing crowded garrisons had already learned to look past “bad air,” compare sick and healthy units side by side, and trace an epidemic to a single well. Nineteenth-century military hygienists remembered these cases: Edmund Parkes cited Waltz’s Saarlouis report in Britain’s standard hygiene manual in 1864, and in 1894 the French army epidemiologist Achille Kelsch credited Read’s Metz observations with “all the precision” of modern studies linking epidemics to tainted water.${ref}</p>`,
    note: `Snow on the Broad Street decline: <a href="${snow(51)}">pp. 51–52</a>. Edmund A. Parkes, <a href="${parkes}"><cite>A Manual of Practical Hygiene</cite></a> (London, 1864), p. 54 (spelling Waltz as “Walz”). A. Kelsch, <a href="${kelsch}"><cite lang="fr">Traité des maladies épidémiques</cite></a> 1 (Paris, 1894), p. 16, citing Read in the <cite lang="fr">Journal de médecine militaire</cite> 1 (1782), p. 181.` },
];

export const beforeBroadStreet = { ...lead, html: () => sourceArticle(lead, passages) };
