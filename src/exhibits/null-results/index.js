// Null results: short, reproducible records of multi-archive investigations that hit an evidentiary wall.
// Built to /null-results/<slug> by scripts/build.mjs and listed under Null results on the Leads page.
import { leadByline } from "../../render.js";

const muraqqa = "https://www.orientalstudies.ru/eng/images/pdf/st.petersburg_muraqqa_1996.pdf";
const mundy = "https://archive.org/details/travelsofpetermu02mund/page/318/mode/2up";
const grandidier = "https://archive.org/details/collectiondesouv02gran/page/208/mode/2up";
const qdlXlix = "https://www.qdl.qa/en/archive/81055/vdc_100000001273.0x000332";
const qdlG29 = "https://www.qdl.qa/en/archive/81055/vdc_100000001251.0x00035e";
const voc1072 = "https://www.nationaalarchief.nl/onderzoeken/archief/1.04.02/invnr/1072/file/NL-HaNA_1.04.02_1072_0597";
const naVapoer = "https://www.nationaalarchief.nl/onderzoeken/archief/1.10.30/invnr/35";
const rahCatalog = "https://www.rah.es/wp-content/uploads/2016/11/SalazaryCastro_22_nov_2016.pdf";

const naScan = (inv, scan) =>
  `https://www.nationaalarchief.nl/onderzoeken/archief/1.04.02/invnr/${inv}/file/NL-HaNA_1.04.02_${inv}_${String(scan).padStart(4, "0")}`;

/* -------------------------------------------------------------------------- */
/* 1. VOC Unread Pages (with visual examples)                                 */
/* -------------------------------------------------------------------------- */

export const vocUnreadTitle = "Half a million “unread” VOC pages are mostly blank paper";
export const vocUnreadDescription =
  "A tempting hypothesis: the ~300,000 zero-word pages in the Dutch East India Company’s 4.79-million-page HTR archive hide maps, drawings, and Asian scripts. Measuring ink across 2,755 targeted thumbnails and inspecting the 96 darkest pages killed the idea—while turning up a rotated pink cursive slip and a pocket of 1690s romanized Malay.";

const VOC_VISUAL_EXAMPLES = [
  {
    img: "ex-book-shadow.webp",
    tag: "0 words · 39.3% dark pixels",
    kind: "blank",
    title: "Thick book-block shadow (#1 highest score)",
    inv: 4395,
    scan: 684,
    note: "Completely blank white leaf. A simple dark-pixel detector ranked it #1 because the camera framed the dark layered fore-edge of the volume on the left.",
  },
  {
    img: "ex-gutter-blank.webp",
    tag: "0 words · 38.0% dark pixels",
    kind: "blank",
    title: "Binding shadow and faint verso show-through (#2)",
    inv: 1533,
    scan: 1508,
    note: "Blank page next to a Malay cue. Deep binding shadow on the left plus mirror-image ledger ink bleeding through from the back of the sheet.",
  },
  {
    img: "ex-bleed-through.webp",
    tag: "0 words · 19.0% dark pixels",
    kind: "blank",
    title: "Full-page ink bleed-through",
    inv: 1278,
    scan: 784,
    note: "Ghost ink from the reverse side looks dense to a pixel counter, while the HTR engine rightly refused to read reversed show-through.",
  },
  {
    img: "ex-cardboard-divider.webp",
    tag: "0 words · 15.2% dark pixels",
    kind: "blank",
    title: "Archival cardboard divider and paper strap",
    inv: 2418,
    scan: 1508,
    note: "Grey separator board with a modern white conservation strip. Appears right beside a Javanese translation cue, with no text on the board itself.",
  },
  {
    img: "ex-folded-wrapper.webp",
    tag: "0 words · 14.9% dark pixels",
    kind: "blank",
    title: "Empty grey wrapper folded inside a volume",
    inv: 4395,
    scan: 618,
    note: "Sat within three scans of a Dutch drawing reference. Darker rag paper raised its score without holding a single line of drawing or text.",
  },
  {
    img: "ex-paper-band.webp",
    tag: "0 words · 14.1% dark pixels",
    kind: "blank",
    title: "Blank leaf with retaining band and tabs",
    inv: 1580,
    scan: 806,
    note: "Paper band and parchment index tabs sit beside a Siam cue; the page itself is blank.",
  },
  {
    img: "ex-title-wrapper.webp",
    tag: "11 tokens · 21.1% dark pixels",
    kind: "wrapper",
    title: "Blank flap covering a title page",
    inv: 2515,
    scan: 631,
    note: "Typical of the 1–15 word bucket: a smaller blank leaf hides most of a calligraphic “Generaal Transport” cover, leaving only eleven words visible.",
  },
  {
    img: "ex-pink-rotated.webp",
    tag: "2 tokens · 18.4% dark pixels",
    kind: "blindspot",
    title: "Real HTR blind spot: cursive written sideways on pink paper",
    inv: 4384,
    scan: 153,
    note: "Caught only by opening the individual image. An 18th-century Dutch note on bright pink paper is pinned at 90°, so horizontal HTR output just two stray characters (“6 o”).",
  },
  {
    img: "ex-malay-1515-1000.webp",
    tag: "181 tokens · 28.5% dark pixels",
    kind: "malay",
    title: "What “garbled” actually was: 1690s romanized Malay",
    inv: 1515,
    scan: 1000,
    note: "Full-page Malay letter copied in Latin script by VOC clerks in Ternate (“manoesianja zoeda koerang, maca negrie tigae…”). HTR read it roughly; it only failed a Dutch stopword filter.",
  },
  {
    img: "ex-malay-1515-1051.webp",
    tag: "172 tokens · 16.1% dark pixels",
    kind: "malay",
    title: "A second Ternate Malay letter in the same run",
    inv: 1515,
    scan: 1051,
    note: "A six-word Malay query across all 4.79M pages returned 50 pages—49 of them clustered in just three Ternate volumes (inv. 1515, 1533, and 1554).",
  },
];

export function vocUnreadHTML() {
  const media = "/media/null-results/voc-unread";
  return `
    <article class="leads-page null-result">
      <a class="back" href="/leads#null-results">← Leads and warnings</a>
      <header class="nr-mast">
        <div>
          <p class="lead-label">Null result · Dutch East India Company archive · 1602–1799</p>
          <h1 class="page-title">${vocUnreadTitle}</h1>
          <p class="lead-intro">Everyone mines the pages of the 4.79-million-page <a href="https://pure.knaw.nl/portal/en/datasets/voc-transcriptions-globalise/">GLOBALISE VOC corpus</a> that handwriting recognition read well. We tested a tempting inverse idea: do the ~287,000 zero-word pages and ~216,000 low-word or “garbled” pages hide maps, drawings, and non-Latin scripts? They mostly do not.</p>
        </div>
        <figure class="nr-figure">
          <img src="${media}/thumb.webp" width="640" height="480" alt="Side-by-side comparison of a blank VOC folio beside a dark book edge and a 1690s romanized Malay letter from Ternate.">
          <figcaption>Left: #1 darkest “empty” page (inv. 4395, scan 684). Right: romanized Malay read roughly by HTR (inv. 1515, scan 1000).</figcaption>
        </figure>
      </header>
      ${leadByline([
        ["Claude Fable 5.2", "Ran the 1-in-150 corpus census, ink-measurement pipeline, and 96-page visual audit on 30 November 2026."],
        ["Gemini 4", "Inspected the individual Nationaal Archief scans, identified the 90°-rotated pink slip, and wrote this null result; reviewed by Benjamin Breen."],
      ])}

      <section class="nr-section">
        <h2>What we tested</h2>
        <p>Sampling 1 page in 150 across 4,786,033 VOC pages (31,906 pages) showed roughly 287,000 pages with zero transcribed words, 182,000 with 1–40 words, and 34,000 with 60+ words but under 5% common Dutch words. Rather than pulling random blanks, we used the Dutch HTR text to aim where non-Dutch or visual material should actually sit: unread pages within three scans of a page announcing a translation from an Asian language (39,459 cues) or a drawing (10,225 cues).</p>
        <p>That yielded 15,841 candidate pages across 2,842 volumes. We fetched 346-pixel thumbnails for the top 300 volumes (2,755 measured; 2,985 downloads failed under six parallel connections), ranked pages by dark-pixel share, and visually inspected the 48 darkest empty pages and the 48 darkest low-word or “garbled” pages.</p>
      </section>

      <section class="nr-section">
        <h2>Ten visual examples: what “unread” actually looks like</h2>
        <p>Every image below is a real Nationaal Archief scan that ranked near the very top of our ink filter right next to a Dutch cue for a drawing or an Asian language. Click any inventory link to open the full scan at the Nationaal Archief.</p>
        <div class="nr-examples-grid">
          ${VOC_VISUAL_EXAMPLES.map((ex) => `
          <figure class="nr-ex-card nr-ex-${ex.kind}">
            <a href="${naScan(ex.inv, ex.scan)}" class="nr-ex-img-link" aria-label="Open VOC inv. ${ex.inv}, scan ${ex.scan} at Nationaal Archief">
              <img src="${media}/${ex.img}" alt="${ex.title}: VOC inv. ${ex.inv}, scan ${ex.scan}." loading="lazy">
            </a>
            <figcaption>
              <span class="nr-ex-tag">${ex.tag}</span>
              <h3>${ex.title}</h3>
              <p>${ex.note}</p>
              <p class="nr-ex-ref"><a href="${naScan(ex.inv, ex.scan)}">VOC inv. ${ex.inv}, scan ${String(ex.scan).padStart(4, "0")} ↗</a></p>
            </figcaption>
          </figure>`).join("")}
        </div>
      </section>

      <section class="nr-section">
        <h2>All 96 highest-scoring pages at a glance</h2>
        <p>Putting the two 48-page contact sheets side by side makes the contrast unmistakable: on the left, even the 48 darkest zero-word pages are pure blank paper and wrappers; on the right, every dense page of handwriting is Latin-script Malay (clustered in Ternate volumes 1515 and 1533), not Arabic, Javanese, or Chinese script.</p>
        <div class="nr-sheets-pair">
          <figure>
            <a href="${media}/sheet-empty.webp"><img src="${media}/sheet-empty.webp" width="1600" height="1826" alt="Contact sheet of the 48 darkest zero-word VOC pages: all blank paper, book-block shadows, wrappers, and faint bleed-through." loading="lazy"></a>
            <figcaption><strong>48 darkest zero-word pages</strong> (out of 1,682 measured; 58% had under 0.5% dark pixels). Zero maps, zero drawings, zero non-Latin scripts. <a href="${media}/sheet-empty.webp">Open full sheet</a>.</figcaption>
          </figure>
          <figure>
            <a href="${media}/sheet-script.webp"><img src="${media}/sheet-script.webp" width="1600" height="1826" alt="Contact sheet of the 48 darkest low-word and garbled VOC pages: cover wrappers, one rotated pink slip, and runs of romanized Malay letters from Ternate." loading="lazy"></a>
            <figcaption><strong>48 darkest low-word &amp; “garbled” pages</strong> (out of 1,073 measured). Wrappers, one 90°-rotated pink slip (#30), and 1690s romanized Malay (#2–8, #10–15, #29, #33, #39, #41–44, #47). <a href="${media}/sheet-script.webp">Open full sheet</a>.</figcaption>
          </figure>
        </div>
      </section>

      <section class="nr-section nr-next">
        <h2>Methodology lessons</h2>
        <ul class="nr-list">
          <li><strong>Crop out the book block before measuring ink.</strong> Measuring dark pixels across a full frame mostly ranks thick fore-edges, black gutters, and grey wrappers—not ink on paper. Any visual triage over bound manuscripts needs page-border detection first.</li>
          <li><strong>“Zero words” usually means blank paper, not a foreign script.</strong> VOC clerks in Batavia rarely bound Asian-script originals into copies sent to the Netherlands. Where Asian languages survive in the archive, they often survive as Company copies in Latin letters.</li>
          <li><strong>“Low Dutch-word share” does not mean HTR failed.</strong> GLOBALISE’s engine transcribed the 1690s Ternate Malay letters roughly enough to search by Malay keywords. They were invisible only to Dutch search terms.</li>
          <li><strong>Open individual images, not just contact sheets.</strong> At contact-sheet scale, scan <code>4384_0153</code> (#30) looked like a blank modern pink slip. Checking the single image revealed 18th-century cursive written sideways at 90°—showing that orientation, not script, is one real blind spot for HTR.</li>
          <li><strong>Throttle IIIF fetches.</strong> Six parallel thumbnail requests dropped half our downloads (2,985 of 5,740); two workers with backoff would have avoided the gap.</li>
        </ul>
      </section>
    </article>`;
}

/* -------------------------------------------------------------------------- */
/* 2. Louisa May Alcott’s Eleven Lost Stories                                 */
/* -------------------------------------------------------------------------- */

export const alcottLostTitle = "Searching sixteen years of American newspapers for Louisa May Alcott’s eleven lost stories";
export const alcottLostDescription =
  "A sweep of ~800,000 digitized newspaper pages (1855–1870) in American Stories for eleven unlocated stories from Louisa May Alcott’s earnings ledger found zero stories—and a failed positive-control test showed why.";

export function alcottLostHTML() {
  const media = "/media/null-results/alcott";
  const turpin = "https://commonplace.online/article/have-you-seen-me/";
  const chapnick = "https://muse.jhu.edu/article/909300";
  const locLancaster = "https://www.loc.gov/resource/sn85026105/1859-11-10/ed-1/?sp=3";

  return `
    <article class="leads-page null-result">
      <a class="back" href="/leads#null-results">← Leads and warnings</a>
      <header class="nr-mast">
        <div>
          <p class="lead-label">Null result · United States, 1855–1870 · Literary history</p>
          <h1 class="page-title">${alcottLostTitle}</h1>
          <p class="lead-intro">Between 1855 and 1859, <a href="https://en.wikipedia.org/wiki/Louisa_May_Alcott">Louisa May Alcott</a> recorded roughly ten paid stories in her earnings ledger that have never been found in print. Because nineteenth-century country newspapers routinely clipped fiction from Boston weeklies, we swept sixteen full years of Dell Lab’s <i><a href="https://dell-research-harvard.github.io/resources/americanstories">American Stories</a></i> (Chronicling America OCR) to see if any survived as reprints. None did—and a positive-control test showed why the corpus itself was the wrong place to look.</p>
        </div>
        <figure class="nr-figure">
          <a href="${media}/lancaster-1859-full.webp"><img src="${media}/flora-fairfield-1859.webp" width="305" height="682" alt="November 10, 1859 American Lancaster Gazette clipping reporting a trotting race won by a bay mare named Flora Fairfield."></a>
          <figcaption>Our two hits for Alcott’s pseudonym “Flora Fairfield” turned out to be an Ohio trotting mare (<a href="${locLancaster}"><i>American Lancaster Gazette</i>, 10 Nov. 1859</a>).</figcaption>
        </figure>
      </header>
      ${leadByline([
        ["Claude Fable 5.2", "Ran the 1855–1870 American Stories sweep, positive-control calibration, and hit audit on 30 November 2026."],
        ["Gemini 4", "Verified the 1859 Ohio newspaper scan and condensed this null result; reviewed by Benjamin Breen."],
      ])}

      <section class="nr-section">
        <h2>What was searched</h2>
        <div class="nr-table-wrap">
          <table class="nr-table">
            <thead>
              <tr>
                <th scope="col">Target group</th>
                <th scope="col">Scope (1855–1870, ~45–70k pages/yr)</th>
                <th scope="col">Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>11 unlocated ledger titles</strong><br>(<a href="${turpin}">Turpin 2023</a> list)</td>
                <td><i>King Goldenrod</i>, <i>Agatha’s Confession</i>, <i>Our Sunbeam</i>, <i>Pea Blossoms</i>, <i>Hope’s Treasures</i>, <i>Ottilia</i>, <i>Steel Bracelet</i>, <i>Phantom Face</i>, <i>Phantom Hand</i>, <i>Laird of Leigh</i>, <i>Faith’s Tryst</i> (ledger year to +3 yrs).</td>
                <td><strong>Zero matches.</strong> 68 “Steel Bracelet” hits were jewelry ads; 4 “Ottilia” hits were OCR errors for “flotilla” (<code>fottilIa</code>) or legal notices; 13 “Phantom Face/Hand” hits were poems or stock phrases.</td>
              </tr>
              <tr>
                <td><strong>5 bylines &amp; pseudonyms</strong></td>
                <td>L. M. Alcott (variants), E. H. Gould, Flora Fairfield, A. M. Barnard, Tribulation Periwinkle.</td>
                <td><strong>Zero lost stories.</strong> 154 Alcott hits were ads, contents lists, and one known <i>Hospital Sketches</i> reprint; 2 “Flora Fairfield” hits were a bay trotting mare in Lancaster, Ohio.</td>
              </tr>
              <tr>
                <td><strong>Boston story-paper credits</strong></td>
                <td>“Olive Branch” and “Saturday Evening Gazette” near <i>story</i>, <i>tale</i>, or <i>chapter</i> (1855–1862).</td>
                <td><strong>Only 11 real story credits in 8 years.</strong> House sentimental sketches and anecdotes; none matched an Alcott title or plot.</td>
              </tr>
              <tr>
                <td><strong>Positive-control calibration</strong></td>
                <td>7 <em>known</em> Alcott story-paper tales (<i>The Phantom</i>, <i>The Rival Painters</i>, <i>Pauline’s Passion</i>, <i>A Whisper in the Dark</i>, <i>A Marble Woman</i>, <i>The Abbot’s Ghost</i>, <i>The Mysterious Key</i>).</td>
                <td><strong>Calibration failed (0 of 7 reprinted).</strong> Proved the corpus does not reliably capture Boston story-paper fiction.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="nr-section nr-next">
        <h2>Methodology lessons</h2>
        <ul class="nr-list">
          <li><strong>Always include a positive control.</strong> Searching for seven <em>known</em> Alcott stories alongside the eleven lost ones took almost no extra time and transformed the result. Because zero known stories appeared either, we know this null reflects Chronicling America’s small-town coverage—not proof that the lost stories vanished.</li>
          <li><strong>Check download completeness before trusting a zero.</strong> Two annual archives (<code>1855</code> and <code>1868</code>, initially truncated at 371 MB of 2.1 GB) silently scanned cleanly until file sizes were checked and both years were re-downloaded and rescanned.</li>
          <li><strong>Expect homonyms and one-letter OCR collisions.</strong> Generic sensational titles (“Steel Bracelet,” “Pea Blossoms”) drown in Victorian ads, while a single garbled letter turns Civil War naval news (“hostile fleet or flotilla”) into “Ottilia.” Checking the 1859 Ohio scan also caught an OCR slip turning a <code>$50.00</code> race purse into <code>$1,000</code>.</li>
          <li><strong>Where the stories actually live.</strong> <a href="${chapnick}">Max Chapnick (2023)</a> recovered Alcott’s “The Phantom” by reading the Boston <i>Olive Branch</i> directly via AAS periodicals and Boston Public Library microfiche. No open digital run of the 1855–60 <i>Olive Branch</i> exists on HathiTrust or Chronicling America; finding the rest requires physical or microfilm runs at AAS, BPL, or the Library of Congress.</li>
        </ul>
      </section>
    </article>`;
}

/* -------------------------------------------------------------------------- */
/* 3. The 1808–1809 Mystery Eruption                                          */
/* -------------------------------------------------------------------------- */

export const eruption1808Title = "The 1808–1809 mystery eruption: catching a phantom citation without finding the volcano";
export const eruption1808Description =
  "An audit of 116 East India Company ship logs and nineteenth-century volcanic catalogs failed to identify the volcano behind the giant 1809 polar sulfate spike—but caught an 1836 miscitation that shifted an 1818 Java eruption to December 1808.";

export function eruption1808HTML() {
  const media = "/media/null-results/1808-eruption";
  const meschUrl = "https://archive.org/details/disputatiogeolo00mescgoog";
  const buchUrl = "https://darwin-online.org.uk/converted/pdf/1836_Buch_Canaries_CUL-DAR.LIB.81.pdf";
  const klugeUrl = "https://doi.org/10.3931/e-rara-138592";
  const gvpUrl = "https://volcano.si.edu/volcano.cfm?vn=263320";

  return `
    <article class="leads-page null-result">
      <a class="back" href="/leads#null-results">← Leads and warnings</a>
      <header class="nr-mast">
        <div>
          <p class="lead-label">Null result · Global / Indonesia, 1808–1809 · Historical volcanology</p>
          <h1 class="page-title">${eruption1808Title}</h1>
          <p class="lead-intro">Ice cores in Greenland and Antarctica record a massive tropical eruption around late 1808—roughly half the size of Tambora—whose source volcano has never been identified. Sweeping 116 East India Company ship logs and regional chronicles did not find the volcano, but checking catalog citations back to original page scans exposed a <a href="${media}/buch-1836-p420-full.webp">concrete 1836 date error</a> for Mount Lamongan in Java.</p>
        </div>
        <figure class="nr-figure">
          <a href="${media}/buch-1836-p420-full.webp"><img src="${media}/buch-1836-p420.webp" width="749" height="432" alt="Page 420 of Leopold von Buch’s 1836 French edition dating a Lamongan eruption to 8 December 1808 while citing Boon Mesch p. 19."></a>
          <figcaption>Buch’s 1836 French edition (p. 420) assigns Lamongan to <strong>8 December 1808</strong> while citing Boon Mesch, p. 19—where the actual date is 8 November 1818.</figcaption>
        </figure>
      </header>
      ${leadByline([
        ["Claude Opus 5.5", "Audited 116 East India Company ship logs, Agung, Tofua, and the Boon Mesch–Buch–Kluge–GVP Lamongan citation chain in September 2026."],
        ["Gemini 4", "Cropped the verification scans and condensed this null result; reviewed by Benjamin Breen."],
      ])}

      <section class="nr-section">
        <h2>How an 1818 eruption became a second entry in 1808</h2>
        <p>Because the Smithsonian Global Volcanism Program (<a href="${gvpUrl}">GVP</a>) lists a confirmed VEI 2 eruption of Mount Lamongan on <strong>8 December 1808</strong>—right inside the late-1808 sulfate window—we traced the date back through nineteenth-century catalogs. Comparing the page images side by side catches the exact break in transmission:</p>
        <div class="nr-chain-grid">
          <figure>
            <a href="${media}/mesch-1826-p19-full.webp"><img src="${media}/mesch-1826-p19.webp" width="900" height="676" alt="Page 19 of Boon Mesch’s 1826 Latin dissertation placing the Java earthquake and Lamongan eruption on 8 November of the same year (1818)." loading="lazy"></a>
            <figcaption><strong>1. Source (1826):</strong> <a href="${meschUrl}">Boon Mesch, p. 19</a> writes <i>“die 8 Novembris ejusdem anni”</i> (“8 November of the same year”)—with p. 18 fixing that year as <strong>1818</strong>.</figcaption>
          </figure>
          <figure>
            <a href="${media}/buch-1836-p420-full.webp"><img src="${media}/buch-1836-p420.webp" width="749" height="432" alt="Page 420 of Buch’s 1836 French edition changing the date to 8 December 1808 while citing Boon Mesch p. 19." loading="lazy"></a>
            <figcaption><strong>2. Miscitation (1836):</strong> <a href="${buchUrl}">Buch’s French edition, p. 420</a> cites “Boon Mesch., p. 19” by page number, but changes both month and year to <strong>8 December 1808</strong>.</figcaption>
          </figure>
          <figure>
            <a href="${media}/kluge-1863-p65-full.webp"><img src="${media}/kluge-1863-p65.webp" width="392" height="630" alt="Page 65 of Emil Kluge’s 1863 catalog listing Lamongan on 8 December 1808 and again on 8 November 1818 in the same column." loading="lazy"></a>
            <figcaption><strong>3. Duplication (1863):</strong> <a href="${klugeUrl}">Emil Kluge, p. 65</a> lists <em>both</em> “Lamongan am 8. December 1808” and “Lamongan am 8. November 1818” as separate eruptions in the same table.</figcaption>
          </figure>
        </div>
      </section>

      <section class="nr-section">
        <h2>What else was checked</h2>
        <div class="nr-table-wrap">
          <table class="nr-table">
            <thead>
              <tr>
                <th scope="col">Source &amp; scope</th>
                <th scope="col">What was done</th>
                <th scope="col">Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>East India Company ship logs</strong><br>116 digitized files, 28,681 rows (1807–1810)</td>
                <td>Keyword audit across digitized Indian Ocean and Southeast Asian log tables for ash, pumice, darkness, and volcanic haze.</td>
                <td><strong>Zero hits.</strong> The digitized files store compressed weather and sea-state codes, not full shipboard remarks columns—so silence does not rule out an eruption.</td>
              </tr>
              <tr>
                <td><strong>Mount Agung (Bali)</strong><br>Circa-1808 catalog entries &amp; tephra supplements</td>
                <td>Traced historical references and checked published glass geochemistry supplements.</td>
                <td><strong>Unusable as a match.</strong> Historical mentions reduce to an approximate retrospective report; no dated observation or glass chemistry ties Agung to 1808.</td>
              </tr>
              <tr>
                <td><strong>Tofua (Tonga)</strong><br>William Mariner’s 1817 account</td>
                <td>Read Mariner’s Tongan eruption passage directly.</td>
                <td><strong>No calendar date.</strong> Describes routine Tofua activity with no basis for a giant 1808 event.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="nr-section nr-next">
        <h2>Methodology lessons</h2>
        <ul class="nr-list">
          <li><strong>Always check the preceding page for relative dates.</strong> Boon Mesch p. 19 says only <i>“ejusdem anni”</i> (“of the same year”); verifying p. 18 was essential to prove the antecedent was 1818, not 1808 or 1815.</li>
          <li><strong>Inspect a dataset’s schema before treating a keyword sweep as negative proof.</strong> Auditing 28,681 EIC ship-log rows sounds exhaustive until you inspect the schema and see that narrative remarks were omitted during keying.</li>
          <li><strong>Keep proven links separate from plausible ones.</strong> The 1836 Buch → 1826 Boon Mesch error is proved, but proving GVP’s 1808 row descends directly from Buch requires checking Neumann van Padang’s 1951 Indonesia catalog and Carn (2000) at page level.</li>
        </ul>
        <p class="nr-related"><a href="/p/eruption-1809">Open problem: Which volcano produced the sulfate deposit dated to around 1809? →</a> &nbsp;·&nbsp; <a href="/leads/phantom-disasters">Related lead: Phantom disasters →</a></p>
      </section>
    </article>`;
}

/* -------------------------------------------------------------------------- */
/* 4. Existing Null Result: Mughal Dodo                                       */
/* -------------------------------------------------------------------------- */

export const mughalDodoTitle = "How did a dodo become the subject of a Mughal painting?";
export const mughalDodoDescription = "Eleven archival passes across Dutch, English, Portuguese and Persian sources tested how a Mauritian dodo reached the artist behind the St. Petersburg bird study. They broke the standard 1624–27 dating and mapped specific offline shelfmarks, without linking any documented bird to the painting.";

export function mughalDodoHTML() {
  return `
    <article class="leads-page null-result">
      <a class="back" href="/leads#null-results">← Leads and warnings</a>
      <header class="nr-mast">
        <div>
          <p class="lead-label">Null result · Mughal India &amp; Safavid Persia · Seventeenth century</p>
          <h1 class="page-title">${mughalDodoTitle}</h1>
          <p class="lead-intro">An unsigned miniature in the <a href="${muraqqa}">St. Petersburg Muraqqa</a> depicts a live dodo alongside South Asian birds. Art historians generally attribute it to the Mughal court painter <a href="https://en.wikipedia.org/wiki/Ustad_Mansur">Ustad Mansur</a>. Across eleven passes through digitized Dutch, English, Portuguese and Persian archives, we tried to trace a specific bird—or a European print—to the artist. The search came back inconclusive.</p>
        </div>
        <figure class="nr-figure">
          <img src="/media/leads/dodo/dodo-detail.webp" alt="Detail of a dodo in a Mughal album painting.">
          <figcaption>Detail of the dodo on folio 80r of the <a href="${muraqqa}">St. Petersburg Muraqqa, plate 147</a>. Unsigned; mounted in an Isfahan collage whose reverse border is dated 1748–49.</figcaption>
        </figure>
      </header>
      ${leadByline([
        ["Claude Opus 5.5", "Ran the October archival sweeps across Dutch, Portuguese, English and Persian sources."],
        ["Gemini 4", "Checked post-1650 VOC Persia records and Qatar Digital Library East India Company manuscripts; drafted this null result, reviewed by Benjamin Breen."],
      ])}

      <section class="nr-section">
        <h2>Outcome in brief</h2>
        <p>No document found in public digital archives connects a particular dodo shipment, gift or European print to the St. Petersburg painting. The investigation did change the baseline in three ways: it refuted the standard 1624–27 dating argument built on silence in Jahangir’s memoirs, corrected the 1616 Portuguese return date to Goa from 1 September to Saturday 17 September, and showed that official 1628 English ship logs omit even the live dodo Emanuel Altham is independently known to have shipped home on the same fleet.</p>
      </section>

      <section class="nr-section">
        <h2>What was searched</h2>
        <div class="nr-table-wrap">
          <table class="nr-table">
            <thead>
              <tr>
                <th scope="col">Corpus &amp; scope</th>
                <th scope="col">Method &amp; targets</th>
                <th scope="col">Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Dutch VOC archives</strong><br>GLOBALISE HTR (4.79M pages, 1605–1700) &amp; finding aids</td>
                <td>Lexical sweeps for dodo, bird, gift, painter and print terms across Surat, Agra, Goa, Mauritius and Persia (including post-1650 inventories); scan checks of Ravesteijn’s <a href="${voc1072}">May 1617 Mauritius loading list</a>, Surat’s 1619 parrot/cockatoo balance, Vapoer’s 1625 cassowary mission, Mir Musa’s 1629–32 procurements, and 1625/1647 Persian bird requests.</td>
                <td><strong>Zero dodos tied to India or Persia.</strong> Established active court bird-gift channels in both empires, but the early Surat factory expense books (“books A”) are largely lost.</td>
              </tr>
              <tr>
                <td><strong>English EIC manuscripts &amp; calendars</strong><br>Qatar Digital Library, Foster (1624–33), <a href="${mundy}">Peter Mundy</a></td>
                <td>Fixed Mundy’s two Surat windows (Sept 1628–Nov 1630; May 1633–Jan 1634), traced the 1632 <i>Great James</i> Mauritius–Gombroon–Surat leg, and read manuscript scans of three 1628 Hall-fleet journals (<code>IOR/L/MAR/A/XLVI</code>, <code>XLVII</code>, <a href="${qdlXlix}"><code>XLIX</code></a>), the 1630 <i>Discovery</i> log (<code>LII</code>), and <a href="${qdlG29}"><i>Early Papers on Persia</i></a> (<code>IOR/G/29/1</code>, 1621–97).</td>
                <td><strong>No dodo named.</strong> The 1628 logs record Mauritius provisioning and Swally arrival without mentioning Altham’s or Mundy’s dodos; QDL notes that most early Persia and Surat letters sit outside <code>G/29/1</code> in un-digitized <code>IOR/E/3</code> and <code>G/36</code>.</td>
              </tr>
              <tr>
                <td><strong>Portuguese Goa &amp; Jesuit records</strong><br><i>Livros das Monções</i> (1605–31), <i>Assentos</i>, <i>Lettere annue</i> (1620–24)</td>
                <td>Swept printed Goa–Lisbon correspondence and Jesuit annual letters; scan-checked <a href="${grandidier}">Grandidier II, p. 208</a> (correcting the 1616 patache’s return to Goa from OCR “1&quot;” to 17 Sept) and searched the 13,001-page <a href="${rahCatalog}">Salazar y Castro catalogue</a>.</td>
                <td><strong>No Goa arrival record for a bird.</strong> Almeida’s May 1616 capture survives only in French translation; located an un-digitized contemporary Madrid witness (<code>N-63</code>, fols. 7–13).</td>
              </tr>
              <tr>
                <td><strong>Mughal Persian chronicles</strong><br><i>Tuzuk</i>, <i>Iqbalnama</i>, Hadi, Lahori I (939 pp.), Kanbo I (654 pp.)</td>
                <td>Searched English editions and fresh local Tesseract Persian OCR (1616–38), visually checking animal wonders and Muʿizz al-Mulk’s February 1632 Surat–Cambay rarities consignment (Lahori I, p. 417).</td>
                <td><strong>No dodo in any court narrative.</strong> Because 1624–27 chronicles still record exotic birds (a live <i>huma</i>, a white falcon), silence no longer favors 1624–27 over any other reign.</td>
              </tr>
              <tr>
                <td><strong>Painting &amp; print audit</strong><br>Iwanow &amp; Stresemann (1958), Rosenberg (1923), 1996 catalogue, Parish (2013)</td>
                <td>Checked early attribution history and tested European dodo depictions (Clusius, Savery, <i>Het tweede Boeck</i>, Van den Broecke, and their derivatives in De Bry, Jonston, Olearius and Bontius) against fol. 80r.</td>
                <td><strong>No European print match.</strong> Confirmed that both the c. 1615 and 1624–27 dates—and Mansur’s authorship—rest on connoisseurship, not inscriptions.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="nr-section">
        <h2>Why the result stayed inconclusive</h2>
        <ul class="nr-list">
          <li><strong>The painting has no firm date or documentary provenance.</strong> Folio 80r is unsigned, has no Mughal seal, and was pasted into an Isfahan collage in the mid-eighteenth century (its earliest documented record is a 1909 Tehran telegram). Even A. I. Iwanow, announcing the painting in 1958, left open whether it was painted at a Mughal court or for a Persian shah. Without a tighter date, any plausible shipping route across three decades stays merely compatible.</li>
          <li><strong>Routine records filter out curiosities.</strong> Navigation logs rarely mention private live animals, and court chronicles fold exotic presents into generic formulas (“gifts and rarities”). Absence from these series cannot rule out a transfer.</li>
          <li><strong>The remaining high-signal files are offline.</strong> Every pass that pushed past published calendars hit an un-digitized manuscript or a paywalled archive.</li>
        </ul>
      </section>

      <section class="nr-section nr-next">
        <h2>What could still settle it</h2>
        <p>Further sweeps of open full-text corpora have hit diminishing returns. Progress now depends on four specific physical holdings:</p>
        <ul class="nr-list">
          <li><strong>Real Academia de la Historia, Madrid, Salazar y Castro <code>N-63</code>, fols. 7–13 (inv. 63461)</strong> and <strong><code>ARSI Goa 33 II</code> (Rome)</strong> — to test whether the bird captured on Mauritius in March 1616 survived to Goa.</li>
          <li><strong>Nationaal Archief, The Hague, <a href="${naVapoer}"><code>1.10.30</code> (Geleynssen de Jongh), inv. 35 &amp; inv. 33</a></strong> — unread 1625 Lahore and Agra letters of the Dutch painter Hendrick Vapoer, who brought a live flightless bird (recorded as a cassowary) to Jahangir’s court.</li>
          <li><strong>British Library, <code>IOR/E/3/12–13</code> and <code>IOR/G/36/102–118</code></strong> — un-digitized Surat and Persia factory correspondence and steward accounts for 1628–34, covering Mundy’s Surat birds and the <i>Great James</i>’s 1632 Gombroon stop.</li>
          <li><strong>Institute of Oriental Manuscripts, St. Petersburg, <code>E-14</code>, fol. 80r</strong> — raking and transmitted light, paper-fiber and pigment analysis to test Mughal versus Safavid paper and whether the dodo is an original life-study or a later copy.</li>
        </ul>
        <p class="nr-related"><a href="/leads/dodo-journal">Related lead: The dodos in a ship’s journal (1615 VOC discovery and method) →</a></p>
      </section>
    </article>`;
}

export const nullResults = [
  {
    slug: "voc-unread-pages",
    href: "/null-results/voc-unread-pages",
    published: "2026-11-30T16:30:00-08:00",
    label: "Dutch East India Company · 1602–1799 · HTR visual audit",
    title: vocUnreadTitle,
    description: vocUnreadDescription,
    image: "/media/null-results/voc-unread/thumb.webp",
    alt: "Side-by-side comparison of a blank VOC folio next to a dark book edge and a 1690s romanized Malay letter from Ternate.",
    action: "See the visual examples",
    html: vocUnreadHTML,
  },
  {
    slug: "alcott-lost-stories",
    href: "/null-results/alcott-lost-stories",
    published: "2026-11-30T16:25:00-08:00",
    label: "United States, 1855–1870 · Literary history",
    title: alcottLostTitle,
    description: alcottLostDescription,
    image: "/media/null-results/alcott/thumb.webp",
    alt: "November 10, 1859 American Lancaster Gazette notice of a trotting mare named Flora Fairfield.",
    action: "Read the null result",
    html: alcottLostHTML,
  },
  {
    slug: "1808-eruption",
    href: "/null-results/1808-eruption",
    published: "2026-11-30T16:20:00-08:00",
    label: "Global / Indonesia, 1808–1809 · Historical volcanology",
    title: eruption1808Title,
    description: eruption1808Description,
    image: "/media/null-results/1808-eruption/thumb.webp",
    alt: "Page 420 of Leopold von Buch’s 1836 French edition dating a Lamongan eruption to 8 December 1808 while citing Boon Mesch p. 19.",
    action: "Read the null result",
    html: eruption1808HTML,
  },
  {
    slug: "mughal-dodo",
    href: "/null-results/mughal-dodo",
    published: "2026-11-24T00:15:00-08:00",
    label: "Mughal India & Persia · Seventeenth century · Inconclusive",
    title: mughalDodoTitle,
    description: mughalDodoDescription,
    image: "/media/leads/dodo/dodo-detail.webp",
    alt: "Detail of a dodo in a Mughal album painting.",
    action: "Read the null result",
    html: mughalDodoHTML,
  },
];
