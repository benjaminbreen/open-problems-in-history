import { scan } from "./scan.js";

const volume = "https://archive.org/details/b21443798_0002/page";
const book = `${volume}/419/mode/1up`;
const essay = "https://archive.org/details/sim_blackwoods-magazine_1853-05_73_451/page/552/mode/1up";
const hogbom = "https://runeberg.org/svkemtid/1894/0185.html";

export const johnston = {
  slug: "johnston-1855",
  title: "A global estimate of CO₂ emissions in 1855",
  description: "James F. W. Johnston put annual emissions from the world’s coal fires at 600 million tons of CO₂, 39 years before Arvid Högbom’s estimate.",
  image: "/media/findings/johnston-title.jpg",
  alt: "Title page of the second volume of The Chemistry of Common Life, 1855",
  body: `
  <p>In 1855 the Scottish chemist James F. W. Johnston estimated that the world’s coal fires released 600 million tons of carbon dioxide a year. That was 39 years before Arvid Högbom’s 1894 calculation, which Robbie Andrew <a href="https://robbieandrew.github.io/www_docs/t/EarlyEstimates1.html">cites as the likely first global estimate</a>.</p>
  <div class="finding-sources">
    <figure>
      <figcaption>James F. W. Johnston, <a href="${book}"><cite>The Chemistry of Common Life</cite></a> II (<a href="/media/findings/johnston-title.jpg">1855</a>), p. 419</figcaption>
      ${scan("johnston-1855.jpg", 1816, 2942, "52 977 1452 478", "Johnston, page 419", "M1323 982 H1450 V1375 H1208 V1450 H93 V1063 H1323 Z")}
      <div>
        <blockquote cite="${book}">The two hundred millions of tons of coal which are now yearly consumed throughout the globe, produce about 600 millions of tons of carbonic acid. How far this quantity serves to compensate for what is constantly buried up again, it is impossible to estimate.</blockquote>
        <p>“Carbonic acid” here means CO₂. Johnston thought coal fires helped <a href="https://theconversation.com/bonnes-feuilles-les-revoltes-du-ciel-150483">keep the carbon cycle in balance</a> by returning buried carbon to the air.</p>
      </div>
    </figure>
    <figure>
      <figcaption>Arvid Högbom, <a href="${hogbom}"><cite lang="sv">Svensk kemisk tidskrift</cite></a> (1894), p. 171</figcaption>
      ${scan("hogbom-1894.png", 688, 1030, "49 154 558 184", "Högbom, page 171", "M177 202 L599 198 V251 L219 255 V272 H56 V221 H177 Z")}
      <div>
        <blockquote cite="${hogbom}" lang="sv">Jordens nuvarande stenkolsproduktion är i rundt tal 500 millioner ton pr år eller 1 ton pr km² af jordens yta. Omsatt till kolsyra representerar denna kolmängd ungefär en tusendedel af luftens totala kolsyremängd.</blockquote>
        <blockquote cite="${hogbom}"><span class="finding-translation">English translation</span>The world now produces about 500 million tons of hard coal a year, or one ton per square kilometre of the earth’s surface. Converted to carbon dioxide, this amount of coal represents about one thousandth of all the carbon dioxide in the atmosphere.</blockquote>
      </div>
    </figure>
  </div>
  <details class="finding-variant">
    <summary>What Johnston added to his 1853 essay</summary>
    <p>In <a href="${essay}">“The Circulation of Matter,” <cite>Blackwood’s Magazine</cite>, May 1853, p. 552</a>, Johnston went straight from the burial of plants to the formation of shells. In the book he inserted his calculation between the two.</p>
    <div class="finding-sources">
      ${scan("johnston-1853.jpg", 2152, 3484, "1052 2824 799 341", "Blackwood’s Magazine, page 552")}
      <blockquote cite="${essay}">What is thus collected and gradually buried would necessarily cause a constant diminution in the small quantity of carbonic acid contained in the air, were there no natural means in operation for making up the deficiency.</blockquote>
    </div>
  </details>`,
};
