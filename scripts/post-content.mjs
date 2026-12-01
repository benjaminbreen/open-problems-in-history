// Build-time integration for applied posts. The local authoring server lives separately.
import fs from "node:fs";
import { load } from "cheerio";
import { leadIndexLabel } from "../src/exhibits/leads/index.js";

export const postPath = /^\/(p|leads|cautionary-tales|null-results)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/;
const site = "https://historyproblems.com";

export function sourcePath(route) {
  const match = postPath.exec(route);
  if (!match) throw Error("Unknown post path");
  return match[1] === "p" ? `data/problems/${match[2]}.json` : `data/posts${route}.json`;
}

export function sourceRecord(route) {
  const path = sourcePath(route);
  return fs.existsSync(path) ? JSON.parse(fs.readFileSync(path, "utf8")) : {};
}

export function updateHead($, metadata) {
  const { title, description, image, author, published, label } = metadata;
  const meta = (key, value) => {
    if (!value) return;
    const attr = key.includes(":") && !key.startsWith("twitter:") ? "property" : "name";
    let el = $(`head meta[${attr}="${key}"]`);
    if (!el.length) el = $("<meta>").attr(attr, key).appendTo("head");
    el.attr("content", value);
  };
  if (title) {
    $("title").text(title + " · Open Problems in History");
    meta("og:title", title);
    meta("twitter:title", title);
  }
  for (const key of ["description", "og:description", "twitter:description"]) meta(key, description);
  if (image) for (const key of ["og:image", "twitter:image"]) meta(key, new URL(image, site).href);
  meta("author", author);
  meta("article:published_time", published);
  meta("article:section", label);
  for (const [key, value] of Object.entries(metadata.extra || {})) {
    if (/^[a-z][a-z0-9_-]{0,63}$/i.test(key)) meta("hp-" + key, value);
  }
  $('script[type="application/ld+json"]').each((_, el) => {
    const data = JSON.parse($(el).text());
    if (data["@type"] !== "Article") return;
    if (title) data.headline = title;
    if (description) data.description = description;
    if (image) data.image = new URL(image, site).href;
    if (author) data.author = { "@type": "Person", name: author };
    if (published) data.datePublished = published;
    $(el).text(JSON.stringify(data).replaceAll("<", "\\u003c"));
  });
}

export function exhibitPage(html, record) {
  if (!record.body && !record.metadata) return html;
  const $ = load(html);
  if (record.body != null) $("main").html(record.body);
  updateHead($, record.metadata || {});
  return $.html();
}

export function applyPostPages(out, overrides = new Map()) {
  const indexPath = out + "/leads/index.html";
  const index = load(fs.readFileSync(indexPath, "utf8"));
  let indexChanged = false;
  for (const group of ["leads", "cautionary-tales", "null-results", "p"]) {
    for (const slug of fs.readdirSync(out + "/" + group)) {
      const route = "/" + group + "/" + slug;
      if (!postPath.test(route)) continue;
      const path = out + route + "/index.html";
      if (!fs.existsSync(path)) continue;
      const record = overrides.get(route) ?? sourceRecord(route);
      if (group === "p") {
        if (!record.editorial?.metadata) continue;
        const $ = load(fs.readFileSync(path, "utf8"));
        updateHead($, record.editorial.metadata);
        fs.writeFileSync(path, $.html());
        continue;
      }
      if (!record.metadata && !record.body) continue;
      fs.writeFileSync(path, exhibitPage(fs.readFileSync(path, "utf8"), record));
      const card = index(`a.lead-entry[href="${route}"]`);
      if (!card.length) continue;
      const meta = record.metadata || {};
      for (const [selector, value] of [
        ["h2", meta.listingTitle || meta.title],
        [".lead-summary", meta.description],
      ]) {
        if (value) card.find(selector).text(value);
      }
      if (meta.label) card.find(".lead-label").html(leadIndexLabel(meta.label));
      if (meta.thumbnail) card.find("img").attr("src", meta.thumbnail);
      if (meta.published) {
        const time = card.find("time");
        time.attr("datetime", meta.published).text(
          "Published " +
            new Date(meta.published).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: meta.published.length === 10 ? "UTC" : "America/Los_Angeles",
            }),
        );
      }
      indexChanged = true;
    }
  }
  if (indexChanged) {
    index("ol.lead-index-list").each((_, list) => {
      const rows = index(list).children("li").get();
      rows.sort(
        (a, b) =>
          Date.parse(index(b).find("time").attr("datetime")) - Date.parse(index(a).find("time").attr("datetime")),
      );
      for (const row of rows) index(list).append(row);
    });
    fs.writeFileSync(indexPath, index.html());
  }
}
