export const findingsDescription = "Historical findings with scans and transcriptions of the original sources.";

const quarto = "https://archive.org/details/bim_early-english-books-1475-1640_the-most-excellent-histo_shakespeare-william_1600/page/n57/mode/1up";
const andrewes = "https://archive.org/details/bim_early-english-books-1475-1640_christ-his-crosse-_andrewes-john_1614";

// Show a passage in page coordinates. The link opens the complete scan.
function scan(file, width, height, viewBox, label) {
  const src = "/media/findings/" + file;
  return `<a class="finding-scan" href="${src}" aria-label="View full page of ${label}">
    <svg viewBox="${viewBox}" aria-hidden="true">
      <image href="${src}" width="${width}" height="${height}"/>
    </svg>
  </a>`;
}

const portia = `<article id="portia-1614">
  <h1><a href="#portia-1614">“The quantity of mercy is not strange”</a></h1>
  <p>In 1614, while Shakespeare was still alive, the Wiltshire minister John Andrewes adapted Portia’s “quality of mercy” speech for a meditation on Christ’s Passion <a href="${andrewes}/page/n2/mode/1up">dedicated to James I</a>. He gives no source and stops just before “therefore Jew.”</p>
  <div class="finding-sources">
    <figure>
      <figcaption>William Shakespeare, <a href="${quarto}"><cite>The Merchant of Venice</cite></a> (1600), 4.1</figcaption>
      ${scan("merchant-1600.webp", 1194, 1866, "88 340 780 522", "The Merchant of Venice, first quarto")}
      <blockquote cite="${quarto}" class="finding-verse"><i>Por.</i> The qualitie of mercie is not straind,<br>
        it droppeth as the gentle raine from heauen<br>
        vpon the place beneath: it is twise blest,<br>
        it blesseth him that giues, and him that takes,<br>
        tis mightiest in the mightiest, it becomes<br>
        the throned Monarch better then his crowne.<br>
        His scepter showes the force of temporall power,<br>
        the attribut to awe and maiestie,<br>
        vvherein doth sit the dread and feare of Kings:<br>
        but mercie is aboue this sceptred sway,<br>
        it is enthroned in the harts of Kings,<br>
        it is an attribut to God himselfe;<br>
        and earthly power doth then show likest gods<br>
        vvhen mercie seasons iustice: therefore Jew, …</blockquote>
    </figure>
    <figure>
      <figcaption>John Andrewes, <a href="${andrewes}/page/n41/mode/1up"><cite>Christ his Crosse</cite></a> (1614), p. 34</figcaption>
      ${scan("andrewes-1614.webp", 1211, 1675, "346 171 780 517", "Christ his Crosse, page 34")}
      <blockquote cite="${andrewes}/page/n41/mode/1up">Fourthly, of the infinite and vnspeakable mercy of God towards vs most miserable sinners. The quantity of mercy is not strange, it droppeth as the gentle dew from heaven vpon the place beneath, it is twise blest, it blesseth him that giues, &amp; him that takes, it is mightiest in the mightiest, it becomes the <i>throne of Monarchie</i> better then his crowne; his Scepter shewes the force of temporall power, the attribute to awe &amp; maiestie, wherein doth sit the dread &amp; feare of kings, but mercy is aboue the Scepters sway, it is inthroned in the hearts of kings, it is an attribute to God himselfe, and earthly powers do then shew most like to Gods, when mercy reacheth iustice.</blockquote>
    </figure>
  </div>
  <small>Transcriptions from EEBO–TCP <a href="https://github.com/textcreationpartnership/A68727/blob/master/A68727.xml#L3390-L3404">A68727</a> and <a href="https://github.com/textcreationpartnership/A19511/blob/master/A19511.xml#L551-L553">A19511</a>.</small>
</article>`;

export function findingsHTML() {
  return `<div class="findings">${portia}</div>`;
}
