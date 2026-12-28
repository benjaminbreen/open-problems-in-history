import { esc } from "../../render.js";
import { johnston } from "./johnston-1855.js";
import { oilGasJournal } from "./oil-gas-journal-1948.js";
import { portia } from "./portia-1614.js";

// Newest first. The build generates a separate page and sitemap entry for each finding.
export const findings = [oilGasJournal, johnston, portia];
export const findingsDescription = "Historical findings with scans and transcriptions of the original sources.";

export function findingsHTML() {
  return `<div class="leads-page leads-index">
    <h1 class="page-title">Findings</h1>
    <ol class="lead-index-list">${findings.map(({ slug, title, description, image, alt }) => `
      <li class="lead-index-row" id="${slug}">
        <a class="lead-entry" href="/findings/${slug}" aria-labelledby="title-${slug}">
          <h2 id="title-${slug}">${esc(title)}</h2>
          <div class="lead-excerpt">
            <img class="lead-thumb" src="${esc(image)}" alt="${esc(alt)}" width="168" height="126">
            <p class="lead-summary">${esc(description)}</p>
          </div>
          <div class="lead-index-details"><span class="lead-link">Scans and transcriptions <span aria-hidden="true">→</span></span></div>
        </a>
      </li>`).join("")}
    </ol>
  </div>`;
}

export function findingHTML({ slug, title, body }) {
  return `<article class="findings" id="${slug}">
    <h1>${esc(title)}</h1>
    ${body}
  </article>`;
}
