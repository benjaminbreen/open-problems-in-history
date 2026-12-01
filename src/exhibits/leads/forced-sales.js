import { esc, leadByline } from "../../render.js";
import { scans } from "./forced-sales-scans.js";

export const forcedSalesTitle = "Three paintings, two Nazi-era auctions";
export const forcedSalesDescription = "A Berlin tax file and a penciled note in a Munich auction catalogue identify former owners of paintings now in Minneapolis and at Harvard.";

const media = "/media/leads/forced-sales";

// Verified primary-source URLs — Minneapolis / Goldschmidt
const mia1Url = "https://collections.artsmia.org/art/1956";
const mia2Url = "https://collections.artsmia.org/art/1957";
const langeTitleUrl = "https://digi.ub.uni-heidelberg.de/diglit/lange1941_09_25/0005";
const langeLot14Url = "https://digi.ub.uni-heidelberg.de/diglit/lange1941_09_25/0013";
const langePlate15Url = "https://digi.ub.uni-heidelberg.de/diglit/lange1941_09_25/0058";
const blhaAccountUrl = "https://ofp.blha.de/rest/public/image?imageId=fRFUzxbgVkRyrsmR";
const blhaMinutesUrl = "https://ofp.blha.de/rest/public/image?imageId=iIprDQNNTYOyPbWa";
const blhaGoldschmidt1948Url = "https://ofp.blha.de/rest/public/image?imageId=MRNfBbiYfBzYiDJc";
const blhaRusche1950Url = "https://ofp.blha.de/rest/public/image?imageId=GUQJKZqdEyBqGKTH";
const blhaBerlinReplyUrl = "https://ofp.blha.de/rest/public/image?imageId=epwvFBLuOFpmroNU";
const blhaSecurity1931Url = "https://ofp.blha.de/rest/public/image?imageId=wHVzeGkUOAQmekZp";
const hamburgDocketUrl = "https://actapro-benutzung.hamburg.de/actaproweb/archive.xhtml?id=Vz++++++61936c64-b8a6-556e-97ec-76d6a8e539e5";
const luebbertWikiUrl = "https://de.wikipedia.org/wiki/Erich_L%C3%BCbbert";
const sommerswaldeCommonsUrl = "https://commons.wikimedia.org/wiki/File:20120408280DR_Sommerswalde_(Oberkr%C3%A4mer)_Schlo%C3%9F.jpg";

// Verified primary-source URLs — Harvard / Eugen Roos
const harvardKobellUrl = "https://harvardartmuseums.org/collections/object/222872";
const weinP39Url = "https://digi.ub.uni-heidelberg.de/diglit/weinmueller1937_05_28xx/0066";
const weinPlate8Url = "https://digi.ub.uni-heidelberg.de/diglit/weinmueller1937_05_28xx/0099";
const lostartRoos606806 = "https://www.lostart.de/en/found/object/river-landscape/606806";

// Search corpus and comparison records
const princetonMainardiUrl = "https://artmuseum.princeton.edu/collections/objects/32639";
const lostartMainardiUrl = "https://www.lostart.de/en/lost/object/madonna-child/308709";
const heidelbergSalesUrl = "https://www.ub.uni-heidelberg.de/Englisch/helios/fachinfo/www/kunst/digilit/artcommerce/index.html";
const mnr826Url = "https://pop.culture.gouv.fr/notice/mnr/MNR00826";
const mnr826PlateUrl = "https://digi.ub.uni-heidelberg.de/diglit/mandelbaum_kronthal1935_10_23/0026";
const mnr467Url = "https://pop.culture.gouv.fr/notice/mnr/MNR00467";
const mnr468Url = "https://pop.culture.gouv.fr/notice/mnr/MNR00468";
const cmaPotUrl = "https://www.clevelandart.org/art/2011.47";
const dhmPotUrl = "https://www.dhm.de/datenbank/linzdbv2/queryresult.php?single_obj=LI004091";
const smkLottoUrl = "https://open.smk.dk/en/artwork/image/KMS4855";
const dhmLottoUrl = "https://www.dhm.de/datenbank/linzdbv2/queryresult.php?single_obj=LI001321";
const dhmSchwabachUrl = "https://www.dhm.de/datenbank/linzdbv2/queryresult.php?single_obj=LI000083";
const schwabachLot90Url = "https://digi.ub.uni-heidelberg.de/diglit/mandelbaum_kronthal1936_04_01/0009";
const dhmSphinxUrl = "https://www.dhm.de/datenbank/linzdbv2/queryresult.php?single_obj=LI000205";
const sphinxLot208Url = "https://digi.ub.uni-heidelberg.de/diglit/flechtheim1933_03_11/0029";
const dhmBieUrl = "https://www.dhm.de/datenbank/goering/dhm_goering.php?seite=5&fld_0=RMG00232";

function facsimile(id, label, url, alt) {
  const { width, height, marks } = scans[id];
  const highlights = marks.map(([left, top, w, h]) =>
    `<span class="ink-mark" aria-hidden="true" style="left:${left}%;top:${top}%;width:${w}%;height:${h}%"></span>`).join("");
  return `<figure class="facsimile">
    <a href="${media}/${id}.webp" class="scan-zoom" data-caption="${esc(label)}" aria-label="Enlarge ${esc(label)}">
      <span class="scan-frame"><img src="${media}/${id}.webp" width="${width}" height="${height}" alt="${esc(alt)}" loading="lazy">${highlights}</span>
    </a>
    <figcaption><a href="${url}">${esc(label)}</a></figcaption>
  </figure>`;
}

function wipeCompare({ id, museumImage, plateImage, subject, museumLabel, plateLabel, museumUrl, plateUrl }) {
  const { width, height } = scans[museumImage];
  return `<figure class="wipe-figure" id="${id}">
    <div class="wipe-stage" data-wipe style="--split: 50%">
      <img class="wipe-base" src="${media}/${museumImage}.webp" width="${width}" height="${height}" alt="${esc(subject)}">
      <div class="wipe-overlay">
        <img src="${media}/${plateImage}.webp" width="${width}" height="${height}" alt="The same painting in the auction catalogue">
      </div>
      <div class="wipe-line" aria-hidden="true"><span class="wipe-knob">↔</span></div>
      <input class="wipe-range" type="range" min="0" max="100" value="50"
        aria-label="Compare the museum and auction photographs of ${esc(subject)}" aria-valuetext="50% museum photograph">
    </div>
    <figcaption><a href="${museumUrl}">${esc(museumLabel)}</a><a href="${plateUrl}">${esc(plateLabel)}</a></figcaption>
  </figure>`;
}

export function forcedSalesHTML() {
  return `<article class="leads-page forced-sales">
    <a class="back" href="/leads">← All leads</a>
    <header class="fs-mast">
      <h1 class="page-title">Three paintings, two <span class="nw">Nazi-era</span> auctions</h1>
      <p class="fs-deck">Under Nazi rule, German auction houses sold art seized from Jewish collectors alongside works from private sellers. The printed catalogues often omitted the owners’ names. A Berlin tax file and a handwritten note in a Munich catalogue identify two collectors whose paintings are now in Minneapolis and at Harvard.</p>
    </header>
    ${leadByline(
      [
        ["Gemini 4", "Matched museum photographs to auction catalogues and checked the museum records."],
        ["GPT-6.2 Astra / Codex", "Traced Goldschmidt’s postwar search in the Berlin tax files and Hamburg court records."],
      ],
      '<a href="#minneapolis">Minneapolis</a><a href="#harvard">Harvard</a><a href="#method">Search method</a><a href="#why-missed">Why text missed them</a><a href="#more-leads">Other paintings</a>',
    )}

    <section class="case-section" id="minneapolis">
      <h2>Jakob Goldschmidt’s garden views</h2>
      <p>In 1775 Paulus Constantijn la Fargue painted the same townhouse garden in The Hague from opposite ends. The Minneapolis Institute of Art bought both panels in 1973. Its online catalogue gives no earlier owner. In <a href="${langeLot14Url}">Hans W. Lange’s Berlin auction catalogue for 1941</a>, the two views share a page and a lot number, 14.</p>

      <div class="wipe-grid">
        ${wipeCompare({
          id: "compare-mia-1", museumImage: "mia-73-11-1", plateImage: "lange-1941-plate15-a-aligned",
          subject: "La Fargue’s view down the garden", museumLabel: "Minneapolis, 73.11.1", plateLabel: "Berlin, plate 15 (top)",
          museumUrl: mia1Url, plateUrl: langePlate15Url,
        })}
        ${wipeCompare({
          id: "compare-mia-2", museumImage: "mia-73-11-2", plateImage: "lange-1941-plate15-b-aligned",
          subject: "La Fargue’s view toward the house", museumLabel: "Minneapolis, 73.11.2", plateLabel: "Berlin, plate 15 (bottom)",
          museumUrl: mia2Url, plateUrl: langePlate15Url,
        })}
      </div>

      <p>On the title page, Lange identified the owner only as “J. G.”—<a href="https://www.smb.museum/en/whats-new/detail/restitution-madonna-lactans-statuette-returned-to-jakob-goldschmidts-heirs/">Jakob Goldschmidt</a>, a Berlin Jewish banker who had fled Germany in 1933. In 1941 the Nazi government stripped him of his citizenship, confiscated his remaining property, and had Berlin’s Moabit-West tax office auction off his collection.</p>
      <div class="harvard-evidence">
        <div class="ledger-note">
          <p>The tax office’s 1941 ledger lists both La Fargue garden views under Goldschmidt’s name, sold together for 5,400 Reichsmarks to “Dr. Lübbert, Sommerswalde”—the industrialist <a href="${luebbertWikiUrl}">Erich Lübbert</a>, who owned the Sommerswalde estate north of Berlin.</p>
          <p>After the war, Goldschmidt wrote from exile in New York trying to trace the buyers, and in 1950 his lawyer pursued Lübbert specifically for these two panels. Lübbert denied buying anything from Goldschmidt, though Berlin’s tax office checked the original 1941 minutes and confirmed him as the buyer.</p>
        </div>
        <figure class="facsimile">
          <a href="${media}/sommerswalde-estate.webp" class="scan-zoom" data-caption="Schloss Sommerswalde, Erich Lübbert’s estate north of Berlin (Photo: Jörg Blobelt, CC BY-SA 4.0)" aria-label="Enlarge Schloss Sommerswalde photograph">
            <span class="scan-frame"><img src="${media}/sommerswalde-estate.webp" width="840" height="551" alt="The white neoclassical manor house of Schloss Sommerswalde behind trees in Brandenburg" loading="lazy"></span>
          </a>
          <figcaption><a href="${sommerswaldeCommonsUrl}">Schloss Sommerswalde</a>, north of Berlin (Jörg Blobelt, CC BY-SA 4.0)</figcaption>
        </figure>
      </div>
      <p>Goldschmidt clearly owned both paintings when the Nazi state seized and auctioned them, yet Minneapolis’s online catalogue shows no owner before 1973. Two offline files could settle whether his heirs have a live claim today: the family’s <a href="${hamburgDocketUrl}">restitution file in Hamburg</a>—which may record whether they ever recovered the panels or reached a settlement—and the museum’s 1973 acquisition records, which could identify who sold them to Minneapolis.</p>

      <details class="extra-scans">
        <summary>Berlin sale records and correspondence</summary>
        <div class="facing-pages">
          ${facsimile("blha-account-crop", "Goldschmidt sale account, September 1941", blhaAccountUrl, "The account names La Fargue’s two Hague garden views and records their sale for 5,400 Reichsmarks.")}
          ${facsimile("blha-minutes-fol3", "Auction minutes, lot 14", blhaMinutesUrl, "The buyer column reads “Dr. Lübbert, Sommerswalde.”")}
          ${facsimile("blha-rusche-1950", "Otto Rusche’s letter, July 1950", blhaRusche1950Url, "Goldschmidt’s representative names the garden views and asks Berlin to check the buyer’s identity.")}
          ${facsimile("blha-berlin-reply-1950", "Berlin’s draft reply, August 1950", blhaBerlinReplyUrl, "Berlin re-checks the 1941 minutes, corrects a postwar clerical typo (“Sonnenwalde” → “Sommerswalde”), and confirms Dr. Lübbert.")}
        </div>
        <p class="source-note">A <a href="${blhaSecurity1931Url}">1931 bank collateral agreement</a> and <a href="${blhaGoldschmidt1948Url}">Goldschmidt’s 1948 letter from New York</a> are also digitized in the Berlin tax file. The printed <a href="${langeTitleUrl}">catalogue title page</a> and <a href="${langeLot14Url}">lot entry</a> are at Heidelberg.</p>
      </details>
    </section>

    <section class="case-section" id="harvard">
      <h2>Eugen Roos’s landscape</h2>
      <p>Harvard calls Ferdinand Kobell’s painting <i>Landscape with Travelers</i> (<code>BR61.17</code>). Its public catalogue lists no owner before 1959, when William J. Lennon of Montclair, New Jersey sold it to Harvard curator Charles L. Kuhn, who donated it to the Busch-Reisinger Museum two years later.</p>
      <p>Visual matching places the painting twenty-two years earlier in Nazi Germany, at an auction run by Adolf Weinmüller in Munich on May 28–29, 1937, where it sold as <a href="${weinP39Url}">lot 373</a>, <i>Abendsonne</i> (“Evening Sun”). Weinmüller had taken over the business of a Jewish competitor and turned his auction house into one of Munich’s main clearinghouses for liquidated Jewish collections. In his working copy of the catalogue, someone penciled “Roos” beside the first of five Kobell landscapes and drew ditto marks down the margin for the next four—including Harvard’s painting.</p>
      <div class="harvard-evidence">
        ${wipeCompare({
          id: "compare-harvard-1", museumImage: "harvard-br61-17", plateImage: "weinmueller-1937-plate8-aligned",
          subject: "Kobell’s landscape with a rider above a stream", museumLabel: "Harvard, BR61.17", plateLabel: "Munich, plate VIII",
          museumUrl: harvardKobellUrl, plateUrl: weinPlate8Url,
        })}
        <div class="ledger-note">
          <p>The seller was <strong>Eugen Roos</strong> (1870–1937), a Jewish shoe manufacturer from Speyer and Mannheim. Under Nazi pressure, his family’s factory—once one of Speyer’s largest employers—was forcibly “Aryanized” in 1935. Eugen died in 1937, the year his Kobell paintings went to auction; his younger brother August took his own life in Mannheim in 1942 to avoid deportation.</p>
          ${facsimile("weinmueller-1937-lot373-strip", "Weinmüller’s annotated catalogue, page 39", weinP39Url, "“Roos” and four ditto marks appear in the right margin. The facing ledger records the buyer of lot 373 as A 43.")}
        </div>
      </div>
      <p>Four of the five Kobell landscapes from that same pencil bracket went to the Nazi Party Chancellery in Munich, were recovered by Allied forces after the war, and ended up in the Bavarian State Painting Collections. In 2023, Bavaria’s provenance researchers formally listed all four in the <strong>German Lost Art Database</strong>—Germany’s national public registry for artworks suspected of having been stolen or sold under Nazi persecution, built so that heirs can locate their families’ property and claim restitution. (The <a href="${lostartRoos606806}">report for one of the landscapes</a> uses Bavaria’s standard cautious phrasing, marking the exact circumstances of loss formally “unresolved” pending heir research, but posting an artwork to Lost Art is how German museums flag an active restitution candidate.)</p>
      <p>Harvard’s painting came from the exact same pencil bracket at the exact same 1937 Munich sale, where an anonymous bidder coded <code>A 43</code> bought it for 2,200 Reichsmarks. A painting sold by a persecuted Jewish family through an Aryanized Munich auction house in 1937—whose four sibling paintings from the same lot group are already posted on Germany’s Lost Art registry—is a strong candidate for provenance review and potential restitution to the Roos heirs. Weinmüller’s surviving bidder register could put a name to <code>A 43</code>, and Kuhn’s papers at Harvard may show how the painting moved from wartime Munich to New Jersey by 1959.</p>
    </section>

    <section class="fs-method" id="method">
      <h2>How the visual search worked</h2>
      <p>Across five rounds, the search covered 37,600 paintings in museums and state custody, 27,231 illustrated lots from 743 catalogues in <a href="${heidelbergSalesUrl}">Heidelberg’s German Sales collection</a>, 2,276 ERR and wartime photographs of lost or looted works, and 7,370 photographs from the German Historical Museum’s <i>Sonderauftrag Linz</i> and Hermann Göring archives. Together the five rounds accounted for about 1.66 billion image comparisons, run locally on a laptop GPU at less than $1 in external API costs.</p>

      <h3>Finding candidates</h3>
      <p>We cropped the illustrations from the catalogue pages and converted the photographs to grayscale. To reduce the influence of frames and printed borders, we used DINOv2 to encode both the outer image and an inset crop, then combined and normalized the two vectors. Cosine similarity ranked the candidate photographs for each lot. In the final auction search we took the 15 nearest neighbors per lot and filtered by aspect ratio and a minimum cosine similarity of 0.55 before selecting pairs for geometric testing.</p>

      <h3>Testing the alignment</h3>
      <p>For each selected pair, LoFTR identified corresponding points in the two images. We kept correspondences with confidence of at least 0.50 and fitted a perspective transformation with a 2.5-pixel tolerance. The inlier count measures how many point pairs agree with that transformation. We then warped the auction photograph onto the museum image and calculated normalized cross-correlation (NCC) over the overlapping interior. A score near 1 means that light and dark areas fall in much the same places.</p>
      <div class="table-wrap match-results">
        <table class="leads-table">
          <caption>Measurements for the three paintings</caption>
          <thead><tr><th scope="col">Painting</th><th scope="col">Inliers / correspondences</th><th scope="col">Warped NCC</th></tr></thead>
          <tbody>
            <tr><th scope="row">La Fargue, garden view (73.11.1)</th><td>497 / 520</td><td>0.844</td></tr>
            <tr><th scope="row">La Fargue, house (73.11.2)</th><td>588 / 614</td><td>0.856</td></tr>
            <tr><th scope="row">Kobell, <i>Landscape with Travelers</i></th><td>644 / 674</td><td>0.931</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Copies and known matches</h3>
      <p>Pairs with at least 95 inliers and an NCC of 0.65 or higher went forward for visual review even when the image classifier rejected them. We inspected four regions of each candidate at full resolution. A Harvard copy after Palma Vecchio’s <i>La Bella</i> scored 0.793 against a photograph of a painting looted from the Rothschild collection. The inscription on the parapet and the folds of a sleeve differed. A Munich portrait by Rotari scored 0.767, but the sitter wore a single rose where the auction photograph showed a cluster.</p>
      <p>For surviving matches we checked the original lot description, dimensions, consignor lists and handwritten annotations against the museum’s public record and the German Lost Art database. At Princeton, the collections API returned an empty provenance field for a Madonna by Sebastiano Mainardi. The <a href="${princetonMainardiUrl}">museum’s own page</a> already documented the 1935 Galerie van Diemen sale that the image search had found, and <a href="${lostartMainardiUrl}">Lost Art</a> recorded the restitution.</p>
      <p>The search recovered more than 70 previously documented matches across six countries, including 27 paintings in the Bavarian collections, Harvard’s Van Gogh self-portrait (confiscated as “degenerate art”), and 11 out of 11 exact matches in the final sweep of Hitler’s Linz and Göring archives against newly added U.S. museum holdings. Among the 773 Detroit Institute of Arts paintings in the search, we found no auction or looting record absent from the museum’s published provenance. Coverage varied by collection and by which works the auctioneers chose to illustrate, so these counts cannot give an overall detection rate.</p>
    </section>

    <section class="fs-method" id="why-missed">
      <h2>Why eighty years of manual research missed these</h2>
      <p>For eight decades, provenance research has depended on text: artist names, titles, dimensions, auction houses, and owner inventories. Under Nazi rule, almost every one of those strings was abbreviated, re-attributed, or stripped away, and after 1945 the surviving documentation was split across separate national databases that do not share image indexes. Visual matching ignores broken labels altogether. Two structural blind spots surfaced repeatedly in our runs—and point directly to how this work can be continued.</p>

      <h3>1. Broken paperwork and the wrong auction house</h3>
      <p>In France’s official <a href="${mnr826Url}">Rose Valland restitution database</a>, <i>Concert</i> (after Ambrosius Benson, held by the Louvre and deposited at the Château royal de Blois as <code>MNR 826</code>; wartime <code>Linz 1726</code> / <code>Munich CCP 4264</code>) is explicitly marked as having an incomplete 1933–1945 history. The French entry tentatively cites Berlin auctioneer Paul Graupe in 1935. Any researcher searching Graupe’s 1935 catalogues hits a dead end.</p>
      <div class="harvard-evidence">
        ${wipeCompare({
          id: "compare-mnr-826", museumImage: "mnr-826", plateImage: "mnr-826-aligned",
          subject: "Concert after Ambrosius Benson, MNR 826", museumLabel: "Louvre / Blois, MNR 826", plateLabel: "Mandelbaum & Kronthal, 1935, plate 4",
          museumUrl: mnr826Url, plateUrl: mnr826PlateUrl,
        })}
        <div class="ledger-note">
          <p>Visual search located the actual sale in seconds: <a href="${mnr826PlateUrl}">Dr. Ernst Mandelbaum &amp; Peter Paul Kronthal, Berlin, October 23, 1935, lot 193</a>. There the panel was catalogued anonymously as <i>Vlämische Schule, 16. Jhdt.: Gastmahlsszene</i> (“Flemish School, 16th century: Banquet Scene,” 90 × 108 cm).</p>
          <p>Because both the auction house and the artist’s name differed from the postwar French dossier, no keyword search could have bridged them. Re-anchoring the painting to the real 1935 sale lets French provenance researchers consult annotated Berlin copies for the pre-1941 seller.</p>
        </div>
      </div>

      <h3>2. Siloed national databases and sanitized museum catalogues</h3>
      <p>Even when an archival link already exists in one country, it often sits unseen in another. Two portraits by Michiel Jansz. van Mierevelt in French state custody—<a href="${mnr467Url}"><code>MNR 467</code></a> and <a href="${mnr468Url}"><code>MNR 468</code></a>, allocated to the Louvre and deposited in Carcassonne (<code>Linz 3613</code> and <code>3614</code>)—have had an active Jewish heir search request on Germany’s Lost Art database (<a href="https://www.lostart.de/en/lost/object/pair-portrait-counterparts/453888"><code>LostArt-ID 453888</code></a>, filed in June 2012 for the estate of Philipp Brünell) for fourteen years. France’s Rose Valland database still does not link either portrait to the German filing. The same nine-year silo separates an unrecovered Göring painting looted in the Paris <i>Möbelaktion</i> (<a href="${dhmBieUrl}"><code>RMG00232</code></a>, code <code>MA-B 111</code>) from the family claim filed in 2017 (<a href="https://www.lostart.de/en/lost/object/dutch-landscape/568373"><code>LostArt-ID 568373</code></a>).</p>
      <p>In public museum catalogues, meanwhile, multi-decade black holes persist even for paintings that <em>were</em> restituted after the war. Sweeping Hitler’s <i>Sonderauftrag Linz</i> photographs against open museum collections turned up live public records that skip over the entire Nazi era:</p>
      <div class="wipe-grid">
        ${wipeCompare({
          id: "compare-cma-2011-47", museumImage: "cma-2011-47", plateImage: "cma-2011-47-aligned",
          subject: "Hendrik Gerritsz. Pot, Portrait of a Woman with a Dog", museumLabel: "Cleveland, 2011.47", plateLabel: "DHM Linz Album, LI004091",
          museumUrl: cmaPotUrl, plateUrl: dhmPotUrl,
        })}
        ${wipeCompare({
          id: "compare-smk-kms4855", museumImage: "smk-kms4855", plateImage: "smk-kms4855-aligned",
          subject: "Lorenzo Lotto, Portrait of a Man", museumLabel: "Copenhagen (SMK), KMS4855", plateLabel: "DHM Linz 1314, LI001321",
          museumUrl: smkLottoUrl, plateUrl: dhmLottoUrl,
        })}
      </div>
      <p>At the <a href="${cmaPotUrl}">Cleveland Museum of Art (<code>2011.47</code>)</a>, the online provenance for Hendrik Gerritsz. Pot’s <i>Portrait of a Woman with a Dog</i> jumps directly from Prince Paul Demidoff (1839–1885) to a Maine antiques dealer who sold it in 1959—a 74-year gap that omits Baron Louis von Rothschild (Vienna, inventory <code>LR 24</code>), the 1938 Gestapo confiscation, Hitler’s Linz Album (<a href="${dhmPotUrl}"><code>LI004091</code></a>), and Munich Collecting Point <code>4028</code>. (Scholarly records note its return to Austria in May 1946; Rothschild resettled in Vermont until his death in 1955, so postwar restitution before its 1959 Maine appearance is plausible, yet the museum’s own public catalogue omits the entire wartime history.)</p>
      <p>At Denmark’s national gallery, <a href="${smkLottoUrl}">Statens Museum for Kunst (<code>KMS4855</code>)</a>, the public record for Lorenzo Lotto’s <i>Portrait of a Man</i> jumps from Berlin in 1925 to a 1954 purchase from Hague dealer G. Cramer, quoting Cramer’s evasive letter claiming it came from Julius Böhler through “one of these gentlemen”—erasing its 1940 sale by the Dutch-Jewish dealers Nathan and Benjamin Katz in Dieren, Hitler’s <i>Sonderauftrag Linz</i> (<a href="${dhmLottoUrl}"><code>Linz 1314</code></a>), and Munich CCP <code>4378</code>.</p>

      <h3>How to continue this work</h3>
      <p>Because the matching pipeline runs on open weights and consumer hardware, the bottleneck is no longer computation—it is image access and archival follow-through. Four concrete steps would extend these results immediately:</p>
      <ol class="method-next">
        <li><strong>Cross-link national restitution databases by image.</strong> Indexing France’s Rose Valland MNR, the Dutch NK holdings, Germany’s federal provenance portal (KVdB) and DHM Linz/Göring archives, the ERR Jeu de Paume cards, and <code>LostArt.de</code> in one visual search would close multi-year silos like <code>MNR 467/468</code> and <code>MA-B 111</code> automatically, without depending on matching attributions or spellings.</li>
        <li><strong>Run visual sweeps on Hitler’s own “unknown-owner” federal holdings.</strong> In our fifth round, matching 4,741 Linz and Göring paintings still tagged <code>Vorbesitzer: keine Angaben</code> (“previous owner: no information”) against Heidelberg’s 1933–1945 auction plates immediately traced paintings still owned today by the Federal Republic of Germany—including Alfred Friedländer’s <i>Einquartierung</i> (<a href="${dhmSchwabachUrl}"><code>LI000083</code></a>, traced to <a href="${schwabachLot90Url}">lot 90</a> of the April 1936 estate sale of Berlin banker H. Schwabach, with handwritten hammer price 420 RM) and Franz von Stuck’s <i>Die Sphinx</i> (<a href="${dhmSphinxUrl}"><code>LI000205</code></a>, on loan to Hessisches Landesmuseum Darmstadt, matched down to the natural marble veining in its frame to <a href="${sphinxLot208Url}">lot 208</a> of Flechtheim, Helbing, and Paffrath’s March 11, 1933 auction).</li>
        <li><strong>Open bulk image access at regional U.S. and European museums.</strong> Many major collections still lack CC0 bulk manifests or place anti-bot walls in front of object pages; exposing standard IIIF image lists lets researchers verify tens of thousands of holdings offline without touching museum servers repeatedly.</li>
        <li><strong>Pair visual matches with annotated working copies and tax archives.</strong> Image matching only answers <em>which</em> catalogue and lot number to open. Establishing duress and locating heirs still depends on historians reading digitized auctioneer <i>Handexemplare</i>, consignor code books, and state confiscation files such as Brandenburg’s <code>OFP</code> tax archive.</li>
      </ol>
    </section>
    <section class="fs-appendix" id="more-leads">
      <h2>Other paintings in the records</h2>
      <p>The search also turned up earlier auction appearances for five paintings and two family searches that other databases omit. The catalogue entries below identify the works. Several sellers appear only under a code.</p>
      <div class="table-wrap">
        <table class="leads-table">
          <thead>
            <tr>
              <th>Painting</th>
              <th>Public record gap</th>
              <th>Auction or family record</th>
              <th>Next archival check</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Louvre / Blois, <code>MNR 826</code></strong><br>After Ambrosius Benson, <i>Concert</i> (<code>Linz 1726</code>)</td>
              <td>France’s Sept. 2026 Rose Valland database marks 1933–45 incomplete and tentatively names Paul Graupe as the auctioneer.</td>
              <td><a href="https://digi.ub.uni-heidelberg.de/diglit/mandelbaum_kronthal1935_10_23/0026">Mandelbaum &amp; Kronthal, Berlin, Oct. 23, 1935, lot 193</a> (catalogued as 16th-century Flemish).</td>
              <td>Check annotated Berlin copies for the pre-1941 consignor before Gustav Rochlitz and Maria Almas-Dietrich.</td>
            </tr>
            <tr>
              <td><strong>Harvard Fogg, <a href="https://www.harvardartmuseums.org/collections/object/228079"><code>1966.146</code></a></strong><br>Aert van der Neer, <i>River Landscape at Sunset</i></td>
              <td>No public provenance listed (bequest of Edwin H. Abbot, 1966).</td>
              <td><a href="https://digi.ub.uni-heidelberg.de/diglit/lange1941_05_19a/0032">Hans W. Lange, Berlin, May 19, 1941, lot 17</a>. The catalogue gives the seller as “F. Sch., Berlin.”</td>
              <td>Identify the consignor in a marked copy of Lange’s May 19, 1941 catalogue.</td>
            </tr>
            <tr>
              <td><strong>Pinakothek Munich, <a href="https://www.sammlung.pinakothek.de/de/artwork/ApL860R4N2/ferdinand-august-michael-fellner-1799/frauengruppe-in-landschaft-hst-144"><code>HST 144</code></a></strong><br>F. A. Fellner (?), <i>Frauengruppe in Landschaft</i></td>
              <td>Listed as an unidentified deposit left before 1954 at Munich’s Arcisstraße 10 (former Führerbau / CCP).</td>
              <td><a href="https://digi.ub.uni-heidelberg.de/diglit/hahn1938_04_05/0073">Heinrich Hahn, Frankfurt, April 5, 1938, lot 37</a>, under consignor code <code>(764)</code>.</td>
              <td>Look up consignor code <code>(764)</code> in Hahn’s Frankfurt auction archives.</td>
            </tr>
            <tr>
              <td><strong>Pinakothek Munich, <a href="https://www.sammlung.pinakothek.de/de/artwork/bwx0B7nGm8/barend-cornelis-koekkoek-1803/kuhherde-mit-hirt-in-einer-landschaft-12919"><code>12919</code></a></strong><br>B. C. Koekkoek, <i>Kuhherde mit Hirt</i></td>
              <td>Provenance marked “whereabouts unknown” before Maria Almas-Dietrich sold it to Martin Bormann in Aug. 1943.</td>
              <td>Math. Lempertz, Cologne, <a href="https://digi.ub.uni-heidelberg.de/diglit/lempertz1942_12_01/0068">Dec. 1, 1942, Lot 685</a> (code <code>Pb</code>) and <a href="https://digi.ub.uni-heidelberg.de/diglit/lempertz1943_06_02/0053">June 2–3, 1943, lot 184</a>, ten weeks before the sale to Bormann.</td>
              <td>Decode Lempertz consignor code <code>Pb</code> in Cologne auction records.</td>
            </tr>
            <tr>
              <td><strong>Pinakothek Munich, <a href="https://www.sammlung.pinakothek.de/de/artwork/jWLpa6yGKY/el-greco-domenikos-theotokopoulos-1541/die-hl-veronika-mit-dem-schweisstuch-11963"><code>11963</code></a></strong><br>El Greco School, <i>St. Veronica</i></td>
              <td>Public record notes only a 1953 purchase from a Swiss private collection.</td>
              <td><a href="https://digi.ub.uni-heidelberg.de/diglit/dorotheum1940_05_20/0070">Dorotheum, Vienna, May 20, 1940, Lot 72</a> (Spanish School, 17th c.).</td>
              <td>Check Dorotheum Vienna wartime consignment books for Lot 72.</td>
            </tr>
            <tr>
              <td><strong>Family search requests</strong><br>Louvre <code>MNR 467/468</code> &amp; unrecovered <code>ERR MA-B 111</code></td>
              <td>Existing heir search requests on LostArt.de have gone unlinked in France’s Rose Valland database (14 years) and the ERR database (9 years).</td>
              <td><a href="https://www.lostart.de/en/lost/object/pair-portrait-counterparts/453888">LostArt-ID 453888</a> (Philipp Brünell for MNR 467/468) and <a href="https://www.lostart.de/en/lost/object/dutch-landscape/568373">LostArt-ID 568373</a> (Ball brothers for ERR MA-B 111).</td>
              <td>Compare the family filings with the French and ERR object records.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <dialog class="fs-viewer" aria-labelledby="fs-viewer-title">
      <header>
        <h2 id="fs-viewer-title"></h2>
        <button type="button" class="viewer-close" aria-label="Close enlarged image">Close ×</button>
      </header>
      <div class="viewer-body" tabindex="0" role="region" aria-label="Enlarged archival image"></div>
      <div class="viewer-tools">
        <button type="button" class="magnify" aria-pressed="false">Magnify</button>
        <label><input type="checkbox" id="fs-highlights" checked> Highlights</label>
        <a class="viewer-source" href="#minneapolis">Original document ↗</a>
      </div>
    </dialog>
  </article>`;
}
