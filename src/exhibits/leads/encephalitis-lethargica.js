import { notedPassages } from "../../lib/lead-notes.js";
import { leadByline } from "../../render.js";

export const elTitle =
  "Was the 1918–1927 “sleeping sickness” really contagious?";

export const elDescription =
  "Between 1917 and 1927, a mysterious brain illness called encephalitis lethargica struck hundreds of thousands of people worldwide—yet doctors noticed it almost never spread between family members or hospital staff. For a century, textbooks resolved that puzzle by pointing to a handful of explosive boarding-home outbreaks. Checking the original 1920–1929 autopsy pages, German clinical reports, and maternity records shows those famous outbreaks were not sleeping sickness at all—and adds a new biological test from pregnant mothers and newborns.";

const media = "/media/leads/encephalitis-lethargica";
const img = (f) => `${media}/${f}`;

const pmcBjep1920 = "https://pmc.ncbi.nlm.nih.gov/articles/PMC2047647/";
const pmcMacNalty1921 = "https://pmc.ncbi.nlm.nih.gov/articles/PMC2047686/";
const pmcMacNalty1937 = "https://pmc.ncbi.nlm.nih.gov/articles/PMC2076652/";
const pmcRogers2024 = "https://pmc.ncbi.nlm.nih.gov/articles/PMC11495101/";
const pmcKarlsson2026 = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13735527/";
const iaRoques1928 = "https://archive.org/details/sim_journal-of-the-royal-society-of-medicine_november-1927-april-1928_21_1-6/page/1053/mode/1up";
const iaMatheson1929 = "https://archive.org/details/epidemicencephal0000math";
const iaDmw1922 = "https://archive.org/details/sim_deutsche-medizinische-wochenschrift_1922_48";
const pmcGeiger1921 = "https://pmc.ncbi.nlm.nih.gov/articles/PMC1999117/";

const MACRO_SERIES = [
  ["Deicher (1927)", "Prussia (Germany)", "1919–24", "11,330", "27", "0.24%", "8 possible contact instances in official notifications"],
  ["Parsons (MoH No. 11, 1922)", "England & Wales", "1919–20", "1,293", "~32", "2.47%", "16 multi-case families (1.24%); 9 nurses + 4 doctors of 1,070"],
  ["Hoff (Vienna Neuro. Clinic)", "Austria", "1917–26", "1,156", "0", "0.00%", "Tertiary hospital series; zero definite contact infections"],
  ["Strauss & Wechsler (1921)", "USA (New York City)", "1919–21", "864", "10", "1.16%", "5 two-case families (0.58% of families)"],
  ["Fassbender", "Germany", "1919–24", "520", "0", "0.00%", "Regional clinical series"],
  ["Bernard & Renault (MoH)", "France (55 depts.)", "Jan–May 1920", "464", "0", "0.00%", "Official Ministry of Hygiene inquiry"],
  ["Pecori", "Italy (Rome)", "1919–20", "338", "~16", "4.73%", "8 possible contact instances"],
  ["Wynne (MRC No. 108, 1926)", "England (Sheffield)", "1924", "317", "13", "4.10%", "6 contact clusters in intensive municipal outbreak"],
  ["H. F. Smith (USPH, 1921)", "USA (national)", "1918–19", "181", "0", "0.00%", "~900 exposed family members; active search for mild cases = 0 (95% upper CI: 0.33%)"],
  ["Netter (1920)", "France (Paris)", "1918–20", "174", "8", "4.60%", "Leading contagionist hospital series"],
  ["Rossi", "Italy (Sardinia)", "1919–23", "152", "0", "0.00%", "Island-wide mapping; zero two-case families"],
  ["Stallybrass (1923)", "England (Liverpool)", "1923", "106", "17", "16.04%", "Active hunt for mild/abortive neighborhood links"],
  ["Royal Victoria Hospital", "Northern Ireland", "1918–23", "42", "0", "0.00%", "Hospital cohort"],
  ["McClure", "England (Manchester)", "1920", "32", "0", "0.00%", "Municipal series"],
];

const VERTICAL_TABLE = [
  ["Class A: Transient term recovery + negative fetal autopsy", "6 reports (8 infants)", "Wilfred Harris (1918); Novaes & Sousa (1920); Mercier et al. (1921); Santi (1920); Parsons / UK MoH (1922, 3 UK newborns); Bignami (fetal autopsy)", "High — matches late-pregnancy peak antibody transfer, mirrors mother’s symptoms, vanishes within days, leaves no chronic Parkinsonism, and Bignami’s fetal autopsy showed zero inflammatory brain lesions."],
  ["Class B: Instant reversal upon stopping breast milk", "1 report (1 infant)", "Klippel & Baruk (1923, Paris): healthy 8.5-lb baby became limp and sleepy when breastfed, then recovered immediately on Day 8 when switched to bottle-feeding", "Neither antibodies nor virus — human breast milk does not pass systemic brain-acting IgG, and neither IgG (half-life ~21 days) nor a brain virus vanishes instantly upon weaning. Points to sedative drugs given to the mother (hyoscine, chloral, bromides, opiates)."],
  ["Class C: Hard counter-evidence against pure antibodies", "7 reports (8 infants/fetuses)", "Kononowa (Moscow 1920–21, 4-month fetus); Marinesco (1921, undelivered fetus); Hallé (Paris 1920, 4-month-old baby); Sterling (Warsaw 1924, mother + baby + servant); Collier (1928, 2 fatal term newborns); Bompiani (1921); Shuman (1924)", "Impossible for Hallé (mother fell ill 4 months after birth) and Sterling (unrelated servant also fell ill); very difficult for Kononowa’s 4-month fetus (when placental antibody transfer is only ~5%). Caveat: Kononowa is cited second-hand via Pappenheim, and Collier/Bompiani/Shuman had no autopsies."],
];

function deepDrawer(id, title, subtitle, innerHtml) {
  return `<details class="el-deep" id="${id}">
    <summary>
      <span class="el-deep-tag">Expand to read more</span>
      <span class="el-deep-title">${title}</span>
      ${subtitle ? `<span class="el-deep-sub">${subtitle}</span>` : ""}
    </summary>
    <div class="el-deep-body">${innerHtml}</div>
  </details>`;
}

export function elHTML() {
  const passages = [
    {
      id: "what-was-el",
      body: (ref) => `<h2>A pandemic that behaved like a ghost</h2>
        <p>Just as the First World War was ending, doctors across Europe and North America began seeing patients fall into an eerie, statue-like sleep. People developed double vision, drooping eyelids, and a heavy stupor—yet if you shook them awake, they could often answer questions clearly before drifting right back under. The Viennese neurologist <a href="https://jnnp.bmj.com/content/73/1/81">Constantin von Economo</a> named the disease <b>encephalitis lethargica</b> (often called “sleeping sickness,” though unrelated to African sleeping sickness).${ref}</p>
        <p>Between 1917 and 1927, the outbreak struck hundreds of thousands of people—possibly a million worldwide—and killed roughly a third of those diagnosed. Even worse, many survivors slowly froze into a lifelong Parkinson’s-like rigidity known as <b>post-encephalitic parkinsonism</b>, the condition later made famous by Oliver Sacks’s book and film <i><a href="https://www.oliversacks.com/oliver-sacks-books/awakenings/">Awakenings</a></i>. Then, almost as mysteriously as it had arrived, the epidemic faded away by the 1930s. Nearly a century later, scientists still do not know what caused it.</p>
        <p>One puzzle has haunted researchers since 1918: <b>was the disease actually contagious?</b> Whenever health departments surveyed thousands of patients, they found almost no evidence that it passed from one person to another. Spouses rarely caught it from spouses. Nurses and doctors on crowded hospital wards rarely caught it from patients. Yet textbooks and modern medical reviews still point to a few terrifying exceptions—especially an 1919 outbreak at a girls’ home in England and a 1922 outbreak at a welfare home in Germany—as proof that sleeping sickness could suddenly erupt like wildfire indoors.</p>
        <p>Going back to the original 1920–1929 medical journals, page scans, and hospital autopsy notes clears up that contradiction. The most famous “explosive outbreaks” were almost certainly <b>misdiagnosed poisonings</b>—not sleeping sickness at all. Once you remove them, the century-old paradox largely disappears. What remains—a tiny handful of genuine winter family and classroom clusters, plus an overlooked set of 1920s pregnancy and newborn records—sharpens the debate over whether sleeping sickness was an autoimmune reaction or a strange, vanished virus.</p>`,
      note: `Modern syntheses of the unresolved cause of encephalitis lethargica include Joel A. Vilensky &amp; Leslie A. Hoffman, <i>Brain</i> 140 (2017); Paul B. Foley, <i>Encephalitis Lethargica: The Mind and Brain Virus</i> (2018); Jonathan P. Rogers et al., <a href="${pmcRogers2024}"><i>Brain Communications</i> 6 (2024)</a> (614 Queen Square records); and Martin Karlsson &amp; Therese Häggström Gunfridsson, <a href="${pmcKarlsson2026}"><i>Epidemiology and Infection</i> (Nov. 2026)</a>.`,
    },

    {
      id: "big-picture",
      body: (ref) => `<h2>1. On a large scale, it almost never spread person to person</h2>
        <p>To measure how rarely sleeping sickness spread between close contacts, we pooled <b>14 major surveys conducted across eight countries between 1917 and 1926</b>, covering <b>16,969 confirmed patients</b>. Across that entire database, fewer than <b>1 in 100 cases (0.72%)</b> could be linked to another sick person—and even if you set aside the largest German state registry, the link rate is just <b>1.70%</b>.${ref}</p>
        <p>The most careful household check was run by the U.S. Public Health Service in 1918–19. Investigators tracked 181 American patients and checked roughly <b>900 family members</b> living under the same roofs, actively looking even for mild or borderline illnesses. They found <b>zero</b> secondary cases—the exact same zero-household-spread pattern seen in mosquito-borne Japanese B encephalitis in 1924, where 671 cases occurred in 671 separate families.</p>
        ${deepDrawer(
          "deep-macro",
          "The full 14-study global tally (16,969 cases across 8 countries)",
          "Exact denominators, contact rates, and the mosquito-borne control benchmark",
          `<p>Every figure below was compiled from the Matheson Commission’s 1929 global epidemiological survey (pp. 224–237), Parsons’s 1922 UK Ministry of Health Report No. 11, and Wynne’s 1926 Medical Research Council Sheffield report (No. 108).</p>
          <div class="el-table-wrap">
            <table class="el-table">
              <thead><tr><th>Study / Registry</th><th>Country</th><th>Period</th><th class="num">Cases</th><th class="num">Linked</th><th class="num">Share</th><th>Method / Notes</th></tr></thead>
              <tbody>
                ${MACRO_SERIES.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td><td class="num">${r[4]}</td><td class="num">${r[5]}</td><td>${r[6]}</td></tr>`).join("")}
                <tr class="el-row-total"><td>Pooled EL Total (14 series)</td><td>8 countries</td><td>1917–26</td><td class="num">16,969</td><td class="num">123</td><td class="num">0.72%</td><td>Excluding Prussia: 96 / 5,639 = 1.70%</td></tr>
                <tr class="el-row-control"><td>Control: Iimura (Japanese B / JEV)</td><td>Japan (Toyama)</td><td>Summer 1924</td><td class="num">671</td><td class="num">0</td><td class="num">0.00%</td><td>671 cases in 671 separate families (non-person-to-person arbovirus benchmark)</td></tr>
              </tbody>
            </table>
          </div>
          <p class="el-method-note"><strong>Why this mattered:</strong> Under an exact binomial bound, 0 secondary cases among ~900 directly exposed household members in H. F. Smith’s U.S. survey yields a 95% upper confidence limit of just <b>0.33%</b> for household secondary attack risk—orders of magnitude below measles, influenza, or meningitis, and indistinguishable from a non-contagious trigger or a pathogen where only a tiny fraction of infected hosts ever develop brain symptoms.</p>`
        )}`,
      note: `Compiled from the Matheson Commission, <a href="${iaMatheson1929}"><i>Epidemic Encephalitis: Etiology, Epidemiology, Treatment</i></a> (New York: Columbia University Press, 1929), pp. 224–237; A. C. Parsons, UK Ministry of Health Report No. 11 (1922); and F. E. Wynne, MRC Special Report No. 108 (1926).`,
    },

    {
      id: "three-groups-visual",
      wide: true,
      body: () => `<section class="el-split-box" id="cluster-split" aria-labelledby="split-heading">
        <p class="el-eyebrow">What happens when you check all 16 famous “contagious” outbreaks against their original records</p>
        <h3 id="split-heading">The famous clusters split into three completely different things</h3>
        <div class="el-cards">
          <div class="el-card el-card-bad">
            <p class="el-card-kicker">Group I · 4 outbreaks · 64 cases</p>
            <h4>Summer boarding-home misdiagnoses</h4>
            <p class="el-card-stat">1 of 13 autopsies matched EL <span>(7.7%)</span></p>
            <p><b>Derby (1919), Mülheim (1922), Budapest (1921), Transvaal (1920).</b> All 3 European outbreaks hit in summer/autumn (backwards for winter EL), killed 58% rapidly, showed almost no EL brain inflammation under the microscope, and left <b>zero</b> confirmed cases of later Parkinsonism.</p>
          </div>
          <div class="el-card el-card-mild">
            <p class="el-card-kicker">Group II · 5 outbreaks · 79 cases</p>
            <h4>Mostly mild “borderline” sweeps</h4>
            <p class="el-card-stat">81% mild cases · 2.5% died</p>
            <p><b>Vilhelmina, Sweden (1921), Upland Garrison (1920), Radway School (1922), Liverpool (1923–24).</b> Death rate was 16× lower than real EL. Vilhelmina rode directly atop 361 mumps cases and flu—though one small English schoolroom (Radway) showed genuine neurological after-effects.</p>
          </div>
          <div class="el-card el-card-real">
            <p class="el-card-kicker">Group III · 7 outbreaks · 88 cases</p>
            <h4>Real winter family &amp; village clusters</h4>
            <p class="el-card-stat">7 of 7 in winter/spring · 40% died</p>
            <p><b>Ruddervoorde &amp; Harlebeke, Belgium (1919), Mansfield (1918), Oconto (1916), Verdun (1917), Liverpool Street (1923), Vosges (1920).</b> Right season, right death rate—and concentrated inside inter-related families, pointing toward shared genetics plus a winter trigger.</p>
          </div>
        </div>
      </section>`,
    },

    {
      id: "derby-1919",
      body: (ref) => `<h2 id="derby">2. The Derby girls’ home (1919): the broken pillar of contagion</h2>
        <p>If you open almost any history or medical review of encephalitis lethargica, the #1 proof that it could explode indoors is the <b>Derby Girls’ Rescue and Training Home</b> in central England. In August 1919, 12 of the 21 women and teenage girls living there suddenly fell ill, and five of the girls died. A senior British public-health officer, Arthur MacNalty, diagnosed the outbreak as sleeping sickness and cited it for the next twenty years as proof of person-to-person spread.${ref}</p>
        <p>When we went back to the original April 1920 report in the <i>British Journal of Experimental Pathology</i> and examined the scanned pages directly, two glaring problems jumped off the page:</p>
        <ul class="el-plain-list">
          <li><b>It looked like food poisoning, not winter sleeping sickness.</b> Real encephalitis lethargica peaked in late winter and early spring, and there were zero cases anywhere in the Derby district. Ten of the twelve Derby cases struck inside a single 96-hour window in mid-August. All three adult staff members had a one-day bout of nausea, vomiting, and diarrhea. The teenage girls developed dry throats, total loss of voice, inability to swallow, and widely dilated pupils—the textbook symptoms of <b>botulism</b> or a plant poison like belladonna.</li>
          <li><b>Every single brain autopsy came back negative.</b> Classic fatal sleeping sickness leaves a signature calling card under the microscope: dense rings of immune cells packed around tiny blood vessels deep in the brainstem (pathologists call this <i>perivascular cuffing</i>). Four of the five fatal Derby girls had their brains examined by Britain’s top pathologists. <b>Zero out of four showed any active brain inflammation.</b> And over the next 18 years, not one of the seven survivors was ever reported to develop post-encephalitic Parkinsonism.</li>
        </ul>`,
      note: `James McIntosh &amp; Hubert M. Turnbull, “The Experimental Transmission of Encephalitis Lethargica to a Monkey,” <a href="${pmcBjep1920}"><i>British Journal of Experimental Pathology</i> 1, no. 2 (April 1920): 89–102</a>; Arthur S. MacNalty, <a href="${pmcMacNalty1921}"><i>Br. J. Exp. Pathol.</i> 2, no. 3 (June 1921): 145</a>; and MacNalty’s retrospective lecture, <a href="${pmcMacNalty1937}"><i>Proc. Roy. Soc. Med.</i> 31 (Nov. 1937): 110–120</a>.`,
    },

    {
      id: "derby-scans",
      wide: true,
      body: () => `<section class="el-scans-box" id="derby-evidence" aria-labelledby="scans-heading">
        <p class="el-eyebrow">Original printed pages · British Journal of Experimental Pathology · April 1920</p>
        <h3 id="scans-heading">What the 1920 autopsy report actually printed (click any scan to enlarge)</h3>
        <div class="el-scan-grid">
          <figure class="el-scan-card">
            <a class="el-scan-link" href="${img("derby-p91-full.webp")}" data-caption="Page 91 (April 1920): MacNalty’s outbreak timeline (Aug 14–19 burst) and Group I staff symptoms—nausea, vomiting, and diarrhea lasting a single day.">
              <img src="${img("derby-p91-crop.webp")}" width="758" height="596" alt="Printed page 91 of the April 1920 British Journal of Experimental Pathology showing the August 14 to 19 Derby outbreak timeline and nausea, vomiting, and diarrhea among staff." loading="lazy">
            </a>
            <figcaption><b>Page 91 · A 6-day August burst + stomach symptoms.</b> Ten of 12 cases hit in four days (Aug 14–17). All three staff members had nausea, vomiting, and diarrhea—classic point-source food poisoning.</figcaption>
          </figure>
          <figure class="el-scan-card">
            <a class="el-scan-link" href="${img("derby-p93-full.webp")}" data-caption="Page 93 (April 1920): Four fatal girls, zero local EL cases, and the microscopic autopsy of Case M. C— (died Day 3): ‘No active inflammatory reaction was present.’">
              <img src="${img("derby-p93-crop.webp")}" width="747" height="795" alt="Printed page 93 listing four fatal Derby girls, noting zero local cases, and reporting no active inflammatory reaction in microscopic sections of the midbrain, pons, and cervical cord." loading="lazy">
            </a>
            <figcaption><b>Page 93 · Zero local cases, negative autopsy #1.</b> Case M. C— had dry throat, inability to swallow, and died on Day 3. Under the microscope: <i>“No active inflammatory reaction was present.”</i></figcaption>
          </figure>
          <figure class="el-scan-card">
            <a class="el-scan-link" href="${img("derby-p94-full.webp")}" data-caption="Page 94 (April 1920): Case S. A— (died Day 8)—plenty of time for inflammation to appear—yet ‘there were no hæmorrhages and no trace of active inflammatory reaction.’">
              <img src="${img("derby-p94-crop.webp")}" width="740" height="335" alt="Top of printed page 94 stating that microscopic sections of the pons and cervical cord of Case S. A— showed no hemorrhages and no trace of active inflammatory reaction." loading="lazy">
            </a>
            <figcaption><b>Page 94 · Negative autopsy #2 (even after 8 days).</b> Even in a girl who lived 8 full days (Case S. A—), sections of the pons and spinal cord showed <i>“no trace of active inflammatory reaction.”</i></figcaption>
          </figure>
        </div>
        ${deepDrawer(
          "deep-derby",
          "Inside the four Derby autopsies, the failed monkey experiment, and the 1921 botulism trap",
          "Why Derby’s famous animal transmission proof does not hold up",
          `<p><b>All four autopsies were negative—MacNalty himself confirmed it in 1921.</b> Readers sometimes wonder whether only the first two Derby brains were negative. In the June 1921 <i>British Journal of Experimental Pathology</i> (vol. 2, no. 3, p. 145), Arthur MacNalty wrote explicitly: <i>“in four of MacNalty’s acute cases from the Derby outbreak, proved experimentally to be one of Encephalitis lethargica, McIntosh and Turnbull and Da Fano and Ingleby reported negative findings as regards microscopical examination of the cerebral tissue.”</i> Notice the circularity: the only reason MacNalty kept calling four histologically negative brains “encephalitis lethargica” was a single monkey experiment by McIntosh &amp; Turnbull.</p>
          <p><b>Why that monkey experiment does not rescue Derby:</b></p>
          <ol class="el-detail-list">
            <li><b>14-day decomposition delay:</b> Both Dr. McIntosh and Dr. Turnbull were away on summer holiday when Case S. A—’s brain arrived at the London Hospital. It sat whole in 33% glycerine for <b>fourteen days</b> until the midbrain was too soft even to slice for microscopy (p. 93).</li>
            <li><b>The monkey given unfiltered brain died of tuberculosis:</b> The <i>Macacus rhesus</i> monkey injected with unfiltered emulsion already had a cough before the experiment, showed <b>no brain inflammation</b> at autopsy, and died of tuberculous broncho-pneumonia (p. 94).</li>
            <li><b>Unreplicated 56-day illness + spontaneous cage-mate control:</b> The second monkey (<i>Cercopithecus patas</i>, given filtered material) stayed completely healthy for <b>48 days</b> before dying at Day 56; a later cage-mate control monkey fell ill spontaneously. As MacNalty conceded in 1937, no other laboratory ever reliably reproduced the result, and 1920s virologists (Flexner, Zinsser, Parker) soon discovered that animal brain passages routinely woke up latent herpes simplex virus (HSV-1) or simian herpesviruses rather than an EL agent.</li>
          </ol>
          <p><b>A real-world 1921 warning on botulism mimicking EL:</b> Just two years after Derby, J. C. Geiger (<a href="${pmcGeiger1921}"><i>Public Health Reports</i>, July 22, 1921, pp. 1663–1665</a>) documented a fatal San Francisco patient with double vision and inability to swallow whom Stanford’s chief pathologist, Dr. William Ophüls, diagnosed at autopsy as <i>encephalitis lethargica</i>—until bacteriologist Dr. E. C. Dickson isolated antitoxin-confirmed <b><i>Bacillus botulinus</i> Type B</b> directly from the patient’s brainstem.</p>`
        )}
      </section>`,
    },

    {
      id: "mulheim-1922",
      body: (ref) => `<h2 id="mulheim">3. The German welfare home (1922): even its own doctors said it wasn’t sleeping sickness</h2>
        <p>The second great “proof” of explosive sleeping-sickness contagion came from <b>St. Josefshaus</b>, a welfare home in Mülheim an der Ruhr, Germany, in the summer of 1922. Twenty-eight people fell sick in three weeks and thirteen died. British and American summaries quickly paired Mülheim with Derby as twin proof of deadly indoor spread.${ref}</p>
        <p>Reading the original 1922 German medical reports—and checking German journals through 1935 to see if the mystery was ever solved—reveals an astonishing translation mishap. The German doctors who actually treated the patients <b>explicitly said it was not sleeping sickness</b>:</p>
        <ul class="el-plain-list">
          <li><b>No fever and no sleepiness.</b> The German physicians wrote that patients had <i>“kein Fieber”</i> (no fever) and <i>“keine erhebliche Störung des Sensoriums”</i> (no real stupor or sleepiness). Instead, nine of the first ten young women—all sleeping in a single room—died of throat paralysis within two and a half days, while a tenth woman living apart survived.</li>
          <li><b>Classic signs of chemical or heavy-metal poisoning.</b> Every patient tested showed abnormal spotted red blood cells (<i>basophilic stippling</i>—a classic sign of lead, arsenic, or heavy-metal toxicity, never seen in sleeping sickness) plus inflamed gums. One professor was so convinced it was chemical poisoning that he scraped the greenish paint off the bedroom walls to test it for arsenic.</li>
          <li><b>Zero brain inflammation at autopsy.</b> Two eminent German pathologists (Professors Beitzke and Dietrich) found <b>no inflammatory brain disease whatsoever</b>, concluding the deaths pointed to some toxic agent. Searches through German medical journals up to 1935 confirm the Mülheim poisoning remained officially unsolved—yet Anglophone textbooks folded it into the sleeping-sickness contagion ledger anyway.</li>
        </ul>
        <p>The third famous hospital outbreak—a 1921 infants’ ward cluster in Budapest (11 of 17 babies)—fails the same microscope test: six of seven autopsied babies showed brain bleeding <b>without</b> classic sleeping-sickness inflammation. Put Derby, Mülheim, and Budapest together, and <b>12 of 13 brain autopsies failed the basic microscopic test for sleeping sickness</b>—and all three European outbreaks happened in summer or autumn, the exact wrong time of year.</p>
        ${deepDrawer(
          "deep-mulheim",
          "Original 1922–1935 German quotes on Mülheim, Budapest’s autopsies, and the 16-cluster statistical test",
          "Exact binomial (p = 1.45 × 10⁻⁹) and Fisher seasonality (p = 0.0083) calculations",
          `<p><b>Primary German texts verified:</b> Gasters (<i>Zschr. f. Medizinalbeamte</i> Nr. 18, abstracted in <a href="${iaDmw1922}"><i>Deutsche Medizinische Wochenschrift</i> [<i>DMW</i>] 1922, 48:1428</a>); John &amp; Stockebrand (<i>Münch. Med. Wschr.</i> 1922, 69:1500, 1544; summarized in <i>Medizinische Klinik</i>, Bd. 18, Nr. 49, Dec. 3, 1922, p. 1565); Prof. Paul Krause (<i>DMW</i> 1922, 48:1715); and C. O. Stallybrass (<i>Lancet</i>, Oct. 27, 1923, 2:923).</p>
          <blockquote class="el-quote">“Die Toxine haben in erster Linie eine besondere Affinität zu den bulbären Zentren, schädigen aber auch Pyramiden- und Schleifenbahnen <b>und nachweisbar die Erythrozyten</b>.”<cite>— Summary of John &amp; Stockebrand, <i>Medizinische Klinik</i>, 3 December 1922, p. 1565 (“The toxins have above all a special affinity for the bulbar centers, but also damage the pyramidal and lemniscal tracts and demonstrably the erythrocytes.”)</cite></blockquote>
          <p>Prof. Beitzke and Prof. Dietrich reported at autopsy <i>“keinen Anhalt für entzündliche Prozesse”</i> (zero evidence of inflammatory processes), pointing instead to <i>“irgendeinen toxischen Einfluss”</i> (some toxic influence). Exhaustive follow-up checks across <i>DMW</i>, <i>MMW</i>, <i>Medizinische Klinik</i>, and <i>Klinische Wochenschrift</i> (1922–1935) confirm Mülheim remained officially unsolved (<i>“nicht aufgeklärte Erkrankung”</i>; Stockebrand relocated from Körbecke to Köln-Mülheim in Nov. 1924, <i>Klin. Wschr.</i> 1924 Nr. 45). Even Stallybrass admitted in the <i>Lancet</i> (1923, p. 923) that <i>“John and Stockebrand, who reported the outbreak, considered that it was not one of encephalitis lethargica but a new disease.”</i></p>
          <p><b>Statistical audit across all 16 coded micro-clusters (<a href="${media}/el_clusters_dataset.csv" download>download CSV</a>):</b></p>
          <div class="el-table-wrap">
            <table class="el-table">
              <thead><tr><th>Cluster Class</th><th class="num">Clusters</th><th class="num">Cases</th><th class="num">Mild Share</th><th class="num">Death Rate</th><th>European Season</th><th>EL Autopsies</th><th>Confirmed PEP</th></tr></thead>
              <tbody>
                <tr><td>I. Explosive Fatal Institutional (Derby, Mülheim, Budapest, Transvaal)</td><td class="num">4</td><td class="num">64</td><td class="num">4.7%</td><td class="num">57.8%</td><td>3/3 Summer/Autumn</td><td>1 / 13 (7.7%)</td><td>0</td></tr>
                <tr><td>II. High-Attack Mild Sweeps (Vilhelmina, Upland, Radway, Liverpool ×2)</td><td class="num">5</td><td class="num">79</td><td class="num">81.0%</td><td class="num">2.5%</td><td>4/5 Winter/Spring</td><td>0</td><td>0 classic (Radway: 2/4 tremor at 4 mo)</td></tr>
                <tr><td>III. Winter/Spring Familial &amp; Community (Ruddervoorde, Harlebeke, etc.)</td><td class="num">7</td><td class="num">88</td><td class="num">0.0%</td><td class="num">40.0%</td><td>7/7 Winter/Spring</td><td>Not reported</td><td>0 classic (Liverpool: 1 early behavioral)</td></tr>
              </tbody>
            </table>
          </div>
          <p class="el-method-note"><strong>Statistical tests:</strong> Against a conservative 85% microscopic sensitivity for acute fatal EL (von Economo cuffing), observing only 1 positive brain out of 13 autopsies across Group I has an exact binomial probability of <b><i>p</i> = 1.45 × 10<sup>−9</sup></b>. Comparing European Group I seasonality (3/3 off-season) against Group III winter/spring clusters (0/7 off-season) gives Fisher’s exact <b><i>p</i> = 0.0083</b>.</p>`
        )}`,
      note: `<i>Deutsche Medizinische Wochenschrift</i> (1922), pp. 1428 &amp; 1715; <i>Medizinische Klinik</i> 18, no. 49 (Dec. 3, 1922): 1565; Budapest infants’ ward: J. Duzar &amp; J. Baló (1922), summarized in Matheson (1929), pp. 231–232.`,
    },

    {
      id: "what-survives",
      body: (ref) => `<h2>4. What survives the cleanup: two stubborn clues</h2>
        <p>Throwing out Derby, Mülheim, and Budapest gets rid of the biggest false alarms. That actually <b>strengthens</b> the leading modern theory—that encephalitis lethargica was not a direct, fast-spreading brain plague, but an unusual <b>autoimmune reaction</b> (where a person’s own immune system misfires against the brain after an infection).${ref}</p>
        <p>Still, two verified clusters refuse to go away, and they rule out the idea that sleeping sickness was just a 1-in-10,000 random bolt of lightning hitting isolated individuals:</p>
        <ol class="el-plain-list">
          <li><b>Tight family clusters in winter Belgium (1919).</b> In the village of Ruddervoorde, 17 of 26 people across four closely related families caught severe sleeping sickness between February and April 1919, and four died. Nearby in Harlebeke, five members of one family fell ill. Yet Belgian investigators could not trace direct person-to-person contagion between them. That pattern looks strikingly like <b>inherited genetic susceptibility</b>—much like modern autoimmune sleep disorders (such as narcolepsy triggered by the 2009 Pandemrix flu vaccine), which strike people who share specific immune-system genes (<i>HLA types</i>) when a winter infection passes through.</li>
          <li><b>One rural English schoolroom (1922).</b> At Radway Village School in Warwickshire—an uncrowded country classroom with 11 girls and 10 boys—a 13-year-old girl returned from Birmingham and fell sleepy with double vision in class. Three to four weeks later, three of her village classmates (all girls) developed sleepiness, blurred vision, and involuntary movements. Four months later, two of the four still had persistent Parkinson-like tremors and memory loss. That is far too tight in time and place to happen by blind luck.</li>
        </ol>
        ${deepDrawer(
          "deep-survivors",
          "The math on Radway Village School (1922) and Ruddervoorde (1919)",
          "Why a purely random 0.1% host fluke cannot produce Radway (p = 5.9 × 10⁻⁹)",
          `<p><b>Radway Village School, Warwickshire (Sept–Oct 1922; L. L. Fyfe, <i>Lancet</i>, Feb. 24, 1923, 1:379–381):</b> Index girl (age 13) returned from Birmingham Sept. 7 and became somnolent at school Sept. 15 with diplopia and right-leg weakness. Between 24 and 28 days later, three classmates—all girls (ages 14, 11, and 9; 4 of 11 girls vs. 0 of 10 boys in the room)—developed somnolence, blurred vision, delirium/ataxia, and facial chorea. At four-month follow-up (Feb. 6, 1923), two of the four still had persistent extrapyramidal tremors (bilateral lower-limb tapping tremor; gross right arm, leg, and periorbital tremor worsening toward evening) and three of four showed marked recent-memory loss and deteriorated handwriting.</p>
          <p><b>Probability test:</b> If acute EL were an independent 0.1% host-fluke complication with no shared local trigger or transmission chain, the chance of seeing 3 or more additional cases among the 20 remaining children in that single village room is <b><i>p</i> = 5.9 × 10<sup>−9</sup></b>. Even at a 1% baseline risk, <i>p</i> = 1.0 × 10<sup>−3</sup>.</p>
          <p><b>Ruddervoorde &amp; Harlebeke, West Flanders (Feb–Apr 1919; Van Boeckel, Bessemans &amp; Nelis, 1920/1923):</b> Classic winter/spring onset and classic fatality rate (4/17 = 23.5% CFR), concentrated in 4 inter-related families (17/26) plus 5 in one family—yet investigators explicitly failed to establish direct case-to-case contact chains. In modern neuroimmunology, strong familial concentration without direct contagion points directly to <b>HLA-restricted post-infectious autoimmunity</b> (analogous to HLA-DQB1*06:02 in post-Pandemrix narcolepsy or HLA-DRB1*10:01 in anti-IgLON5 tauopathy).</p>
          <p><b>Note on Vilhelmina, Sweden (1921):</b> Often cited as a huge 35-case Arctic cluster, Karlsson &amp; Häggström Gunfridsson (<a href="${pmcKarlsson2026}"><i>Epidemiol. Infect.</i>, Nov. 2026</a>) showed the 1921 Vilhelmina spike rode directly atop 361 local mumps cases and H1N1 influenza with unusually high upper-respiratory symptoms and low lethality—matching our Group II “abortive/mild sweep” classification.</p>`
        )}`,
      note: `L. L. Fyfe, “An Outbreak of Encephalitis Lethargica in a Village School,” <i>The Lancet</i> (Feb. 24, 1923): 379–381; Van Boeckel, Bessemans &amp; Nelis (1920/1923), summarized in Matheson (1929), pp. 230–231.`,
    },

    {
      id: "pregnancy-test",
      body: (ref) => `<h2 id="pregnancy">5. A new biological test: mothers, newborns, and breast milk</h2>
        <p>Could we test the <b>autoimmune theory</b> against the <b>virus theory</b> using an entirely different set of historical evidence? Modern doctors know a lot about what happens when a pregnant woman develops an autoimmune brain disease (like anti-NMDAR encephalitis) or myasthenia gravis. It leaves three clear fingerprints:${ref}</p>
        <ul class="el-plain-list">
          <li><b>Antibodies cross the placenta mainly late in pregnancy</b> (very little gets across at month 4, peaking at full term). On the rare occasions a newborn is affected, the baby briefly copies the mother’s symptoms right after birth, then <b>recovers completely in days or weeks</b> as the mother’s antibodies wear off, with no lifelong brain damage.</li>
          <li><b>Breast milk does not pass brain-blocking antibodies</b> into a baby’s bloodstream.</li>
          <li><b>Childbirth often triggers an autoimmune flare.</b> During pregnancy, the mother’s immune system dials itself down so it won’t reject the fetus. Right after delivery, it snaps back—frequently triggering sudden flares of autoimmune brain or nerve diseases.</li>
        </ul>
        <p>We harvested the forgotten 1918–1929 medical literature on sleeping sickness in pregnancy—centered on British obstetrician <b>Frederick Roques’s 1928 survey of 221 pregnancies</b> (discussed at the Royal Society of Medicine by leading London neurologists Macdonald Critchley and James Collier) and <b>Eugène Debon’s 1929 Paris thesis</b>. What came back was surprising—and split right down the middle:</p>
        <ul class="el-plain-list">
          <li><b>Three strong points for the autoimmune theory (and against polio):</b> First, across 34 carefully tracked British pregnancies, <b>zero newborns caught sleeping sickness</b>, and Debon found <b>zero outbreaks in any French maternity ward</b>. Second, unlike polio—where Dr. Collier saw 20 out of 20 pregnant women miscarry promptly—more than half of pregnant sleeping-sickness patients carried smoothly to full term. Third, childbirth seemed to flip a switch for long-term Parkinsonism: seven of Sheffield specialist Arthur Hall’s eighteen pregnant patients dated their very first Parkinsonian symptoms <i>literally to the day of delivery</i>, Gordon Holmes saw symptoms start <b>thirty minutes after birth</b>, and women who had recovered years earlier sometimes relapsed during a later pregnancy.</li>
          <li><b>Newborns who recovered in days:</b> In five classic full-term cases—including a Portuguese baby born twitching in exact sync with its mother—the baby’s symptoms matched the mother’s and <b>vanished completely within days</b>, with zero reports of delayed childhood Parkinsonism anywhere in the world literature.</li>
          <li><b>The famous “breast-milk” case was probably medication:</b> In Paris in 1923, doctors watched a healthy newborn go limp and sleepy while nursing from a mother with sleeping sickness—then perk up <i>immediately</i> when switched to a bottle on Day 8. Neither antibodies nor a brain virus disappear overnight when you stop nursing. In the 1920s, doctors routinely dosed acute sleeping-sickness patients with heavy sedatives (like scopolamine, chloral hydrate, bromides, and opiates) that pass straight into breast milk.</li>
          <li><b>Two stubborn clues against a pure antibody explanation:</b> A Moscow pathologist (Kononowa, 1920–21) reported typical sleeping-sickness lesions inside the brain of a <b>four-month fetus</b>—much too early for maternal antibodies to cross in large amounts—and Romanian neurologist Gheorghe Marinesco reported a second positive fetal autopsy in 1921. Even harder to explain with placental antibodies: in Paris (1920), a mother fell ill <i>four months after giving birth</i> and her baby caught the illness nine days later and died; in Warsaw (1924), a mother, her nursing baby, and an <b>unrelated household servant</b> all fell sick together.</li>
        </ul>
        ${deepDrawer(
          "deep-pregnancy",
          "Full 1918–1929 obstetric benchmarks, referral-bias self-audit, and all 14 coded vertical cases",
          "Exact Fisher tests (EL vs. polio p = 2.08 × 10⁻⁶), FcRn kinetics, and Roques’s p. 1053 caveat",
          `<p><b>Primary obstetric sources audited in full:</b> Frederick Roques, “Pregnancy and Epidemic Encephalitis,” <a href="${iaRoques1928}"><i>Proceedings of the Royal Society of Medicine</i> 21, no. 6 (April 1928): 1053–1063</a> (21 personal UK cases + 200 literature cases, plus Discussion by Macdonald Critchley &amp; James Collier, p. 1063); Eugène-Léon-Daniel Debon, <i>Contribution à l’étude des rapports de l’encéphalite épidémique et de la gestation</i> (Thèse de Paris, 1929); and Matheson Commission (1929), pp. 235–237, 335, 342.</p>
          <h4>A. Quantitative pregnancy benchmarks</h4>
          <div class="el-table-wrap">
            <table class="el-table">
              <thead><tr><th>Benchmark</th><th>Observed Result</th><th>Comparison / Statistical Test</th></tr></thead>
              <tbody>
                <tr><td>Tracked UK live births</td><td><b>0 / 34 (0.0%)</b> vertical EL (Roques 21 + Critchley 13)</td><td>95% upper CI: <b>8.43%</b> (one-sided) / <b>10.28%</b> (two-sided); 0 French maternity-ward outbreaks (Debon 1929)</td></tr>
                <tr><td>EL vs. Poliomyelitis pregnancy loss</td><td>EL: <b>64 / 119 (53.8%)</b> natural-course reached term (<b>64 / 89 = 71.9%</b> of delivered)</td><td>Collier Poliomyelitis: <b>0 / 20 (0.0%)</b> term (20/20 prompt abortion); Fisher’s exact <b><i>p</i> = 2.08 × 10<sup>−6</sup></b> (conservative) / <b><i>p</i> = 8.82 × 10<sup>−10</sup></b> (delivered)</td></tr>
                <tr><td>Maternal severity drives fetal loss</td><td>Premature maternal death rate <b>11/25 (44.0%)</b> vs. term <b>11/64 (17.2%)</b></td><td>Fisher’s exact <b><i>p</i> = 0.01335</b>; overall fetal/infant mortality 46% vs. 42% maternal mortality (+4 pts) across 158 cases</td></tr>
                <tr><td>Mothers with chronic PEP</td><td><b>34 / 40 (85.0%)</b> delivered healthy full-term babies (Roques 27/33 + Critchley 7/7)</td><td><b>0 / 40</b> vertical EL cases</td></tr>
                <tr><td>Delivery-locked PEP onset &amp; relapse</td><td>Roques personal: <b>16 / 20 (80.0%)</b> survivors developed PEP vs. 29% Sheffield baseline (<i>p</i> = 3.40 × 10<sup>−6</sup> nominal — <i>see bias audit below</i>)</td><td>Unbiased temporal lock-in: <b>7/18</b> Hall cases started at confinement; Gordon Holmes onset <b>30 min postpartum</b>; Fort (relapse 4 yrs later in next pregnancy); Dauhirg &amp; Becuwe (1924); Lévy (17/77 late cases)</td></tr>
              </tbody>
            </table>
          </div>
          <p class="el-method-note"><strong>Critical self-audit on Roques’s 80% PEP figure:</strong> On page 1053, Roques himself candidly noted that <i>“many of the cases came under observation late, on account of Parkinsonism—the sequel of an acute attack during a previous pregnancy”</i> (which also explains why acute mortality in his 21 personal cases was only 5%, versus 42% in his 170-case literature review). That means the raw 80% vs. 29% ratio is inflated by retrospective referral bias and must not be oversold. What referral bias <i>cannot</i> explain is the tight temporal clustering of first-onset symptoms right at childbirth (7/18 Hall cases; Holmes at 30 minutes) and de novo reactivation during subsequent pregnancies years later—though Critchley’s 7 Queen Square PEP pregnancies showed no gross worsening, mirroring the variable postpartum relapse risk seen in modern multiple sclerosis and myasthenia gravis.</p>
          <h4>B. Three-way split of all 14 coded vertical / perinatal reports (17 infants &amp; fetuses)</h4>
          <p>Download the full coded table: <a href="${media}/vertical_transmission_dataset.csv" download>vertical_transmission_dataset.csv</a>.</p>
          <div class="el-table-wrap">
            <table class="el-table">
              <thead><tr><th>Biological Class</th><th>Count</th><th>Primary Reports</th><th>Biological Verdict (Antibodies vs. Virus vs. Drugs)</th></tr></thead>
              <tbody>
                ${VERTICAL_TABLE.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          <p class="el-method-note"><strong>Why Levaditi’s 1921 rabbit experiments are excluded:</strong> Early French authors cited Levaditi, Harvier &amp; Nicolau’s transmission of “encephalitis virus” across rabbit placentas. Later virology showed Levaditi’s rabbit-passaged strain was actually herpes simplex virus (HSV-1), not the agent of encephalitis lethargica. Also note: in the pre-NICU 1920s, unautopsied fatal term newborns (Collier, Bompiani, Shuman) could have died from severe central breathing failure caused by either a virus <i>or</i> high-titer maternal anti-receptor antibodies without mechanical ventilation.</p>`
        )}`,
      note: `Modern maternal-to-fetal autoantibody transfer benchmarks: L. Jurek et al., <i>Neurology: Neuroimmunology &amp; Neuroinflammation</i> (2019), and G. Scorrano et al., <i>Frontiers in Neurology</i> (2024). Historical sources: F. Roques, <a href="${iaRoques1928}"><i>Proc. Roy. Soc. Med.</i> 21 (1928): 1053–1063</a>; E.-L.-D. Debon, Thèse de Paris (1929).`,
    },

    {
      id: "verdict",
      body: (ref) => `<h2>6. What this narrows the mystery down to</h2>
        <p>Putting the outbreak audit and the maternity records side by side leaves a much sharper picture than the century-old deadlock:${ref}</p>
        <ol class="el-plain-list">
          <li><b>There is no verified explosive indoor outbreak of sleeping sickness in the 1916–1930 record.</b> Once Derby (1919), Mülheim (1922), and Budapest (1921) are removed on their own autopsy records, sleeping sickness really was almost non-contagious from patient to patient.</li>
          <li><b>Polio-like enteroviruses look less likely.</b> Besides failing modern genetic searches of old brain tissue, sleeping sickness behaved completely differently from polio during pregnancy.</li>
          <li><b>Only two main possibilities still fit every surviving fact:</b>
            <ul>
              <li><b>Possibility A (an autoimmune chain reaction triggered by a vanished winter bug):</b> A contagious winter respiratory infection—now gone or weakened—passed quietly through families and classrooms, triggering an autoimmune brain attack only in people with vulnerable immune-system genes. That explains near-zero spread among strangers, tight family clusters (Ruddervoorde), short-lived newborn symptoms (Novaes &amp; Sousa), and sudden Parkinsonism right after childbirth (Hall, Holmes). Only Kononowa’s unverified 1920 Moscow fetal autopsy sits awkwardly here.</li>
              <li><b>Possibility B (a rare-invasion winter virus that kicked off an immune cascade):</b> A vanished winter virus that infected roughly 100 people mildly for every 1 person whose brain was hit—capable of rare classroom or household spread (Radway, Hallé, Sterling) and rare infection across the placenta (Kononowa, Marinesco)—which then left behind an immune-sensitive chronic brain condition.</li>
            </ul>
          </li>
        </ol>
        <p>There is also one immediate practical payoff for laboratory scientists today. Several teams are searching museum pathology collections for surviving 1917–1925 brain tissue to run modern genetic sequencing. Because all four Derby autopsies were microscopically negative—and Mülheim was an afebrile poisoning—<b>researchers should cross Derby and Mülheim off their target lists</b> and focus strictly on winter/spring acute cases with verified brainstem inflammation.</p>`,
      note: `Most modern sequencing studies of archived brains—such as Cadar, Jellinger &amp; Tappe (2021)—tested <i>chronic</i> post-encephalitic parkinsonism brains taken 10 to 44 years after acute illness, long after any acute triggering pathogen would have cleared. Locating histologically verified <i>acute</i> 1917–1925 tissue remains an open bottleneck.`,
    },

    {
      id: "methodology-block",
      wide: true,
      body: () => `<section class="lead-methodology" id="methodology" aria-labelledby="methodology-heading">
        <h2 id="methodology-heading"><a href="#methodology">Methodology, datasets, and limitations <span aria-hidden="true">¶</span></a></h2>
        <p>This investigation tested the century-old “Zero-Contagion Paradox” by auditing the primary clinical, epidemiological, and autopsy records behind the standard secondary summaries (Hall 1924, MacNalty 1925/1937, Matheson Commission 1929) rather than relying on later abstracts.</p>
        ${deepDrawer(
          "deep-methods",
          "Full methods, verification protocol, downloadable datasets, and open limitations",
          "How every primary text was checked + links to both CSV datasets",
          `<ul class="el-detail-list">
            <li><b>Visual verification against original scans:</b> For Derby (1919), we did not rely on OCR text alone; we retrieved the digitized April 1920 <i>British Journal of Experimental Pathology</i> PDF (<a href="${pmcBjep1920}">PMC2047647</a>), rendered pages 91, 93, and 94, and inspected the printed autopsy lines directly (reproduced above).</li>
            <li><b>Cross-language German &amp; French primary checks:</b> For Mülheim (1922), we downloaded and searched full 1922–1924 volumes of <i>Deutsche Medizinische Wochenschrift</i>, <i>Medizinische Klinik</i>, and <i>Klinische Wochenschrift</i> on the Internet Archive, plus 1922–1938 bibliographic sweeps, confirming both John &amp; Stockebrand’s erythrocyte-damage statement and the absence of any later etiological solution. For pregnancy and vertical cases, we read the complete 11-page text of Roques (1928) plus the Royal Society discussion by Critchley and Collier, alongside Debon’s 1929 Paris doctoral thesis and the Matheson Commission’s 1929 bibliography.</li>
            <li><b>Reproducible coding and exact statistics:</b> All 16 micro-clusters, 14 macro-surveys, and 14 vertical/perinatal reports were coded into structured tables and analyzed with exact binomial and two-sided Fisher’s exact tests in Python (no asymptotic chi-square approximations for small cell counts).</li>
            <li><b>Open limitations and what still needs checking:</b> (1) <b>Kononowa’s Moscow 4-month fetal brain</b> (1920–21) is known in Western literature only through Pappenheim’s 1922 summary; locating Kononowa’s original Russian report or plates would test the single strongest histological counterexample to pure transplacental IgG. (2) <b>Marinesco’s 1921 <i>Revue Neurologique</i> paper</b> (vol. 28, pp. 1055–1061) was audited via Roques’s 1928 summary; checking Marinesco’s original gestational month and plate drawings would clarify whether his fetus was also early-gestation. (3) <b>Collier’s, Bompiani’s, and Shuman’s fatal newborns</b> had no autopsies, leaving open whether death reflected viral invasion, birth hypoxia, or severe antibody-mediated respiratory depression in a pre-ventilator era.</li>
          </ul>
          <p class="el-downloads"><b>Download the coded datasets:</b> <a href="${media}/el_clusters_dataset.csv" download>Outbreak &amp; macro-contact dataset (CSV)</a> · <a href="${media}/vertical_transmission_dataset.csv" download>Vertical &amp; pregnancy dataset (CSV)</a></p>`
        )}
      </section>`,
    },
  ];

  return `<article class="leads-page el-lead">
    <div class="lead-page-links">
      <a class="back" href="/leads">← All leads</a>
      <a class="methodology-jump" href="#methodology">Methodology &amp; datasets ↓</a>
    </div>

    <header class="el-mast">
      <div class="el-opening">
        <p class="lead-label">Global · 1916–1937 · Disease history &amp; epidemiology</p>
        <h1 class="page-title">${elTitle}</h1>
        <p class="el-deck">A century ago, “sleeping sickness” struck hundreds of thousands of people—yet almost never passed between family members. Checking the original 1920–1929 autopsy pages, German clinical reports, and maternity records exposes why the famous boarding-home outbreaks fooled historians—and opens a fresh biological test.</p>
        <p class="el-jumps">
          <a href="#cluster-split">3 cluster types</a> <span class="el-sep" aria-hidden="true">·</span>
          <a href="#derby-evidence">1920 Derby autopsy scans</a> <span class="el-sep" aria-hidden="true">·</span>
          <a href="#mulheim">1922 Mülheim poisoning</a> <span class="el-sep" aria-hidden="true">·</span>
          <a href="#pregnancy">Pregnancy &amp; newborn test</a>
        </p>
      </div>
      <figure class="el-hero-fig">
        <a class="el-scan-link" href="${img("derby-p93-full.webp")}" data-caption="Page 93 of McIntosh &amp; Turnbull’s April 1920 report on the Derby girls’ home outbreak: four teenage deaths, zero local cases, and ‘No active inflammatory reaction was present in microscpic sections.’">
          <img src="${img("derby-p93-hero.webp")}" width="747" height="795" alt="Page 93 of the April 1920 British Journal of Experimental Pathology reporting four deaths at the Derby Girls’ Home and stating that microscopic brain sections showed no active inflammatory reaction.">
        </a>
        <figcaption><i>Br. J. Exp. Pathol.</i>, April 1920, p. 93 · The Derby autopsy that contradicted the contagion legend</figcaption>
      </figure>
    </header>

    ${leadByline(
      [["Gemini 4", "Audited the 1916–1937 English, German, and French medical journals, visually verified the 1920 Derby autopsy scans, coded the cluster and pregnancy datasets, and drafted this lead; reviewed by Benjamin Breen."]],
      `<button type="button" class="el-toggle-all" id="el-toggle-all" aria-pressed="false">Expand all technical notes</button>`
    )}

    ${notedPassages(passages)}

    <dialog class="el-lightbox" id="el-lightbox" aria-label="Full-resolution primary-source scan">
      <div class="el-lightbox-bar">
        <p class="el-lightbox-caption" id="el-lightbox-caption"></p>
        <button type="button" class="el-lightbox-close" aria-label="Close scan">Close ×</button>
      </div>
      <div class="el-lightbox-stage">
        <img id="el-lightbox-img" src="" alt="">
      </div>
    </dialog>
  </article>`;
}
