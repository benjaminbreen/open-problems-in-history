import { notedPassages } from "../../lib/lead-notes.js";
import { leadByline } from "../../render.js";

export const jamesDuboisTitle =
  "Did William James and W.\u00a0E.\u00a0B.\u00a0Du\u00a0Bois influence one another more than previously thought?";
export const jamesDuboisDescription =
  "Historians have long debated how much W. E. B. Du Bois’s idea of “double-consciousness” owed to his Harvard teacher William James. Searches across digitized Harvard newspapers, Du Bois’s student manuscripts, and 1890s–1900s newspapers turn up a previously uncited 1891 Harvard essay prompt assigning “double consciousness” alongside James’s “The Hidden Self,” a contemporary 1899 press witness to James’s praise of Du Bois, an exact 1889 date for Du Bois’s “fourth dimension of color” satire, and fresh evidence on James’s 1903 anti-lynching turn—alongside a blunt 1907 counter-example.";

const media = "/media/leads/james-dubois";
const img = (f) => `${media}/${f}`;

const crimsonOct1891 = "https://www.thecrimson.com/article/1891/10/20/english-c-1-is-mohammedanism-now/";
const crimsonFeb1891 = "https://www.thecrimson.com/article/1891/2/11/english-c-the-attention-of-members/";
const crimsonJun1891 = "https://www.thecrimson.com/article/1891/6/16/a-letter-from-professor-james-to/";
const crimsonJan1890 = "https://www.thecrimson.com/article/1890/1/16/fact-and-rumor-there-is-an/";
const crimsonMay1890 = "https://www.thecrimson.com/article/1890/5/15/the-philosophical-department-for-1890-91-the/";
const credoPhil4 = "https://credo.library.umass.edu/view/full/mums312-b230-i008";
const credoHarvardNotes = "https://credo.library.umass.edu/view/full/mums312-b230-i011";
const credoSupper = "https://credo.library.umass.edu/view/full/mums312-b003-i123";
const credo1903 = "https://credo.library.umass.edu/view/full/mums312-b003-i125";
const credo1907 = "https://credo.library.umass.edu/view/full/mums312-b003-i126";
const scribnersIA = "https://archive.org/details/sim_scribners-magazine_1890-03_7_3/page/361/mode/2up";
const binetIA = "https://archive.org/details/ondoubleconscio01binegoog/page/n32/mode/1up";
const locSeattle = "https://www.loc.gov/resource/sn83045604/1899-05-29/ed-1/?sp=4";
const locAppeal = "https://www.loc.gov/resource/sn83016810/1903-07-04/ed-1/?sp=2";
const locWilmington = "https://www.loc.gov/resource/sn91068367/1903-08-11/ed-1/?sp=7";
const locEssex = "https://www.loc.gov/resource/sn84023416/1907-02-22/ed-1/?sp=1";
const yaleThesis = "https://collections.library.yale.edu/catalog/10191170";

const DOSSIER_ITEMS = [
  {
    id: "phil4-4th-dim",
    date: "Spring 1889",
    direction: "james-to-dubois",
    directionLabel: "James → Du Bois",
    title: "“We have a 4th moral dimension separating us from animal”",
    source: "Du Bois, Philosophy IV notebook, pp. 29–30 (UMass Amherst, MS 312, mums312-b230-i008)",
    sourceUrl: credoPhil4,
    crop: "phil4-p30-4th-dim.webp",
    full: "phil4-p30-full.webp",
    w: 1200,
    h: 616,
    alt: "Du Bois’s pencil notes from William James’s Philosophy IV lecture writing that we have a 4th moral dimension separating us from animals and are cut off from part of the universe.",
    quote:
      "“every sensible man must say, We have a 4th moral dimension separating us from animal. Thus we are cut off certainly from the whole universe only part of which we see.”",
    note:
      "At the bottom of the facing page (p. 29), Du Bois wrote down James’s reference to “C. H. Hinton, Scientific Romances ‘4th dimention.’” Scholars (Zamir 1995; Lee 2019) already noted this pairing, though earlier printed transcriptions read “entirely” where the pencil clearly writes “certainly.”",
  },
  {
    id: "vacation-1889",
    date: "Spring 1889",
    direction: "james-to-dubois",
    directionLabel: "James → Du Bois",
    title: "“The fourth dimension of color”—and the ink line that fixes the date to 1889",
    source: "Du Bois, “Harvard notes” / “A Vacation Unique,” pp. 8 & 10 (UMass Amherst, MS 312, mums312-b230-i011)",
    sourceUrl: credoHarvardNotes,
    crop: "vacation-p10-1889-date.webp",
    full: "vacation-p10-full.webp",
    w: 1200,
    h: 1345,
    alt: "Handwritten ink page of Du Bois’s satire A Vacation Unique stating the lampblack veneer will drop off in time to register Harvard ’90 on Sept 26, 1889, followed by the phrase the fourth dimension of color.",
    quote:
      "“this veneer will last just three mos at which date without further ado like the one-hoss shay it will all drop off just in time for you to register, ‘Harvard ’90’ Sept 26, ’1889. … your ordinary jackass may go through the world gratis by your jackass with the fourth dimension of color…”",
    note:
      "Francis Broderick dated this unpublished satire to June 1891. Du Bois’s own ink registration date—“Harvard ’90” Sept. 26, 1889—moves it back two years into the exact spring term when Du Bois was taking James’s Philosophy IV.",
  },
  {
    id: "lecture-amen",
    date: "May 1889",
    direction: "james-to-dubois",
    directionLabel: "James → Du Bois",
    title: "“Lecture Amen!”: nitrous oxide and an “island in a vast sea of consciousness”",
    source: "Du Bois, Philosophy IV notebook, p. 56 (UMass Amherst, MS 312, mums312-b230-i008)",
    sourceUrl: credoPhil4,
    crop: "phil4-p56-lecture-amen.webp",
    full: "phil4-p56-full.webp",
    w: 1200,
    h: 1053,
    alt: "Du Bois’s pencil notes headed Lecture Amen recording William James’s account of nitrous oxide gas leaving the impression that consciousness is an island in a vast sea of consciousness.",
    quote:
      "“Lecture Amen! … N.O. gas which left on me the impression that our consciousness is but an island in a vast sea [or sea-flood] of consciousness. We must then take into account that there is little we know & more knowlege may do away with contradictions.”",
    note:
      "Here “me” is James speaking in the first person about his own nitrous-oxide experiments. Du Bois heard James describe consciousness as an island inside a larger sea twenty years before James printed his famous “mother-sea” image in 1909.",
  },
  {
    id: "scribners-1890",
    date: "March 1890",
    direction: "james-to-dubois",
    directionLabel: "James → Du Bois",
    title: "William James’s “The Hidden Self” on “the secondary consciousness”",
    source: "William James, “The Hidden Self,” Scribner’s Magazine 7, no. 3 (March 1890), pp. 361 & 368",
    sourceUrl: scribnersIA,
    crop: "scribners-1890-p368.webp",
    full: "scribners-1890-p368-full.webp",
    w: 995,
    h: 2162,
    alt: "Printed column from page 368 of William James’s March 1890 Scribner’s Magazine essay The Hidden Self discussing Pierre Janet’s book and automatic writing as proof of the secondary consciousness.",
    quote:
      "“This simultaneous coexistence of the different personages into which one human being may be split is the great thesis of M. Janet’s book. … This proof by automatic writing of the secondary consciousness’s existence is the most cogent and striking one…”",
    note:
      "Published during Du Bois’s senior spring while he was enrolled in James’s second course (Philosophy 2), this is the exact article assigned nineteen months later in the October 20, 1891 Harvard Crimson forensic prompt on “double consciousness.”",
  },
  {
    id: "binet-1890",
    date: "1890",
    direction: "james-to-dubois",
    directionLabel: "James → Du Bois",
    title: "Alfred Binet’s On Double Consciousness cites James’s own experiments",
    source: "Alfred Binet, On Double Consciousness: Experimental Psychological Studies (Chicago: Open Court, 1890), p. 20",
    sourceUrl: binetIA,
    crop: "binet-1890-p20.webp",
    full: "binet-1890-p20-full.webp",
    w: 1100,
    h: 1046,
    alt: "Printed page 20 of Alfred Binet’s 1890 book On Double Consciousness noting that Professor William James recently sent him curious experiments performed upon normal individuals.",
    quote:
      "“Professor William James has recently sent me a work in which he recapitulates certain very curious experiments performed by him upon normal individuals, or, at least, individuals who were supposed to be such.”",
    note:
      "The English-language book that put “double consciousness” directly on its title page appeared in 1890—the year Du Bois graduated from Harvard—and highlighted James’s own planchette experiments on “normal individuals,” not just French clinical patients.",
  },
  {
    id: "supper-1891",
    date: "9 February 1891",
    direction: "james-to-dubois",
    directionLabel: "James → Du Bois",
    title: "“Won’t you come to a philosophical supper on Saturday?”",
    source: "William James to W. E. B. Du Bois, 9 February 1891 (UMass Amherst, MS 312, mums312-b003-i123)",
    sourceUrl: credoSupper,
    crop: "wj-supper-1891.webp",
    full: "wj-supper-1891.webp",
    w: 1300,
    h: 2004,
    alt: "Handwritten note from William James at 95 Irving Street, Cambridge, dated February 9, 1891, inviting Mr. Du Bois to a philosophical supper on Saturday, February 14.",
    quote:
      "“95 Irving St. Cambr., Feb 9th 1891. Dear Mr Du Bois, Won’t you come to a philosophical supper on Saturday, Feb 14th, at half past seven o’clock? Yours truly, William James.”",
    note:
      "Written during Du Bois’s first graduate year at Harvard—the same week American newspapers were reprinting James’s “Dual Personality” talk on Ansel Bourne, and two days before the Crimson’s English C notice paired Hypnotism with the Dred Scott decision.",
  },
  {
    id: "seattle-1899",
    date: "29 May 1899",
    direction: "james-to-dubois",
    directionLabel: "James → Du Bois",
    title: "“Having ‘the keenest mind in the university’”",
    source: "“A Negro’s Final Word,” The Seattle Post-Intelligencer, 29 May 1899, p. 4 (Library of Congress)",
    sourceUrl: locSeattle,
    crop: "seattle-1899-keenest.webp",
    full: "seattle-1899-full.webp",
    w: 327,
    h: 774,
    alt: "Newspaper column titled A Negro’s Final Word from The Seattle Post-Intelligencer of May 29, 1899, reporting that Prof. William James once spoke of Du Bois as having the keenest mind in the university.",
    quote:
      "“Prof. William James, the psychologist, once spoke of him as having ‘the keenest mind in the university and one of the keenest that had ever been in the university.’”",
    note:
      "Reported speech without a named source, so it cannot be treated as a verified verbatim quote from James. What it proves is that this reputation was already in print during both men’s lifetimes—four years before Souls and forty-one years before Dusk of Dawn.",
  },
  {
    id: "dubois-1903",
    date: "[12 June 1903]",
    direction: "dubois-to-james",
    directionLabel: "Du Bois → James",
    title: "“I wanted in this case simply to reveal fully the other side of the world”",
    source: "W. E. B. Du Bois to William James, [12 June 1903] (UMass Amherst, MS 312, mums312-b003-i125)",
    sourceUrl: credo1903,
    crop: "dubois-to-wj-1903.webp",
    full: "dubois-to-wj-1903.webp",
    w: 1300,
    h: 1960,
    alt: "Handwritten letter from W. E. B. Du Bois at Atlanta University to Professor William James thanking him for reading his book and writing that he is tuned to an aggressive and unquenchable hopefulness.",
    quote:
      "“It was very kind of you to read my book & write me so appreciative a letter. You must not think I am personally wedded to the ‘minor key’ business — on the contrary I am tuned to a most aggressive & unquenchable hopefulness. I wanted in this case simply to reveal fully the other side of the world.”",
    note:
      "An archivist later penciled “[1906]” at the top of the page, while editors date the letter to June 12, 1903, six days after James sent Souls of Black Folk to his brother Henry calling it “a decidedly moving book.”",
  },
  {
    id: "wilmington-1903",
    date: "11 August 1903",
    direction: "dubois-to-james",
    directionLabel: "Du Bois → James",
    title: "James’s “public spoil” anti-lynching warning reprinted in Wilmington, N.C.",
    source: "“How to Put Down Lynching,” The Semi-Weekly Messenger (Wilmington, N.C.), 11 August 1903, p. 7 (reprinting The Nation, 30 July 1903)",
    sourceUrl: locWilmington,
    crop: "wilmington-1903-lynching.webp",
    full: "wilmington-1903-full.webp",
    w: 367,
    h: 1349,
    alt: "Newspaper column How to Put Down Lynching in the August 11, 1903 Wilmington Messenger quoting Prof. William James on lynching as a profound social disease and the notion that any negro accused of crime is public spoil.",
    quote:
      "“the prime initiative of all this shameful access of lynching has been, as Professor James says, the notion which has spread with ‘appalling rapidity,’ that ‘any negro accused of crime is public spoil, to be played with as long as the fun lasts.’”",
    note:
      "Six weeks after reading Souls, James published his sharpest public condemnation of lynching in the Springfield Republican (July 23, 1903). Within weeks it was quoted from Vermont and Minnesota to Alabama, Texas, and Wilmington, North Carolina—five years after Wilmington’s 1898 coup.",
  },
  {
    id: "essex-1907",
    date: "22 February 1907",
    direction: "counter",
    directionLabel: "Counter-evidence",
    title: "“Convert their deific verbiage into negro minstrel talk”",
    source: "“A Spirit’s Message,” Essex County Herald (Island Pond, Vt.), 22 February 1907, p. 1 (Library of Congress)",
    sourceUrl: locEssex,
    crop: "essex-1907-piper.webp",
    full: "essex-1907-full.webp",
    w: 319,
    h: 576,
    alt: "Front-page newspaper article A Spirit’s Message from the February 22, 1907 Essex County Herald reporting that William James joked to Richard Hodgson about turning trance spirits’ deific verbiage into negro minstrel talk.",
    quote:
      "“It developed that at one time Professor James of the department of psychology at Harvard university had said to Dr. Hodgson that if he only used a little tact he could make the trance personalities or spirits ‘convert their deific verbiage into negro minstrel talk.’”",
    note:
      "Checking the scan caught an OCR error: the digital text read “deilio” (earlier guessed as “[idiotic]”), while print reads “deific.” Printed three months before James’s warm May 23, 1907 letter to Du Bois, the remark shows the casual racial condescension that still ran through James’s private circle.",
  },
];

const COMPARATOR_TABS = [
  {
    id: "fourth-dim",
    label: "1. The fourth dimension (1889)",
    leftHeading: "James’s Phil IV lecture (Du Bois’s notebook, pp. 29–30)",
    leftImg: "phil4-p30-4th-dim.webp",
    leftFull: "phil4-p30-full.webp",
    leftAlt: "Du Bois’s pencil notes in his Philosophy IV notebook: We have a 4th moral dimension separating us from animal.",
    leftCaption: "UMass MS 312, mums312-b230-i008, p. 30. The preceding page (p. 29) cites C. H. Hinton’s Scientific Romances.",
    leftQuote:
      "“We have a 4th moral dimension separating us from animal. Thus we are cut off certainly from the whole universe only part of which we see.”",
    rightHeading: "Du Bois’s satire “A Vacation Unique” (spring 1889, pp. 8 & 10)",
    rightImg: "vacation-p8-introspection.webp",
    rightFull: "vacation-p8-full.webp",
    rightAlt: "Du Bois’s handwritten ink draft on page 8 of A Vacation Unique mentioning Introspection and Fourth Dimension and Flatland.",
    rightCaption: "UMass MS 312, mums312-b230-i011, p. 8. Two pages later, p. 10 pins the date to “Harvard ’90” Sept. 26, 1889.",
    rightQuote:
      "“you will be in position to solve in a measure the problems of Introspection and Fourth Dimension, for you will have an opportunity of beholding yourself … and beholding parts of character invisible to the general run of men, and your view of mankind in general will have a striking resemblance to the view which Mr. Field of Flatland had of Mr Dash’s of Lineland intestines.”",
    takeaway:
      "Scholars already knew both manuscripts existed, but Francis Broderick dated the satire to 1891. Fixing it to spring 1889 shows Du Bois reworking James’s classroom metaphor into a story about racial double-sight in the very weeks he heard the lecture.",
  },
  {
    id: "nitrous",
    label: "2. The “vast sea” of consciousness (1889)",
    leftHeading: "James’s closing lecture (“Lecture Amen!”, p. 56)",
    leftImg: "phil4-p56-lecture-amen.webp",
    leftFull: "phil4-p56-full.webp",
    leftAlt: "Du Bois’s pencil notes titled Lecture Amen describing N.O. gas leaving the impression that consciousness is an island in a vast sea of consciousness.",
    leftCaption: "UMass MS 312, mums312-b230-i008, p. 56. Oral lecture version of James’s nitrous-oxide experiment.",
    leftQuote:
      "“N.O. gas which left on me the impression that our consciousness is but an island in a vast sea [sea-flood?] of consciousness.”",
    rightHeading: "James’s Phil IV reference to Hinton (p. 29)",
    rightImg: "phil4-p29-hinton.webp",
    rightFull: "phil4-p29-full.webp",
    rightAlt: "Lower half of page 29 of Du Bois’s Philosophy IV notebook citing Hegel, Spinoza, Buddha, and C. H. Hinton’s Scientific Romances 4th dimention.",
    rightCaption: "UMass MS 312, mums312-b230-i008, p. 29. Notice “machine or consciousness” just above Lecture XX.",
    rightQuote:
      "“(Hegel, Spinoza, Buddha) C. H. Hinton, Scientific Romances ‘4th dimention’) That there is a fourth dimension…”",
    takeaway:
      "Du Bois did not encounter James’s interest in altered consciousness only later in print. In May 1889 he sat in Philosophy IV and took down James’s first-person account of nitrous oxide twenty years before James published the “mother-sea” image.",
  },
  {
    id: "african-church",
    label: "3. “(African church)” in the margin (1889)",
    leftHeading: "Du Bois’s sole racial gloss in Phil IV (p. 35)",
    leftImg: "phil4-p35-african-church.webp",
    leftFull: "phil4-p35-full.webp",
    leftAlt: "Top of page 35 of Du Bois’s Philosophy IV notebook with the parenthetical gloss African church beside ordinary compromise religion.",
    leftCaption: "UMass MS 312, mums312-b230-i008, p. 35. Du Bois’s only explicit racial marker in the entire notebook.",
    leftQuote:
      "“think ordinary compromise religion flat &c (African church) Almost all philosophers, metaphysicians, have believed in determinism…”",
    rightHeading: "Du Bois’s graduating class at Harvard (June 1890)",
    rightImg: "dubois-harvard-1890.webp",
    rightFull: "dubois-harvard-1890.webp",
    rightAlt: "Group portrait of the six Harvard College Class of 1890 commencement speakers in academic gowns, with W. E. B. Du Bois seated at far right.",
    rightCaption: "Harvard Class of 1890 commencement speakers (Du Bois seated far right). UMass Amherst, MS 312.",
    rightQuote:
      "In June 1890—the week James posted a signed Crimson notice returning the year’s blue books—Du Bois delivered his commencement oration on Jefferson Davis before national reporters.",
    takeaway:
      "Even inside a dense lecture on Martineau, determinism, and Charles Renouvier, Du Bois was already testing James’s psychology of religious temperament against Black church life—a thread that would resurface in “Of the Faith of the Fathers” in 1903.",
  },
];

export function jamesDuboisHTML() {
  const passages = [
    {
      id: "question",
      body: (ref) => `<h2>Why the record looked one-sided</h2>
        <p>Every biography of W. E. B. Du Bois gives William James an important role during Du Bois’s years at Harvard (1888–1892). Du Bois took two courses with him, visited his house on Irving Street, and in his later memoirs called James “my friend and guide to clear thinking.” For more than thirty years, historians have also noted the striking overlap between James’s 1890 writings on split selves and Du Bois’s famous description of “double-consciousness” in <i><a href="https://www.loc.gov/item/03011173/">The Souls of Black Folk</a></i> (1903).${ref}</p>
        <p>Still, the archival trail was thinner than the legend. Aside from James’s June 1903 letter calling <i>Souls</i> “a decidedly moving book” by “a mulatto ex-student of mine,” nearly all claims that James saw Du Bois as an exceptional student came from Du Bois’s own reminiscences written after 1940. Nor had anyone shown “double consciousness” actually being taught or assigned as student work on Harvard’s campus while Du Bois lived there.</p>
        <p>Three systematic searches across digitized Harvard student newspapers, Du Bois’s student manuscripts at UMass Amherst, and newly available 1865–1905 American newspapers do not rewrite the whole story—existing scholars got much of the outline right. What they add is a sharper, two-way paper trail: new campus and press evidence running from James to Du Bois, a tighter six-week timeline running from Du Bois back to James in 1903, and a blunt 1907 newspaper item that keeps the relationship from being idealized.</p>`,
      note: `Key baseline studies: Dickson D. Bruce Jr., “W. E. B. Du Bois and the Idea of Double Consciousness,” <i>American Literature</i> 64.2 (1992); Shamoon Zamir, <i>Dark Voices: W. E. B. Du Bois and American Thought, 1888–1903</i> (1995); Ross Posnock, <i>Color and Culture</i> (1998); and Evan R. Lee’s 2019 dissertation on Du Bois’s Harvard fiction.`,
    },
    {
      id: "homework",
      body: (ref) => `<h2 id="crimson-1891">“Double consciousness” as Harvard homework, October 1891</h2>
        <p>The clearest new find is a list of essay topics printed in <i>The Harvard Crimson</i> on October 20, 1891, under the heading <b><a href="${crimsonOct1891}">“English C.”</a></b>—Harvard’s required course in argumentative writing (Junior Forensics). Alongside questions on Mommsen’s Rome, Gothic architecture, and George Beard’s <i>American Nervousness</i> (Topic 7), Topic 8 set out a direct prompt on divided selves:${ref}</p>`,
      note: `<i>The Harvard Crimson</i>, <a href="${crimsonOct1891}">“English C.,” October 20, 1891</a>. The <i>Crimson</i>’s public online archive provides digitized OCR text without page images (notice its OCR prints <i>L’Antomatisme</i> for Janet’s <i>L’Automatisme</i>). The physical and microfilm issues are in Harvard University Archives (HUK 305 / Film NC 2431).`,
    },
    {
      id: "crimson-exhibit",
      wide: true,
      body: () => `<section class="jd-crimson-box" aria-labelledby="crimson-box-title">
        <div class="jd-crimson-col jd-crimson-transcript">
          <p class="jd-eyebrow">Digitized text · The Harvard Crimson · October 20, 1891</p>
          <h3 id="crimson-box-title">English C. — Topics for First Forensic.</h3>
          <ol class="jd-topics" start="7">
            <li>Are the American people undergoing a progressive nervous degeneration? (Consult Geo. M. Beard, <i>American Nervousness</i>, N. Y., 1881.)</li>
            <li class="is-highlighted">Is the traditional notion of personal identity proved erroneous by the recent discoveries concerning <mark>the trance state and double consciousness</mark>? (Consult Pierre Janet, <i>L’Automatisme psychologique</i>; <mark>James: “The Hidden Self” in Scribner’s Magazine</mark>.)</li>
          </ol>
          <p class="jd-crimson-note">Verbatim from <a href="${crimsonOct1891}">thecrimson.com</a> (corrected only for the archive’s OCR typo <i>L’Antomatisme</i>; the closing parenthesis is absent in the digital text). No original 1891 broadsheet scan is posted online, so we pair the prompt with scans of the exact print sources it pointed students to.</p>
        </div>
        <div class="jd-crimson-col jd-crimson-scans">
          <figure>
            <a class="jd-scan-link" href="${img("scribners-1890-p361-full.webp")}" data-caption="William James, “The Hidden Self,” Scribner’s Magazine 7, no. 3 (March 1890), p. 361. Assigned by name in Harvard’s October 20, 1891 English C prompt.">
              <img src="${img("scribners-1890-p361.webp")}" width="1200" height="1218" alt="Opening page of William James’s March 1890 Scribner’s Magazine article The Hidden Self." loading="lazy">
            </a>
            <figcaption><b>Assigned reading:</b> William James, <a href="${scribnersIA}">“The Hidden Self,” <i>Scribner’s Magazine</i></a> (March 1890), p. 361. On <a href="${img("scribners-1890-p368-full.webp")}" class="jd-scan-link" data-caption="Scribner’s Magazine (March 1890), p. 368: James on Janet’s proof of “the secondary consciousness’s existence.”">p. 368</a>, James summarizes Janet’s proof of “the secondary consciousness.”</figcaption>
          </figure>
          <figure>
            <a class="jd-scan-link" href="${img("binet-1890-p20-full.webp")}" data-caption="Alfred Binet, On Double Consciousness (Chicago: Open Court, 1890), p. 20, citing William James’s own experiments on normal subjects.">
              <img src="${img("binet-1890-p20.webp")}" width="1100" height="1046" alt="Page 20 of Alfred Binet’s 1890 book On Double Consciousness noting William James’s experiments on normal individuals." loading="lazy">
            </a>
            <figcaption><b>Same year in print:</b> Alfred Binet, <a href="${binetIA}"><i>On Double Consciousness</i> (1890)</a>, p. 20, highlighting James’s own experiments on “normal individuals.”</figcaption>
          </figure>
        </div>
      </section>`,
    },
    {
      id: "homework-precision",
      body: (ref) => `<p>Chronology matters here, so we should be exact about what this prompt proves and what it does not. Du Bois took English C as a Harvard junior in 1888–89 (his 61-page English C thesis on Leonardo da Vinci survives in his papers) and graduated A.B. in June 1890. He did not write Topic 8 as an undergraduate assignment. On October 20, 1891, however, Du Bois was still in Cambridge in his second year of graduate study—months before leaving for Berlin. The notice shows that while Du Bois was reading the <i>Crimson</i> and visiting James’s home, “double consciousness” paired directly with James’s “The Hidden Self” had already become standard Harvard coursework.${ref}</p>
        <p>Eight months earlier, on February 11, 1891, another <i>Crimson</i> English C notice revised Philosophy Topic 2 on <b>Hypnotism</b> right above History Topic 25 on Chief Justice Taney’s <b><i>Dred Scott</i></b> opinion (“the status of the Negro in colonial times”) and a new forensic question on the Federal Elections (Lodge Force) Bill. Two days before that notice appeared, William James wrote Du Bois a brief note from 95 Irving Street inviting him to a “philosophical supper” on Saturday night. On Harvard’s campus in 1890–91, abnormal psychology and the legal crisis of Black citizenship literally sat next to each other on the same syllabus page.</p>`,
      note: `See <i>The Harvard Crimson</i>, <a href="${crimsonFeb1891}">“English C.,” February 11, 1891</a>, and James’s <a href="${credoSupper}">February 9, 1891 supper invitation</a>. In the same weeks (December 1890–February 1891), at least ten American newspapers—from the <i>Pittsburg Dispatch</i> to Tennessee’s <i>Daily Tobacco Leaf-Chronicle</i>—ran wire stories titled “Dual Personality” reporting James’s investigation of Ansel Bourne.`,
    },
    {
      id: "irving-pair",
      wide: true,
      body: () => `<div class="jd-diptych">
        <figure>
          <a class="jd-scan-link" href="${img("wj-supper-1891.webp")}" data-caption="William James to W. E. B. Du Bois, 9 February 1891, inviting him to a philosophical supper at 95 Irving Street. UMass Amherst, MS 312, mums312-b003-i123.">
            <img src="${img("wj-supper-1891.webp")}" width="1300" height="2004" alt="Handwritten note from William James at 95 Irving Street inviting W. E. B. Du Bois to a philosophical supper on Saturday, February 14, 1891." loading="lazy">
          </a>
          <figcaption><b>February 9, 1891:</b> “Dear Mr Du Bois, Won’t you come to a philosophical supper on Saturday, Feb 14th, at half past seven o’clock?” <a href="${credoSupper}">UMass Amherst, MS 312</a>.</figcaption>
        </figure>
        <figure>
          <a class="jd-scan-link" href="${img("irving-street-library.webp")}" data-caption="William James’s library at 95 Irving Street, Cambridge, photographed by Winthrop Pickard Bell (c. 1900s). Houghton Library, MS Am 1092 (1185).">
            <img src="${img("irving-street-library.webp")}" width="1400" height="1067" alt="Period sepia photograph of William James’s book-lined library and desk at 95 Irving Street in Cambridge." loading="lazy">
          </a>
          <figcaption><b>95 Irving Street:</b> James’s Cambridge library, where Du Bois and other students met him for supper and conversation. Houghton Library, MS Am 1092 (1185).</figcaption>
        </figure>
      </div>`,
    },
    {
      id: "spring-1889",
      body: (ref) => `<h2 id="spring-1889-section">Inside James’s classroom, spring 1889—and spring 1890</h2>
        <p>Before “double consciousness” ever reached the <i>Crimson</i>, Du Bois was sitting in James’s Philosophy IV lectures in the spring of 1889, taking dense pencil notes on ethics, free will, and consciousness. Scholars including Shamoon Zamir (1995), Nicole Waligora-Davis (2006), and Evan R. Lee (2019) have already shown that Du Bois drew on those lectures—specifically James’s mention of Charles Howard Hinton’s <i>Scientific Romances</i> and the “fourth dimension”—when he drafted an unpublished campus satire later titled “A Vacation Unique,” in which a white Harvard classmate is temporarily disguised as a Black man to experience American life from behind the color line.${ref}</p>
        <p>Re-reading the digitized manuscript pages adds one concrete correction that tightens the timeline: Francis Broderick dated “A Vacation Unique” to June 1891, after Du Bois had finished his bachelor’s degree. On page 10 of the manuscript, however, Du Bois wrote in ink that the classmate’s three-month disguise will drop off <b>“just in time for you to register, ‘Harvard ’90’ Sept 26, ’1889.”</b> That places the satire right inside the spring of 1889—the exact weeks Du Bois was listening to James lecture on Hinton’s fourth dimension and on his own nitrous-oxide experiments.</p>
        <p>We also pinned down Du Bois’s <b>second</b> course with James. Checking the Harvard registrar’s Class of 1890 record against the <i>Crimson</i> confirms that in 1889–90 Du Bois took James’s <b>Philosophy 2</b> (Logic and Psychology), with James teaching the psychology half during spring 1890, ending with the final exam on June 9. Those were the exact months the <i>Crimson</i> announced James’s role as American canvasser for the international <b>Census of Hallucinations</b> (January 16 and May 24, 1890)—the survey for which James would openly recruit Harvard students by letter in June 1891.</p>`,
      note: `On Philosophy 2 and the Census of Hallucinations, see <i>The Harvard Crimson</i>, <a href="${crimsonJan1890}">16 January 1890</a>, <a href="${crimsonMay1890}">15 May 1890</a>, and <a href="${crimsonJun1891}">16 June 1891</a>; and Francis L. Broderick, “The Academic Training of W. E. B. DuBois,” <i>Journal of Negro Education</i> (1958). No source proves James handed out census blanks inside Phil 2 itself, so the classroom link remains circumstantial.`,
    },
    {
      id: "comparator-widget",
      wide: true,
      body: () => `<section class="jd-comparator" aria-labelledby="comp-title">
        <div class="jd-comp-head">
          <div>
            <p class="jd-eyebrow">Interactive manuscript comparison · Spring 1889</p>
            <h3 id="comp-title">From James’s lecture notes to Du Bois’s satire</h3>
          </div>
          <div class="jd-comp-tabs" role="tablist" aria-label="Spring 1889 manuscript pairings">
            ${COMPARATOR_TABS.map((t, i) => `<button type="button" role="tab" class="jd-tab-btn${i === 0 ? " is-active" : ""}" id="tab-${t.id}" aria-selected="${i === 0 ? "true" : "false"}" aria-controls="panel-${t.id}" data-tab="${t.id}">${t.label}</button>`).join("")}
          </div>
        </div>
        ${COMPARATOR_TABS.map((t, i) => `
        <div class="jd-comp-panel${i === 0 ? " is-active" : ""}" id="panel-${t.id}" role="tabpanel" aria-labelledby="tab-${t.id}"${i === 0 ? "" : " hidden"}>
          <div class="jd-comp-grid">
            <article class="jd-comp-card">
              <h4>${t.leftHeading}</h4>
              <a class="jd-scan-link" href="${img(t.leftFull)}" data-caption="${t.leftHeading} — ${t.leftCaption}">
                <img src="${img(t.leftImg)}" alt="${t.leftAlt}" loading="lazy">
              </a>
              <blockquote>${t.leftQuote}</blockquote>
              <p class="jd-comp-cap">${t.leftCaption}</p>
            </article>
            <article class="jd-comp-card">
              <h4>${t.rightHeading}</h4>
              <a class="jd-scan-link" href="${img(t.rightFull)}" data-caption="${t.rightHeading} — ${t.rightCaption}">
                <img src="${img(t.rightImg)}" alt="${t.rightAlt}" loading="lazy">
              </a>
              <blockquote>${t.rightQuote}</blockquote>
              <p class="jd-comp-cap">${t.rightCaption}</p>
            </article>
          </div>
          <p class="jd-comp-takeaway"><strong>Why this pairing matters:</strong> ${t.takeaway}</p>
        </div>`).join("")}
      </section>`,
    },
    {
      id: "seattle-section",
      body: (ref) => `<h2>What James thought of Du Bois—before Du Bois was famous</h2>
        <p>Skeptical readers of the James–Du Bois story have pointed out a genuine gap: almost every strong claim that Du Bois was one of James’s standout students comes from Du Bois himself, writing half a century later in <i>Dusk of Dawn</i> (1940) and his 1968 <i>Autobiography</i>. Until now, no contemporary press witness from the 1890s had been cited to back up that memory.${ref}</p>
        <p>Searching the newly built 1865–1899 <i>American Stories</i> newspaper corpus turned up one. On <b>May 29, 1899</b>, the <i>Seattle Post-Intelligencer</i> ran a column titled “A Negro’s Final Word,” summarizing an essay Du Bois had just published in <i>The Independent</i> on Black crime. Introducing the young Atlanta University professor to Seattle readers, the column included a sentence with internal quotation marks:</p>
        <blockquote class="jd-pull">“Prof. William James, the psychologist, once spoke of him as having ‘the keenest mind in the university and one of the keenest that had ever been in the university.’”</blockquote>
        <p>This is reported speech without a named source, so we cannot verify that James uttered those exact words. Still, it changes the evidentiary picture: it proves the claim about James’s extraordinary praise was already circulating in print while James was alive, four years before <i>The Souls of Black Folk</i> made Du Bois nationally famous. Where the Seattle editor got that quotation—a Boston paper, a Harvard publication, or a fellowship reference—is still an open lead.</p>`,
      note: `<i>The Seattle Post-Intelligencer</i>, <a href="${locSeattle}">May 29, 1899, p. 4</a>, col. 1. Inspecting the Library of Congress scan confirmed both the spelling (fixing OCR errors like “k.enest” and “psyehoiogiss”) and the quotation marks around “the keenest mind in the university…”`,
    },
    {
      id: "seattle-figure",
      wide: true,
      body: () => `<figure class="jd-press-feature">
        <a class="jd-scan-link" href="${img("seattle-1899-full.webp")}" data-caption="The Seattle Post-Intelligencer, May 29, 1899, p. 4 (full page). Library of Congress Chronicling America, sn83045604.">
          <img src="${img("seattle-1899-keenest.webp")}" width="327" height="774" alt="Newspaper column A Negro’s Final Word from The Seattle Post-Intelligencer, May 29, 1899, quoting Prof. William James calling Du Bois the keenest mind in the university." loading="lazy">
        </a>
        <figcaption>
          <h3>The May 29, 1899 Seattle witness</h3>
          <p>Column 1 of <i>The Seattle Post-Intelligencer</i>, May 29, 1899, p. 4. Look at lines 14–19 of the first paragraph: <i>“Prof. William James, the psychologist, once spoke of him as having ‘the keenest mind in the university and one of the keenest that had ever been in the university.’”</i></p>
          <p>Even if slightly polished in retelling, the line rules out the suspicion that Du Bois invented James’s high regard decades later. Click the image to inspect the full newspaper page, or open the <a href="${locSeattle}">Library of Congress scan</a>.</p>
        </figcaption>
      </figure>`,
    },
    {
      id: "reverse-influence",
      body: (ref) => `<h2>The other direction: did Du Bois push James in 1903?</h2>
        <p>Most writing on the two men treats influence as a one-way street from teacher to student. Look closely at the summer of 1903, however, and a striking six-week sequence appears:${ref}</p>
        <ul class="jd-sequence">
          <li><strong>April 1903:</strong> <i>The Souls of Black Folk</i> is published in Chicago.</li>
          <li><strong>June 6, 1903:</strong> James mails a copy to his brother Henry in England, calling it “a decidedly moving book” by “a mulatto ex-student of mine, Du Bois,” and writes warmly to Du Bois himself.</li>
          <li><strong>[June 12, 1903]:</strong> Du Bois replies from Atlanta, thanking James for his appreciative letter and insisting he is not wedded to “the ‘minor key’ business” but “tuned to a most aggressive &amp; unquenchable hopefulness. I wanted in this case simply to reveal fully the other side of the world.”</li>
          <li><strong>July 4, 1903:</strong> <i>The Appeal</i>, a national Black weekly in St. Paul, Minnesota, runs a full review quoting the “double-consciousness” passage verbatim right beside advertisements for Atlanta University and Tuskegee.</li>
          <li><strong>July 23, 1903:</strong> Six weeks after reading <i>Souls</i>, James publishes his fiercest public attack on racial violence—his open letter on the “epidemic of lynching” in the <i>Springfield Republican</i>.</li>
        </ul>
        <p>In that July 23 letter, James diagnosed lynching as “a profound social disease,” denounced the spreading assumption that “any negro accused of crime is public spoil, to be played with as long as the fun lasts,” predicted “negro burnings on Boston Common,” and declared that nothing short of legally hanging prominent mob leaders would stop the mania. Our newspaper sweep tracked that letter across more than a dozen papers within weeks: praised in Vermont and Minnesota, mocked in Alabama and Texas, and reprinted inside the <i>Wilmington Messenger</i> in North Carolina—five years after Wilmington’s 1898 coup.</p>
        <p>We should not overclaim causation. James was reacting directly to the June 1903 lynching of George White in Wilmington, Delaware, and the July mob riot in Evansville, Indiana. He had also delivered the Robert Gould Shaw Memorial oration in 1897—though a private letter from Benjamin Paul Blood reveals James had initially planned “to be perfunctory” in that speech. Still, reading <i>Souls</i> and corresponding with Du Bois in early June 1903 came immediately before James’s sharpest public break with polite northern silence on racial terror.</p>
        <p>Our sweep also turned up a revealing <b>negative result</b>: while James’s 1903 lynching letter ran across white newspapers North and South, it did not appear once in the ten digitized Black newspapers in our corpus. In 1903, Black weeklies like the <i>Broad Ax</i> and <i>Iowa State Bystander</i> printed William James only as syndicated science trivia and witty anecdotes.</p>`,
      note: `See Du Bois’s <a href="${credo1903}">[12 June 1903] letter</a>, <i>The Appeal</i> (<a href="${locAppeal}">July 4, 1903, p. 2</a>), and the <i>Wilmington Semi-Weekly Messenger</i> (<a href="${locWilmington}">August 11, 1903, p. 7</a>). Blood’s June 1897 letter on the Shaw oration is in Houghton Library, bMS Am 1092.9.`,
    },
    {
      id: "1903-diptych",
      wide: true,
      body: () => `<div class="jd-diptych">
        <figure>
          <a class="jd-scan-link" href="${img("dubois-to-wj-1903.webp")}" data-caption="W. E. B. Du Bois to William James, [12 June 1903], replying to James’s praise of The Souls of Black Folk. Note the later archivist’s pencil “[1906]” at top. UMass Amherst, MS 312, mums312-b003-i125.">
            <img src="${img("dubois-to-wj-1903.webp")}" width="1300" height="1960" alt="Handwritten letter from W. E. B. Du Bois to William James thanking him for reading his book and wanting to reveal the other side of the world." loading="lazy">
          </a>
          <figcaption><b>[June 12, 1903]:</b> Du Bois answers James’s letter on <i>Souls</i>. (An archivist later penciled “[1906]” at top; editors date it June 1903.) <a href="${credo1903}">UMass Amherst, MS 312</a>.</figcaption>
        </figure>
        <figure>
          <a class="jd-scan-link" href="${img("appeal-1903-full.webp")}" data-caption="The Appeal (St. Paul, Minn.), July 4, 1903, p. 2: full Black-press review quoting the double-consciousness passage verbatim. Library of Congress, sn83016810.">
            <img src="${img("appeal-1903-souls.webp")}" width="307" height="1478" alt="Book review of The Souls of Black Folk in the July 4, 1903 issue of The Appeal quoting the double-consciousness passage." loading="lazy">
          </a>
          <figcaption><b>July 4, 1903:</b> <i>The Appeal</i> prints the “double-consciousness” passage verbatim—the only 1903–05 newspaper review in our sweep to quote it. <a href="${locAppeal}">Library of Congress</a>.</figcaption>
        </figure>
      </div>`,
    },
    {
      id: "counter-evidence",
      body: (ref) => `<h2>Counter-evidence: the contradictions of 1907</h2>
        <p>Any honest look at James and Du Bois has to hold two documents from the spring of 1907 side by side. On <b>May 23, 1907</b>, James wrote Du Bois a warm note from Irving Street, congratulating him on a trip abroad “in a country not as vexed as Georgia is by the ‘race question,’” praising his “studies on the American negro,” and enclosing a letter of introduction to his brother Henry James in England.${ref}</p>
        <p>Yet just three months earlier, on <b>February 22, 1907</b>, Vermont’s <i>Essex County Herald</i> (and other papers) ran a front-page story on psychical researcher James Hyslop’s sittings with the Boston trance medium Leonora Piper. Trying to prove he was channeling their deceased colleague Richard Hodgson, the medium’s “Hodgson” persona recalled a private exchange with “Will James”—in which James had joked that with a little tact he could make the trance spirits <b>“convert their deific verbiage into negro minstrel talk.”</b></p>
        <p>Inspecting the actual newspaper scan also caught an OCR trap: the digitized text printed “deilio,” which an earlier agent had reasonably guessed meant “[idiotic].” Looking at the ink on the page shows the printed word is <b>“deific”</b>—James was mocking the pompous, godlike tone of séance spirits by contrasting it with minstrel dialect. Both halves of 1907 belong in the same frame: James respected Du Bois’s mind and spoke publicly against lynching, yet never fully stepped outside the casual racial assumptions of late-Victorian white Cambridge.</p>`,
      note: `Compare <a href="${credo1907}">James’s May 23, 1907 letter to Du Bois</a> (UMass MS 312, mums312-b003-i126) with <i>Essex County Herald</i>, <a href="${locEssex}">February 22, 1907, p. 1</a>. Note: the full newspaper column (linked in the dossier below) also quotes a racial slur spoken by the medium’s “Hodgson” persona.`,
    },
    {
      id: "1907-diptych",
      wide: true,
      body: () => `<div class="jd-diptych">
        <figure>
          <a class="jd-scan-link" href="${img("essex-1907-full.webp")}" data-caption="Essex County Herald (Island Pond, Vt.), February 22, 1907, p. 1 (full page). Library of Congress Chronicling America, sn84023416.">
            <img src="${img("essex-1907-piper.webp")}" width="319" height="576" alt="Front-page article A Spirit’s Message from the February 22, 1907 Essex County Herald printing William James’s private remark about converting deific verbiage into negro minstrel talk." loading="lazy">
          </a>
          <figcaption><b>February 22, 1907:</b> <i>Essex County Herald</i> printing James’s private remark to Richard Hodgson about turning trance spirits’ “deific verbiage into negro minstrel talk.” <a href="${locEssex}">Library of Congress</a>.</figcaption>
        </figure>
        <figure>
          <a class="jd-scan-link" href="${img("wj-to-dubois-1907.webp")}" data-caption="William James to W. E. B. Du Bois, 23 May 1907, congratulating him on his trip abroad and offering an introduction to Henry James in England. UMass Amherst, MS 312, mums312-b003-i126.">
            <img src="${img("wj-to-dubois-1907.webp")}" width="1300" height="2120" alt="Handwritten letter from William James at 95 Irving Street dated 23 May 1907 wishing Du Bois a good vacation away from Georgia and the race question." loading="lazy">
          </a>
          <figcaption><b>May 23, 1907:</b> Three months later, James writes warmly to Du Bois about escaping a Georgia “vexed … by the ‘race question’” and introduces him to Henry James. <a href="${credo1907}">UMass Amherst, MS 312</a>.</figcaption>
        </figure>
      </div>`,
    },
    {
      id: "dossier-section",
      wide: true,
      body: () => `<section class="jd-dossier" id="dossier" aria-labelledby="dossier-title">
        <div class="jd-dossier-head">
          <div>
            <p class="jd-eyebrow">Primary-source reader · 1889–1907 · 10 verified scans</p>
            <h3 id="dossier-title">Inspect the manuscripts and newspaper pages</h3>
          </div>
          <div class="jd-filters" role="group" aria-label="Filter documents by direction of influence">
            <button type="button" class="jd-filter-btn is-active" data-filter="all" aria-pressed="true">All (${DOSSIER_ITEMS.length})</button>
            <button type="button" class="jd-filter-btn" data-filter="james-to-dubois" aria-pressed="false">James → Du Bois (7)</button>
            <button type="button" class="jd-filter-btn" data-filter="dubois-to-james" aria-pressed="false">Du Bois → James (2)</button>
            <button type="button" class="jd-filter-btn" data-filter="counter" aria-pressed="false">Counter-evidence (1)</button>
          </div>
        </div>
        <p class="jd-dossier-intro">Click any document to expand its verified crop, verbatim transcription, and provenance note. Clicking any scan opens the full high-resolution page.</p>
        <div class="jd-dossier-list">
          ${DOSSIER_ITEMS.map((item, idx) => `
          <details class="jd-entry" data-direction="${item.direction}"${idx === 0 || idx === 6 ? " open" : ""}>
            <summary>
              <span class="jd-entry-date">${item.date}</span>
              <span class="jd-badge jd-badge-${item.direction}">${item.directionLabel}</span>
              <strong>${item.title}</strong>
            </summary>
            <div class="jd-sheet">
              <div class="jd-sheet-grid">
                <a class="jd-facsimile jd-scan-link" href="${img(item.full)}" data-caption="${item.title} — ${item.source}">
                  <img src="${img(item.crop)}" width="${item.w}" height="${item.h}" alt="${item.alt}" loading="lazy">
                  <span class="jd-zoom-hint">Open full scan</span>
                </a>
                <div class="jd-sheet-text">
                  <blockquote class="jd-reading">${item.quote}</blockquote>
                  <p class="jd-context">${item.note}</p>
                  <p class="jd-source-line"><b>Source:</b> <a href="${item.sourceUrl}">${item.source}</a></p>
                </div>
              </div>
            </div>
          </details>`).join("")}
        </div>
      </section>`,
    },
    {
      id: "known-vs-new",
      body: (ref) => `<h2 id="what-is-new">What was already known—and what is actually new</h2>
        <p>With famous figures like William James and W. E. B. Du Bois, it is easy for an archive search to rediscover something specialists published thirty years ago. Before treating any find as new, we checked it against the scholarship baseline (Bruce 1992, Lewis 1993, Zamir 1995, Posnock 1998, Waligora-Davis 2006, Lee 2019, and Ambar 2019). The table below draws a strict line between established context and genuine additions.${ref}</p>`,
      note: `Where we could not read a paywalled secondary source in full—such as Zamir’s chapter 2 or Waligora-Davis (2006)—we explicitly mark the relevant Phil IV passages as already known to specialists rather than claiming priority.`,
    },
    {
      id: "audit-table",
      wide: true,
      body: () => `<div class="jd-table-wrap">
        <table class="jd-table">
          <caption>Novelty audit: established scholarship vs. new corpus finds</caption>
          <thead>
            <tr>
              <th>Item &amp; Date</th>
              <th>Status</th>
              <th>What it adds (and its limit)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Oct. 20, 1891 <i>Crimson</i> English C Topic 8</strong><br><span class="col-mono">“the trance state and double consciousness”</span></td>
              <td><span class="jd-status jd-status-new">New</span></td>
              <td>First documented proof that “double consciousness” + James’s “The Hidden Self” was assigned Harvard coursework while Du Bois was on campus (as a graduate student, not an English C enrollee).</td>
            </tr>
            <tr>
              <td><strong>May 29, 1899 <i>Seattle Post-Intelligencer</i></strong><br><span class="col-mono">“the keenest mind in the university”</span></td>
              <td><span class="jd-status jd-status-new">New</span></td>
              <td>First contemporary lifetime press witness to James’s high praise of Du Bois, 41 years before <i>Dusk of Dawn</i>. Still reported speech without a named source.</td>
            </tr>
            <tr>
              <td><strong>Spring 1889 ink date on “A Vacation Unique”</strong><br><span class="col-mono">“Harvard ’90” Sept. 26, 1889 (p. 10)</span></td>
              <td><span class="jd-status jd-status-tight">Tightens known link</span></td>
              <td>Zamir (1995) and Lee (2019) already paired the satire with Phil IV; the ink registration date moves it from Broderick’s 1891 guess right into spring 1889.</td>
            </tr>
            <tr>
              <td><strong>Feb. 11, 1891 <i>Crimson</i> English C &amp; Spring 1890 Phil 2</strong><br><span class="col-mono">Hypnotism + Dred Scott; Census of Hallucinations</span></td>
              <td><span class="jd-status jd-status-new">New context</span></td>
              <td>Shows Hypnotism and <i>Dred Scott</i> revised on the same syllabus page two days after James’s supper note, and aligns Phil 2 with the <i>Crimson</i>’s Census of Hallucinations notices.</td>
            </tr>
            <tr>
              <td><strong>July–Aug. 1903 press spread of James’s lynching letter</strong><br><span class="col-mono">Wilmington, Minneapolis, Alabama, Texas, Vt.</span></td>
              <td><span class="jd-status jd-status-tight">New reception map</span></td>
              <td>Letter itself is well known; its rapid nationwide reprint spread (including Wilmington, N.C.) and its complete absence from ten digitized Black weeklies are newly mapped.</td>
            </tr>
            <tr>
              <td><strong>Feb. 22, 1907 <i>Essex County Herald</i></strong><br><span class="col-mono">“deific verbiage into negro minstrel talk”</span></td>
              <td><span class="jd-status jd-status-counter">Counter-evidence</span></td>
              <td>Visual scan check corrected OCR “deilio” to “deific” and puts James’s private racial humor three months before his warm May 23, 1907 letter to Du Bois.</td>
            </tr>
            <tr>
              <td><strong>Phil IV notebook (1889) &amp; June 6, 1903 Henry James letter</strong><br><span class="col-mono">Hinton 4th dimension; “a decidedly moving book”</span></td>
              <td><span class="jd-status jd-status-known">Already known</span></td>
              <td>Well-established in Bruce (1992), Lewis (1993), Zamir (1995), and Lee (2019). Included here with verified scans for context, not claimed as discoveries.</td>
            </tr>
          </tbody>
        </table>
      </div>`,
    },
    {
      id: "methodology",
      body: (ref) => `<h2 id="methodology">Methodology and open archival leads</h2>
        <p>This lead grew out of three research hunts run in October–November 2026 inside Benjamin Breen’s private research corpus for <i>Ghosts of the Machine Age</i>. Agents searched <i>GhostsCorpus</i> (which includes <i>The Harvard Crimson</i>, digitized psychological and medical journals, and transcribed UMass Amherst Du Bois manuscripts), alongside the 1865–1905 <i>American Stories</i> newspaper dataset rebuilt with full watchlist capture for “William James” and “W. E. B. Du Bois.”${ref}</p>
        <p>Across more than forty queries and 471 newspaper candidates, most co-occurrences turned out to be false matches—Alaskan prospectors, Detroit birth notices, and unrelated men named Du Bois or William James. Equally informative were the <b>dry wells</b>: outside the May 29, 1899 Seattle column, no digitized 1888–1905 newspaper article in our sweep paired Du Bois and James; no 1903–05 review of <i>Souls</i> named James; and no Slater Fund recommendation letter from James appeared in the digitized corpora. Finally, every newspaper quotation on this page was checked visually against Library of Congress and Internet Archive page images, catching multiple OCR errors (including <i>deific</i> vs. <i>deilio</i> and <i>L’Automatisme</i> vs. <i>L’Antomatisme</i>).</p>
        <h3>Four places a researcher could push this further</h3>
        <ol class="jd-next-list">
          <li><strong>James’s 1888–91 gradebooks and class lists (Houghton Library, bMS Am 1092):</strong> Checking James’s Philosophy 2 and Philosophy IV class books could settle Du Bois’s exact marks, show whether James ever handed out Census of Hallucinations blanks in class, and reveal whether James helped write English C’s Topic 8.</li>
          <li><strong>Du Bois’s 1889 Philosophy IV thesis at Yale (Beinecke Library, <a href="${yaleThesis}">catalog 10191170</a>):</strong> Du Bois’s 52-page thesis, <i>The Renaissance of Ethics</i> (“A critical comparison of Scholastic and Modern Ethics”), carries William James’s own handwritten marginal comments—the best surviving direct witness to how James judged Du Bois’s student mind.</li>
          <li><strong>Trace the 1899 “keenest mind” quote to its Boston or Harvard origin:</strong> Searching Boston dailies (<i>Transcript</i>, <i>Herald</i>, <i>Globe</i>), <i>The Independent</i>’s editorial notices (May 1899), and <i>Harvard Graduates’ Magazine</i> (1890–99) could reveal who first put that quotation into print before the <i>Seattle Post-Intelligencer</i> picked it up.</li>
          <li><strong>Verify the October 20, 1891 <i>Daily Crimson</i> on microfilm (Harvard University Archives, HUK 305 / Film NC 2431):</strong> Obtaining a page scan of the original issue and checking George Pierce Baker’s English C course files would show how Topic 8 was formatted in print and who drafted the reading list.</li>
        </ol>`,
      note: `All primary-source scans shown on this page are public-domain holdings from the Library of Congress (Chronicling America), the Internet Archive (<i>Scribner’s Magazine</i> and Open Court Press), Houghton Library (Harvard University), the National Portrait Gallery (Smithsonian), and Special Collections and University Archives, UMass Amherst Libraries (W. E. B. Du Bois Papers, MS 312).`,
    },
  ];

  return `<article class="leads-page jd-lead">
    <div class="lead-page-links">
      <a class="back" href="/leads">← All leads</a>
      <a class="methodology-jump" href="#methodology">Methodology ↓</a>
    </div>

    <header class="jd-mast">
      <div class="jd-opening">
        <p class="lead-label">Cambridge &amp; Atlanta · 1888–1907 · Intellectual history</p>
        <h1 class="page-title">${jamesDuboisTitle}</h1>
        <p class="jd-deck">Historians have long wondered whether <a href="https://www.library.umass.edu/about-w-e-b-du-bois/">W. E. B. Du Bois</a>’s “double-consciousness” came straight from <a href="https://psychology.fas.harvard.edu/people/william-james">William James</a>’s classroom—and how closely the two men really engaged. Digitized Harvard newspapers, student manuscripts, and 1890s–1900s press scans sharpen the paper trail in both directions.</p>
        <p class="jd-jumps">
          <a href="#crimson-1891">1891 Harvard prompt</a> <span class="jd-sep" aria-hidden="true">·</span>
          <a href="#spring-1889-section">Spring 1889 manuscripts</a> <span class="jd-sep" aria-hidden="true">·</span>
          <a href="#dossier">10 verified scans</a> <span class="jd-sep" aria-hidden="true">·</span>
          <a href="#what-is-new">What is new</a>
        </p>
      </div>
      <div class="jd-portraits">
        <figure>
          <a class="jd-scan-link" href="${img("william-james-1887.webp")}" data-caption="William James, Pach Brothers cabinet card endorsed by W. J. in April 1887—one year before Du Bois entered his Harvard classroom. Houghton Library, MS Am 1092 (1185).">
            <img src="${img("william-james-1887.webp")}" width="720" height="1184" alt="Sepia cabinet-card portrait of William James taken by Pach Brothers and endorsed April 1887.">
          </a>
          <figcaption>William James, 1887<br>Houghton Library</figcaption>
        </figure>
        <figure>
          <a class="jd-scan-link" href="${img("web-dubois-1907.webp")}" data-caption="W. E. B. Du Bois, gelatin silver cabinet portrait by James E. Purdy, Boston, 1907—the year of James’s final surviving letter to him. National Portrait Gallery, Smithsonian (NPG.80.25).">
            <img src="${img("web-dubois-1907.webp")}" width="720" height="1003" alt="Sepia studio portrait of W. E. B. Du Bois photographed by James E. Purdy in Boston in 1907.">
          </a>
          <figcaption>W. E. B. Du Bois, 1907<br>National Portrait Gallery</figcaption>
        </figure>
      </div>
    </header>

    ${leadByline([
      ["Claude Opus 5.5", "Ran the original GhostsResearch corpus hunts across Harvard newspapers, UMass Du Bois papers, and American Stories."],
      ["Gemini 4", "Retrieved and verified the primary-source page scans, corrected OCR readings against print, and wrote this lead; reviewed by Benjamin Breen."],
    ])}

    ${notedPassages(passages)}

    <dialog class="jd-lightbox" id="jd-lightbox" aria-label="Full-resolution primary-source scan">
      <div class="jd-lightbox-bar">
        <p class="jd-lightbox-caption" id="jd-lightbox-caption"></p>
        <button type="button" class="jd-lightbox-close" aria-label="Close scan">Close ×</button>
      </div>
      <div class="jd-lightbox-stage">
        <img id="jd-lightbox-img" src="" alt="">
      </div>
    </dialog>
  </article>`;
}
