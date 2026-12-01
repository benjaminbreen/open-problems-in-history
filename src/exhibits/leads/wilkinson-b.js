import { notedPassages } from "../../lib/lead-notes.js";
import { leadByline } from "../../render.js";

export const wilkinsonBTitle = "Which dictionary did Agent 13 use?";
export const wilkinsonBDescription = "James Wilkinson spied for Spain. A letter about his pay lets us test a longstanding idea about the dictionary used to hide words in his mail.";

const original = "/leads/wilkinson-dictionary";
const exhibit = "/leads/wilkinson-dictionary-b";
const portrait = "https://collections.britishart.yale.edu/catalog/tms:19619";
const paper = "https://aclanthology.org/2020.emnlp-main.471.pdf";
const archive = "https://github.com/c2huc2hu/wilkinson/blob/437b5fcb59318db743fd0385e9114ba43dec309c";
const wheeler = "https://citeseerx.ist.psu.edu/document?doi=73642940e9a47f657d8ebd1f1be05362b097a3c6&amp;repid=rep1&amp;type=pdf";
const scan = "https://oma-sivu.2.rahtiapp.fi/image/";
const reader = "https://receptionreader.com/d/1231000200?from=1785&amp;to=1800";

const passages = [
  {
    id: "river",
    body: ref => `<p>Kentucky farmers shipped their crops down the Mississippi River to New Orleans, the port that gave them access to the sea. Spain controlled the port. Wilkinson, who had traded there himself, went so far as to propose bringing Kentucky under Spanish protection. His Spanish contacts called him Agent 13.${ref}</p>`,
    note: `William R. Shepherd drew on Spanish records in <a href="https://doi.org/10.1086/ahr/9.3.490">“Wilkinson and the Beginnings of the Spanish Conspiracy”</a> (1904). See also the National Park Service’s <a href="https://www.nps.gov/sara/learn/historyculture/james-wilkinson.htm">biography</a> and James Sharples’s <a href="${portrait}">pastel portrait at Yale</a>.`,
  },
  {
    id: "natchez",
    body: ref => `<h2>A letter about his pay</h2>
      <p>Upriver from New Orleans, in what is now southwestern Mississippi, lay the Spanish-ruled town of Natchez. <a href="${archive}/apply-wordbank#L235-L292">A letter written there on March 20, 1792</a>, brought Wilkinson news of his Spanish pension. A thousand dollars would be due at the end of the year.${ref}</p>
      <p>An intercepted letter could have exposed Wilkinson. Where a stranger would have seen only numbers, his copy of the dictionary supplied the word <i>pension</i>. Here is how researchers transcribed that part of the letter.</p>
      <div class="address-specimen"><code>269.[26]-</code><p>Open the dictionary to <b>page 269</b>. The single stroke means the <b>left column</b>. Count down to the <b>26th entry</b> to find <i>pension</i>.</p></div>
      <p>Both people needed copies with the same words in the same places. For names and many common words they also kept a separate numbered list. That is why some words in the manuscript appear as a single number and others take a pair.</p>`,
    note: `The <a href="${archive}/apply-wordbank#L235-L292">researchers’ readings of the Natchez letter</a> give its date, the code for <i>pension</i> and the sum due. The National Park Service traces the changes in who <a href="https://www.nps.gov/articles/natchez.htm">governed Natchez</a>.`,
  },
  {
    id: "handwriting",
    body: ref => `<figure class="dispatch-plate">
      <figcaption><h3>Two copies of the same passage</h3><p>These details come from another letter in Wilkinson’s correspondence.${ref}</p></figcaption>
      <div class="dispatch-leaf"><span>In code</span><a href="${paper}#page=4" aria-label="View the full coded manuscript illustration"><img src="${exhibit}/dispatch-in-code.webp" width="988" height="150" alt="Three handwritten lines of numbers separated by dashes, with small marks over individual numbers."></a></div>
      <div class="dispatch-leaf"><span>With a reading written in</span><a href="${paper}#page=4" aria-label="View the full manuscript with the English reading"><img src="${exhibit}/dispatch-with-reading.webp" width="1007" height="156" alt="English words appear between rows of figures. The first line includes ‘the man you described’."></a></div>
      <p class="plate-caption">In the lower copy you can make out “the man you described” under the first row of numbers. Wherever someone supplied the English, we can tell what those numbers meant without having the book at hand.</p>
    </figure>`,
    note: `Christopher Chu, Raphael Valenti and Kevin Knight reproduce both versions in <a href="${paper}#page=4">figure 2 of their 2020 study</a>, from manuscript copies supplied by the Library of Congress. The images here are details of that figure.`,
  },
  {
    id: "readings",
    body: ref => `<h2>How much can we already read?</h2>
      <p>Some letters survive with a reading made at the time. In 2009 the historian Austin Wheeler printed both the coded and the deciphered versions of a letter Wilkinson sent in April 1797 to Manuel Gayoso de Lemos, a Spanish colonial official. Wheeler also printed a letter from 1799 for which he had only the code. The correspondents changed their code over the years, so a key to one exchange could be useless for another.</p>
      <p>In 2020, Christopher Chu, Raphael Valenti and Kevin Knight used the letters with known readings to draw up a list of numbers and their meanings. When they encountered an unfamiliar number, they could use its place in the alphabet and the sense of the sentence to suggest a word. On a letter whose English reading they had set aside to check their results, their computer recovered about three words in four. They also proposed a reading for a letter with no known decipherment. For that letter, how many words they got right remains an open question.${ref}</p>`,
    note: `Austin Travis Wheeler, <a href="${wheeler}"><i>The Scandalous General James Wilkinson</i></a> (Texas Tech, 2009), pp. 16–20 and appendices A–C. Chu, Valenti and Knight, <a href="${paper}#page=7">“Solving Historical Dictionary Codes with a Neural Language Model”</a> (2020), table 2. Their <a href="${archive}/data.txt">manuscript inventory</a> distinguishes letters with and without readings.`,
  },
  {
    id: "candidates",
    body: ref => `<h2>The search for the book</h2>
      <p>Finding a matching dictionary would let us look up the remaining words in letters that used it. Historians had long suspected John Entick’s <i>New Spelling Dictionary</i>. It was certainly used for secrets. In 1781, the American diplomat John Jay told a friend that his mail would probably be opened and named the precise London printing of Entick to buy. Wheeler proposed another possibility for Wilkinson’s Spanish correspondence, William Perry’s <i>Royal Standard English Dictionary</i>, which appeared in an American printing in 1788.${ref}</p>`,
    note: `<a href="https://oll-resources.s3.us-east-2.amazonaws.com/oll3/store/titles/2328/Jay_1530-02_EBk_v6.0.pdf#page=44">Jay’s letter of 1781</a> names the 1777 Entick and explains his own code. <a href="${wheeler}">Wheeler, pp. 16–17</a>, discusses the Entick suggestion, the separate Aaron Burr correspondence of 1806, and his reasons for considering Perry.`,
  },
  {
    id: "printings",
    body: ref => `<h2>What AI agents found</h2>
      <p>AI agents started with the published readings of the Natchez letter. Two numbers in it give unusually precise directions. On page 163, the left column should have <i>glorious</i> as its 26th entry and <i>glory</i> as its 28th. That rules out the 1788 American Perry immediately. Page 163 is still in the C’s.</p>
      <p>Entick came closer. In a London printing from 1785 there is exactly one entry between the two words, just as the letter predicts. You can see it here.</p>
      <figure class="dictionary-plate"><a href="${scan}123100020002060" aria-label="Open the full scan of page 167"><img src="${original}/glory.webp" width="667" height="281" loading="lazy" alt="The right column begins Glorification, Glorify, Glorious, Gloriously, Glory."></a><figcaption>John Entick, London, 1785. The word between <i>glorious</i> and <i>glory</i> is <i>gloriously</i>.</figcaption></figure>
      <p>The difficulty is visible at the top of the scan. This is page <b>167</b>, and the words are in the <b>right</b> column. Elsewhere in the same book, <i>advanced</i> and <i>advantageous</i> are six entries apart, again exactly as the letter predicts. But a page turn falls between them, where the letter puts both on page 7. Even changing how the pages are numbered would leave that discrepancy.${ref}</p>`,
    note: `The <a href="${archive}/wordbanks/wordbank#L207-L208">two known G words</a>; Perry’s <a href="https://books.google.com/books?id=ss0rAQAAMAAJ&amp;pg=PA163">Worcester printing, p. 163</a>; Entick’s London printing, <a href="${scan}123100020000460">p. 7</a>, <a href="${scan}123100020000470">p. 8</a> and <a href="${scan}123100020002060">p. 167</a>. The type at the head of each entry is what the agents counted.`,
  },
  {
    id: "search",
    body: ref => `<p>The agents compared more than twenty surviving copies of Entick, including later printings to see which layouts printers reused. None put both G words where the writer needed them. A separate search through the machine-readable text of 81 dictionary scans also failed to turn up both pairs the right number of pages apart. Old print is easy for software to misread, so those searches tell us less than looking at the pages themselves.${ref}</p>
      <p>These checks ruled out several once-plausible printings. The similar word order keeps other printings of Entick worth checking, though other dictionaries could share that order too. The agents have yet to identify the book or read a new dispatch with it.</p>`,
    note: `The <a href="${exhibit}/entick-copies.json">first 22 copy checks</a> link to the pages examined. The <a href="${exhibit}/dictionary-search.json">follow-up record</a> documents six more Entick printings, checks of other dictionaries, and the 81-scan search. A word inside a definition can fool a text search that is looking for an entry.`,
  },
  {
    id: "huntington",
    body: ref => `<h2>A copy still worth opening</h2>
      <p>The Huntington Library in California has a copy of Entick catalogued as about 1784. Its date falls between a 1783 printing that puts <i>glorious</i> on page 158 and the 1785 printing that puts it on 167. The date alone tells us little about the layout. A photograph of page 163 would settle whether this copy passes the first test.${ref}</p>
      <p>If <i>glorious</i> and <i>glory</i> land in the two expected places, there are independent checks near both ends of the alphabet. Page 7 should have <i>advanced</i> and <i>advantageous</i> in the same column. On page 422 the 14th entry on the right should be <i>water</i>. A book that passes all three tests would be worth trying against dozens more known words.</p>`,
    note: `The <a href="https://www.huntington.org/collections/lib-480434">Huntington catalogue, rare book 480434</a>, supplies an estimated year and no image. The <a href="https://books.google.com/books?id=jVxgAAAAcAAJ&amp;pg=PA158">1783 comparison page</a> can be read online. See also <a href="/p/wilkinson-ciphers">the open problem and its archives</a>.`,
  },
  {
    id: "viewer",
    body: ref => `<h2>Explore the 1785 dictionary</h2>
      <p>Where else might the same series of entries turn up? <i>Reception Reader</i> compares wording across eighteenth-century books. AI agents used scans available through it to examine the printed columns. The map below offers a way to pursue the search into other books.${ref}</p>
      <p>Each dot marks a passage in Entick that a computer also found in another book. Dots farther down come from later pages in Entick. The dates along the bottom belong to the other books. Blue dots are close to 1785, and the greener dots are farther away in time. Try a dot to the left of 1792 to see the two passages side by side. If the other book is a dictionary, it was already in print when the Natchez letter was written. Its page 163 is worth a look.</p>`,
    note: `David Rosson and colleagues describe the comparisons and the chart in <a href="https://doi.org/10.5334/johd.101">“Reception Reader: Exploring Text Reuse in Early Modern British Publications”</a> (2023). A dot records shared wording. To identify a codebook we also need the printed page, column and position.`,
  },
  {
    id: "reader-frame", wide: true,
    body: () => `<div class="entick-reader"><div class="reader-bar"><span>Entick · London, 1785</span><a href="${reader}">Open full-size viewer</a></div>
      <div class="reader-scroll" role="region" aria-label="Interactive dictionary comparison, scroll horizontally on small screens" tabindex="0"><iframe src="${reader}" loading="lazy" title="Reception Reader’s map of passages shared with Entick’s 1785 dictionary"></iframe></div></div>`,
  },
];

export function wilkinsonBHTML() {
  return `<article class="wilkinson-b">
    <div class="edition-nav"><a href="/leads">All leads</a><div><a href="${original}">Version A</a><span aria-current="page">Version B</span></div></div>
    <header class="wilkinson-mast">
      <div><p class="river-label">The Mississippi River · 1792</p>
        <h1>Which dictionary did <em>Agent 13</em> use?</h1>
        <p class="wilkinson-deck">In 1792, <a href="https://www.nps.gov/sara/learn/historyculture/james-wilkinson.htm">James Wilkinson</a> was a U.S. Army officer and a paid spy for Spain. AI agents used a coded letter about his pay to test an old suspicion about the dictionary he and his Spanish contacts used to hide words in their mail.</p>
      </div>
      <figure class="wilkinson-portrait"><a href="${portrait}"><img src="${original}/wilkinson-sharples.webp" width="420" height="564" alt="James Wilkinson in a blue officer’s coat, in a pastel portrait by James Sharples."></a><figcaption>James Wilkinson<br><a href="${portrait}">Portrait at Yale</a></figcaption></figure>
    </header>
    ${leadByline([["Claude Opus 5.5", "Researched the dictionary printings and drafted this lead; reviewed by Benjamin Breen."]])}
    ${notedPassages(passages)}
  </article>`;
}
