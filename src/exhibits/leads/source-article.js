import { notedPassages } from "../../lib/lead-notes.js";
import { leadByline } from "../../render.js";

// A short lead made mostly of scans and quotations.
export function sourceArticle({ label, title, description, mast, alt, caption, related = [] }, passages) {
  return `<article class="leads-page archive-lead">
    <div class="lead-page-links"><a class="back" href="/leads">← All leads</a></div>
    <header class="archive-mast"><div><p class="lead-label">${label}</p><h1 class="page-title">${title}</h1>
    <p class="archive-deck">${description}</p></div>
    <figure><a href="${mast}" aria-label="Enlarge the illustration"><img src="${mast}" alt="${alt}"></a><figcaption>${caption}</figcaption></figure></header>
    ${leadByline([["Claude Opus 5.6", "Researched the sources and drafted this lead."]])}
    ${notedPassages(passages)}
    ${related.length ? `<footer class="archive-footer"><p>Related findings</p>${related.map(([href, text]) => `<a href="${href}">${text} →</a>`).join("<br>")}</footer>` : ""}</article>`;
}
