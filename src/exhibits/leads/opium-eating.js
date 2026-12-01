import { esc, leadByline } from "../../render.js";
import { scans } from "./opium-scans.js";

export const opiumTitle = "Who wrote Opium Eating (1876)?";
export const opiumDescription = "For 150 years, an early American addiction memoir has been cataloged as anonymous. A newspaper story he signed in 1894 points to Winfield Scott Neely, a drummer boy from Ohio.";

const media = "/media/leads/opium-eating";
const book = page => `https://www.loc.gov/resource/gdcmassbookdig.opiumeatingauto00phil/?sp=${page}`;
const august = "https://www.loc.gov/resource/sn82016187/1894-08-30/ed-1/?sp=1";
const september = "https://www.loc.gov/resource/sn82016187/1894-09-06/ed-1/?sp=1";
const roster = page => `https://archive.org/details/ohiowarroster04howerich/page/n${page + 13}/mode/1up`;
const ad = "https://archive.org/details/sim_publishers-weekly_1875-10-23_8_17/page/n24/mode/1up";
const photograph = "https://www.loc.gov/pictures/item/2017650849/";
const auction = "https://archive.org/details/abrahamlincolnra00litt/page/n67/mode/1up";
const manuscript = "https://i-share-alp.primo.exlibrisgroup.com/discovery/fulldisplay?docid=alma99665343505817&amp;context=L&amp;vid=01CARLI_ALP%3ACARLI_ALP";

function facsimile(id, label, url, alt, caption = "") {
  const { width, height, marks } = scans[id];
  const highlights = marks.map(([left, top, w, h]) =>
    `<span class="ink-mark" aria-hidden="true" style="left:${left}%;top:${top}%;width:${w}%;height:${h}%"></span>`).join("");
  return `<figure class="facsimile">
    <a href="${media}/${id}.webp" class="scan-zoom" data-caption="${esc(label)}" aria-label="Enlarge ${esc(label)}">
      <span class="scan-frame"><img src="${media}/${id}.webp" width="${width}" height="${height}" alt="${esc(alt)}" loading="lazy">${highlights}</span>
    </a>
    <figcaption><a href="${url}">${label}</a>${caption ? `<span>${caption}</span>` : ""}</figcaption>
  </figure>`;
}

const comparisons = [
  {
    id: "bunk", label: "The man in the next bunk",
    text: "Both writers remember two things about their own escape from smallpox. They slept beside the patient again while he was still healing, and they could remember roughly how long it had been since their own vaccination. The book puts it at about thirteen years. Neely recalled fourteen.",
    left: ["danville-book", "Opium Eating, p. 17", book(23), "The anonymous writer recalls sharing the sick man’s bunk before and after his hospital stay, about thirteen years after his own vaccination.", "“with his sores but partially healed up”"],
    right: ["danville-neely", "National Tribune, August 30, 1894, p. 1", august, "Neely identifies Brown, describes vaccination on both arms and Brown’s return with scabs, and says they shared a bunk again.", "“Again we bunked together. I did not take smallpox, and had not been vaccinated for 14 years.”"],
  },
  {
    id: "brown", label: "Vaccinated on both arms",
    text: `Both men remember their bunkmate being vaccinated on both arms. In the book a large scab forms on each arm. In the newspaper Neely says the vaccination “took vigorously.” Both say the bunkmate caught smallpox anyway. Only Neely gives his name and regiment. <a class="cite" href="${media}/brown-name.webp">See the line naming Brown of the 52nd Ohio.</a>`,
    left: ["arms-book", "Opium Eating, p. 16", book(22), "A man with whom the writer bunked develops a scab on each arm after vaccination.", "“a very large scab developing upon each arm”"],
    right: ["arms-neely", "National Tribune, August 30, 1894, p. 1", august, "Neely recalls that Brown had himself vaccinated on both arms, that the vaccination took vigorously, and that Brown caught smallpox.", "“Brown had himself vaccinated on both arms, and it took vigorously”"],
  },
  {
    id: "drummer", label: "A drummer at sixteen",
    text: "The anonymous author gives his age, year and reason for enlisting as a drummer. Neely supplies the day, town, company and regiment. Both men say they were sixteen. Ohio’s roster gives Neely’s age as eighteen.",
    left: ["enlistment-book", "Opium Eating, p. 13", book(19), "The opening lines say that in 1861 a boy of sixteen enlisted as a drummer.", "“a well and hearty boy of sixteen”"],
    right: ["enlistment-neely", "National Tribune, August 30, 1894, p. 1", august, "By W. S. Neely, Covington, Ky. He enlisted from New Philadelphia on September 7, 1861, aged sixteen.", "“from New Philadelphia, O., being at that time 16 years old”"],
  },
  {
    id: "battle", label: "Taking a gun into battle",
    text: "A drummer taking up a gun at Stones River would be a useful clue by itself. Both men say they did it a second time at Chickamauga, in Georgia. Both give September 19 as the date of capture. Ohio’s roster puts it a day later.",
    left: ["capture-book", "Opium Eating, p. 14", book(20), "The author took a sick man’s gun and was captured on the first day of the battle, September 19, 1863.", "“I took a sick man’s gun and accoutrements”"],
    right: ["capture-neely", "National Tribune, August 30, 1894, p. 1", august, "Neely took a gun at Stone River and again at Chickamauga, where he dates his capture September 19.", "“at the battle of Stone River I took a gun and fought with my company”"],
  },
  {
    id: "annapolis", label: "The stretcher at Annapolis",
    text: "The two accounts follow the same route out of captivity. After illness near Wilmington, North Carolina, each man went north by sea. Both remember the stretcher that carried them off the boat and the particular building where they were treated. The book’s next chapter compares the writer’s skin to that of the biblical Lazarus. Neely called his own skin “lazar-like.”",
    left: ["annapolis-book", "Opium Eating, p. 49", book(55), "At Annapolis the author was carried on a stretcher from the boat to a hospital in one of the Naval School buildings.", "“a stretcher from the boat to a hospital in one of the Naval School buildings”"],
    right: ["annapolis-neely", "National Tribune, September 6, 1894, p. 1", september, "Neely describes a stretcher taking him from the boat to one of the Naval School Hospitals, and describes his skin.", "“carried on a stretcher from the boat to one of the Naval School Hospitals”"],
  },
];

export function opiumHTML() {
  const reader = comparisons.map((c, i) => `<details class="comparison" id="${c.id}" name="neely-passages"${i === 0 ? " open" : ""}>
    <summary>${c.label}</summary><p>${c.text}</p>
    <div class="facing-pages">${facsimile(...c.left)}${facsimile(...c.right)}</div>
  </details>`).join("");
  return `<article class="leads-page neely">
    <a class="back" href="/leads">← All leads</a>
    <header class="neely-mast">
      <div><h1 class="page-title">Who wrote <i>Opium Eating</i> <span>(1876)?</span></h1>
      <p class="neely-deck">${opiumDescription}</p></div>
      <figure class="opening-photo"><a href="${photograph}"><img src="${media}/andersonville.webp" width="1580" height="1066" alt="Hundreds of low shelters crowd the ground inside the wooden stockade at Andersonville."></a>
      <figcaption>Andersonville, Georgia, August 17, 1864. A. J. Riddle photographed the prison while Neely was held there. <a href="${photograph}">Library of Congress, detail.</a></figcaption></figure>
    </header>
    ${leadByline([["Fable 5.2", "Built the roster search and drafted the opening."], ["GPT-6.2 Astra", "Traced Neely’s signed account, checked the printed records, and wrote the expanded lead."]], '<a href="#evidence">Compare the accounts ↓</a><a href="#method">How we found him ↓</a>')}
    <div class="opening-grid">
    <div class="narrative">
      <p>In October 1875 a Philadelphia publisher advertised a small book for a dollar. Its title was <i><a href="${book(11)}">Opium Eating: An Autobiographical Sketch</a></i>. The title page bore the date 1876. Where the author’s name should have been, it said only “By an Habituate.”</p>
      <p>The book tells a simple and terrible story. In 1861 the author was sixteen, too young to enlist as a private, so he joined the Union army as a drummer. Two years later he picked up a sick man’s gun and marched into the battle of Chickamauga, where he was captured on the first day. He spent the next year and a half in Confederate prisons, including Andersonville. “On getting home and taking an inventory of myself,” he wrote, “I found that I was but a skeleton.”</p>
      <p>His stomach gave him pain whenever he ate. Then came the headaches, every morning around nine. In 1867 a doctor in his town offered to treat him with injections. The young man had one request. Whatever was in the syringe, it must contain no opium or morphine. The doctor held up a vial of clear liquid and assured him it contained neither. Only months later, when he walked in on the doctor mixing a dose, did the man learn he had been taking morphine all along. By then, as the time for his next injection drew near, he felt restless and could scarcely get anything done. <a class="cite" href="${book(62)}">Read his account.</a></p>
      <p>Historians of addiction have drawn on the book because it lets us hear what happened after a soldier went home, in the words of the man who lived it. Historian Jonathan S. Jones cites its author as “Unknown.” Project Gutenberg lists him as “Anonymous.” <a class="cite" href="https://www.chstm.org/news/mind-prostrate-physicians-opiates-and-insanity-civil-wars-aftermath">Jones’s research</a> · <a class="cite" href="https://www.gutenberg.org/ebooks/43012">Gutenberg catalog</a></p>
      <p>His name was almost certainly <strong><a href="${roster(590)}">Winfield Scott Neely</a></strong>. He came from New Philadelphia, Ohio, and served in Company A of the 51st Ohio Infantry. He later practiced law across the river from Cincinnati, in Covington, Kentucky.</p>
    </div>
    <aside class="title-aside">${facsimile("title-page","Philadelphia title page, 1876",book(11),"Opium Eating. An Autobiographical Sketch. By an Habituate. Philadelphia, 1876.","The publisher had already advertised the book on October 23, 1875.")}<a class="cite" href="${ad}">See the October advertisement.</a></aside>
    </div>
    <div class="opening-grid story-grid"><div class="narrative book-to-paper">
      <h2>The story he signed</h2>
      <p>In 1894 the <i>National Tribune</i>, a weekly paper for Union veterans, printed Neely’s two-part account of his time as a prisoner. Both installments ran on the front page. “I enlisted as a drummer in Co. A, 51st Ohio,” it begins. Neely recalled taking a gun at Stones River, doing the same at Chickamauga, and being captured there on September 19, 1863. The anonymous author gives the same sequence. <a class="cite" href="${august}">August 30 issue</a> · <a class="cite" href="${september}">September 6 issue</a></p>
      <p>Many soldiers could have told a broadly similar story. The match that matters is a small one. In the prison at Danville, Virginia, the anonymous author shared a bunk with a man who had himself vaccinated against smallpox on both arms. The vaccination took. The man caught smallpox anyway. When he came back from the hospital “with his sores but partially healed up,” the author went back to sleeping beside him. He never caught the disease.</p>
      <p>Neely tells the story from the same side of the bunk. He remembers the scabs on the man’s skin when he returned. “Again we bunked together,” he writes. He even supplies the name the book left out. His bunkmate was Brown, of the 52nd Ohio.</p>
      <p>There is one subject Neely passes over in the newspaper. He says he came home “with a constitution permanently shattered, and with ailments out of place to mention here.” In the book, those ailments fill the remaining chapters.</p>
    </div>
    <aside class="silence-aside">${facsimile("silence","Neely’s closing lines, September 6, 1894",september,"The printed column reads: with a constitution permanently shattered, and with ailments out of place to mention here.")}</aside></div>
    <section class="evidence-room" id="evidence">
      <div class="evidence-heading"><h2>Read the two accounts side by side</h2><label class="highlight-control"><input type="checkbox" id="neely-highlights" checked> Show highlights</label></div>
      <p class="reader-help">Choose an episode to compare the passages. Select a clipping to enlarge it, or follow its caption to the full page.</p>${reader}
    </section>
    <section class="neely-method" id="method">
      <h2>How we found Neely</h2>
      <p>The anonymous book names two battles, five places of imprisonment and a hospital. It also tells us that the writer enlisted as a drummer. The first search assembled 86 Union infantry regiments that fought at both Stones River and Chickamauga. A search of the National Park Service’s soldier index returned 3,176 records for musicians, drummers, fifers and buglers in those regiments. Some regiments were missing from the list. Plenty of soldiers shared the right occupation. <a class="cite" href="${media}/regiments.tsv" download>Regiment list (TSV)</a> · <a class="cite" href="${media}/musicians.tsv" download>Musician records (TSV)</a></p>
      <p>Matching those names against state rosters turned up Neely, along with a Wisconsin musician named Herschel Smalley and several other plausible men. Neely initially looked like a poor fit. The searchable text of the Ohio roster scrambled its columns, and an early reading made him a corporal. On the printed page, the word “Musician” sits beside George Taxis. The “do.” beside Neely, on the very next line, means “ditto.” He too was a musician.</p>
      ${facsimile("roster","Official Roster of the Soldiers of the State of Ohio, vol. IV, p. 590",roster(590),"George Taxis is entered as musician. Winfield S. Neely’s line repeats his rank, gives an age of 18, and records capture September 20, 1863, and discharge April 26, 1865.")}
      <p>Two discrepancies survive a careful reading. The state says Neely enlisted at eighteen and was captured on September 20. Both first-person accounts say sixteen and September 19. We have kept those differences in view. The roster also records a date that appears in Neely’s newspaper account, his discharge on April 26, 1865.</p>
      <p>The decisive step was to look for something each candidate had written. Larry Stevens’s bibliography of the 51st Ohio lists an article by W. S. Neely called “In the Hands of the Philistines.” It gives the newspaper and both issue dates. Following that citation led to Brown’s bunk, the stretcher at Annapolis, and the signature on the front page. <a class="cite" href="https://ohiocivilwar.com/cw51.html">Stevens’s regimental bibliography.</a></p>
      <h3>Names the book leaves out</h3>
      <p>Could Neely have borrowed the prison story from a copy of <i>Opium Eating</i>? He gives details a reader of the book could never have supplied from its pages. He remembers an older man in his own company, “Uncle” John Ditto, dying at Andersonville. The Ohio roster lists a forty-five-year-old John Ditto who enlisted the same day as Neely, was captured at Chickamauga and died at Andersonville on September 2, 1864.</p>
      ${facsimile("ditto","Ohio roster, vol. IV, p. 591",roster(591),"John Ditto, age 45, captured at Chickamauga and died at Andersonville on September 2, 1864.")}
      <p>Neely also names two men who helped make or sell chessmen in prison. His company roster includes Martin C. Rogers and John K. P. Ferrell. Neely remembered the second man as <i>James</i> K. Polk Ferrell. The records confirm the surname and unusual initials and leave a disagreement over his first name. <a class="cite" href="${roster(591)}">Ferrell’s entry</a> · <a class="cite" href="${roster(593)}">Rogers’s entry</a></p>
      <p>A different set of records follows Neely home. In March 1876 a member of Congress introduced a bill seeking a pension for Winfield S. Neely of Company A. In 1895 the Covington directory lists him as an attorney who handled pension business. A biographical sketch of his daughter Ruth, herself a journalist, gives her father’s full name, Winfield Scott Neely, and his hometown, New Philadelphia. <a class="cite" href="https://www.govinfo.gov/content/pkg/GPO-CRECB-1876-pt2-v4/pdf/GPO-CRECB-1876-pt2-v4-26.pdf#page=17">Pension bill</a> · <a class="cite" href="https://apps.cincinnatilibrary.org/citydirectory/WilliamsCovingtonNewportDirectory_1895.pdf#page=153">City directory</a> · <a class="cite" href="https://archive.org/details/womenofohiorecor03neel/page/n398/mode/1up">Ruth Neely’s family sketch</a></p>
    </section>
    <section class="neely-method" id="prior">
      <h2>Did anyone name him at the time?</h2>
      <p>We have found no earlier source that explicitly credits Neely with <i>Opium Eating</i>. The publisher’s announcement called the author a drummer boy and described his imprisonment at Andersonville. Anyone who had served with him might have recognized him. As late as the firm’s July 1876 catalog, it still offered the book under the name on its title page. <a class="cite" href="https://archive.org/details/publisherstradel1876unse/page/n426/mode/1up">Publisher’s catalog, p. 15.</a></p>
      ${facsimile("publisher","Publishers’ Weekly, October 23, 1875, p. 675",ad,"The publisher advertises Opium Eating by an Habituate in cloth for one dollar, and identifies the writer as a former drummer boy and prisoner.")}
      <p>We searched the digitized text of 96 pages from 24 issues of two Covington papers, the <i>Journal</i> and the <i>Ticket</i>, from October 1875 to January 1876. The legible hits for “opium eating” advertised treatments. Two issues of the <i>Ticket</i> were missing, and machine searches can overlook faint type. The New Philadelphia papers survive on microfilm. In Kentucky there is also a funeral item indexed under W. S. Neely on February 14, 1913. We have seen its index entry. What the article says about his writing remains open. <a class="cite" href="https://kdl.kyvl.org/digital/collection/Kenton-nkni/id/278632/">Funeral index entry</a> · <a class="cite" href="https://www.tuschs.org/our-collection.html">Ohio newspaper holdings</a></p>
      ${facsimile("auction","John Scripps Little sale, June 1933, lot 512",auction,"The entry names Winfield Scott Neely and describes a signed manuscript of 88 pages on eighteen months spent in Confederate prisons.",`The Abraham Lincoln Presidential Library in Springfield, Illinois, holds the manuscript and dates it to 1875. An older bibliography gives 1877. <a href="${manuscript}">Library record, SC 1095</a> · <a href="https://archive.org/details/descriptivebibli0000burt">1966 bibliography</a>`)}
      <p>Winfield Scott Neely’s newspaper story gives us a name for the author of <i>Opium Eating</i>. The next step is to set his handwritten prison memoir beside the book. Are those 88 pages a draft of its opening chapters? The first scene to look for is Brown’s return to the bunk at Danville.</p>
    </section>
    <dialog class="neely-viewer" aria-labelledby="neely-viewer-title"><header><h2 id="neely-viewer-title"></h2><form method="dialog"><button aria-label="Close enlarged clipping">Close ×</button></form></header><div class="viewer-body" tabindex="0" role="region" aria-label="Enlarged clipping"></div><div class="viewer-tools"><button type="button" class="magnify" aria-pressed="false">Magnify</button><a class="viewer-source" href="#evidence">Open full archival page ↗</a></div></dialog>
  </article>`;
}
