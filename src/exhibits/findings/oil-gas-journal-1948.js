import { scan } from "./scan.js";

const journal = "https://archive.org/details/sim_oil-gas-journal_1948-12-16_47_33/page/n50/mode/1up";
const gas = "https://archive.org/details/sim_gas_journal_1949-04_25_4/page/n6/mode/1up";
const desmog = "https://www.desmog.com/2024/01/30/fossil-fuel-industry-sponsored-climate-science-1954-keeling-api-wspa/";

export const oilGasJournal = {
  slug: "oil-gas-journal-1948",
  title: "An oil trade journal on global warming in 1948",
  description: "Six years before the earliest oil-industry climate warnings traced by investigators, the Oil and Gas Journal ran a joking item about a Danish scientist’s theory that burning coal and oil was warming the climate.",
  image: "/media/findings/oil-gas-journal-1948-thumb.webp",
  alt: "The item headed Long-Range Forecast in the Oil and Gas Journal, December 16, 1948",
  body: `
  <p>On December 16, 1948, the <a href="https://en.wikipedia.org/wiki/Oil_%26_Gas_Journal"><cite>Oil and Gas Journal</cite></a>, a petroleum trade weekly published in Tulsa, ran a lighthearted column about a Danish scientist’s theory that carbon dioxide from burning coal and oil was warming the Earth. Four months later Guy Corfield, a research engineer at the Southern California Gas Company and technical editor of the Los Angeles trade magazine <cite>Gas</cite>, repeated the item in his own column. Investigative reporting by DeSmog has traced <a href="${desmog}">fossil-fuel industry warnings on climate change back to 1954</a>; these two clippings show the basic greenhouse-warming argument was already circulating in the American oil and gas press six years earlier, even if editors treated it as a punchline.</p>
  <div class="finding-sources">
    <figure>
      <figcaption>“Long-Range Forecast,” <a href="${journal}"><cite>Oil and Gas Journal</cite></a>, December 16, 1948, p. 49</figcaption>
      ${scan("oil-gas-journal-1948.jpg", 3024, 4273, "2050 2495 745 612", "Oil and Gas Journal, page 49", "M2346 2833 H2774 V3060 H2732 V3108 H2069 V2877 H2346 Z")}
      <div>
        <blockquote cite="${journal}">
          <p>A Danish scientist advances the theory that the gradual warming of the earth’s climate during the past couple of generations, which he states as an accepted fact, is caused by burning so much coal and oil. It’s not that these fuels warm things up but that they give off carbon dioxide which lies close to the earth and absorbs heat from the sun.</p>
          <p>Since 1881, he calculates, the carbon dioxide content of the atmosphere has increased one-quarter of 1 per cent a year, and this will increase as more fuel is burned. Even with doubled consumption, he figures the world’s mineral fuels will last at least 4,000 years, and by that time the atmosphere will be as warm and steamy as it was in the carboniferous era when giant ferns formed today’s coal and oil.</p>
          <p>So, with the climate getting warmer and Mother Nature at work making another batch of coal and oil, why worry about a fuel shortage?</p>
        </blockquote>
      </div>
    </figure>
    <figure>
      <figcaption>Guy Corfield, “Fuel in Remote Future,” <a href="${gas}"><cite>Gas</cite></a>, April 1949, p. 29</figcaption>
      ${scan("gas-1949.jpg", 3293, 4751, "1590 2995 1380 1142", "Gas, page 29", "M2700 3192 H2956 V3366 H1607 V3248 H2700 Z")}
      <div>
        <blockquote cite="${gas}">
          <p>In the long range theorizing department the prize seems to go to the Danish scientist who states that the earth’s climate is gradually becoming warmer, and that this is caused by the burning of so much coal and oil and gas. He does not claim that the heat produced by this combustion actually makes the world warmer, but rather that the resulting carbon dioxide in the atmosphere close to the earth’s surface absorbs increasing amounts of heat from the sun. […]</p>
          <p>So, with the earth’s surface becoming warmer, and the great cycle of nature moving toward replenishment of combustible material, why worry about a future fuel shortage?</p>
        </blockquote>
      </div>
    </figure>
  </div>`,
};
