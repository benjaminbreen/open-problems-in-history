import fs from "node:fs";
import { load } from "cheerio";
import { detailHTML } from "../../src/render.js";
import { sourceRecord } from "../post-content.mjs";

export const readJSON = (path) => JSON.parse(fs.readFileSync(path, "utf8"));
const fragment = (html) => load(html, null, false);
const textValue = (el) => el.text().replace(/\s+/g, " ").trim();
const recordFields = ["region", "field", "start", "end", "flags", "archives", "existing", "needs", "provenance"];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function loadPost(out, route) {
  const page = fs.readFileSync(out + route + "/index.html", "utf8");
  const $ = load(page);
  const record = sourceRecord(route);
  const problem = route.startsWith("/p/");
  const listing = load(fs.readFileSync(out + "/leads/index.html", "utf8"));
  const card = listing(`a.lead-entry[href="${route}"]`);
  const metadata = {
    description: $('meta[name="description"]').attr("content") || "",
    image: $('meta[property="og:image"]').attr("content") || "",
    author: $('meta[name="author"]').attr("content") || "",
    published:
      card.find("time").attr("datetime") ||
      $('meta[property="article:published_time"]').attr("content") ||
      record.provenance?.drafted_on ||
      "",
    label: card.find(".lead-label").text() || "",
    thumbnail: card.find("img").attr("src") || "",
    listingTitle: "",
    ...(problem ? record.editorial?.metadata : record.metadata),
  };
  let body = $("main").html();
  let fields = {};
  if (problem) {
    const p = readJSON(out + "/data/problems.json").find((x) => x.id === record.id);
    const round = readJSON(out + "/data/research-potential.json");
    body = detailHTML(
      { ai: round.ai, ballots: round.ballots, tally: {}, counts: {}, mine: {}, manuscript: true },
      p,
    );
    const manuscript = fragment(body);
    manuscript("hp-live").empty();
    body = manuscript.html();
    fields = Object.fromEntries(recordFields.filter((k) => record[k] != null).map((k) => [k, record[k]]));
  }
  return { page, record, doc: { body, metadata, fields }, problem };
}

function checkURL(value) {
  if (!value || /^(?:https?:\/\/|\/(?!\/)|#|mailto:)/i.test(value)) return;
  throw Error("Use an https:// address or a site path for links and images.");
}

function validateDocument(doc, original) {
  if (typeof doc?.body !== "string" || !doc.body.trim() || !doc.metadata || !doc.fields)
    throw Error("Incomplete draft");
  const $ = fragment(doc.body);
  const base = fragment(original.body);
  // Exhibit modules own their existing scripts and embedded viewers. New rich text
  // and media are inert; imported content cannot introduce executable markup.
  const active = (page) =>
    new Set(
      page("script, iframe, object, embed, style, link, base")
        .map((_, el) => page.html(el))
        .get(),
    );
  const trusted = active(base);
  for (const item of active($)) if (!trusted.has(item)) throw Error("The post contains an unsupported embed.");
  const oldAttrs = new Set();
  base("*").each((_, el) => {
    for (const [k, v] of Object.entries(el.attribs)) oldAttrs.add(k + "\0" + v);
  });
  $("*").each((_, el) => {
    for (const [k, v] of Object.entries(el.attribs)) {
      if (oldAttrs.has(k + "\0" + v)) continue;
      if (/^on|^srcdoc$|^formaction$/i.test(k)) throw Error("Unsupported HTML attribute.");
      if (["href", "src", "xlink:href", "action"].includes(k)) checkURL(v);
    }
  });
  for (const key of ["image", "thumbnail"]) checkURL(doc.metadata[key]);
  if (doc.metadata.published && !Number.isFinite(Date.parse(doc.metadata.published)))
    throw Error("Enter a valid publication date.");
  if (
    doc.metadata.extra != null &&
    (typeof doc.metadata.extra !== "object" ||
      Array.isArray(doc.metadata.extra) ||
      Object.entries(doc.metadata.extra).some(
        ([k, v]) => !/^[a-z][a-z0-9_-]{0,63}$/i.test(k) || typeof v !== "string",
      ))
  )
    throw Error("Custom metadata needs a name and text value.");
  return $;
}

function alignNotes($) {
  $(".lead-noted").each((_, grid) => {
    const list = $(grid).children(".lead-notes").find("ol").first();
    if (!list.length) return;
    let number = 0;
    for (const [i, node] of $(grid).children().not(".lead-notes,script").get().entries()) {
      let row = $(node);
      if (!row.hasClass("lead-passage")) row = row.wrap('<div class="lead-passage"></div>').parent();
      row.css("--note-row", String(i + 1));
      row.find(".lead-noteref a").each((_, a) => {
        const note = list
          .children("li")
          .filter((_, li) => "#" + li.attribs.id === $(a).attr("href"))
          .first();
        if (!note.length) return;
        number++;
        $(a)
          .text(number)
          .attr("aria-label", "Footnote " + number);
        note.css("--note-row", String(i + 1)).appendTo(list);
        note
          .find(".lead-note-number")
          .text(number)
          .attr("aria-label", "Return to reference " + number);
      });
    }
    const refs = new Set(
      $(grid)
        .find(".lead-noteref a")
        .map((_, el) => $(el).attr("href"))
        .get(),
    );
    list.children("li").each((_, li) => {
      if (!refs.has("#" + li.attribs.id)) $(li).remove();
    });
  });
}

function readField($, el, name) {
  if (name === "approach")
    return $(el)
      .children("li")
      .map((_, li) => textValue($(li)))
      .get();
  const paragraphs = $(el).children("p");
  return paragraphs.length
    ? paragraphs
        .map((_, p) => textValue($(p)))
        .get()
        .join("\n\n")
    : textValue($(el));
}

export function compilePost(base, doc) {
  const $ = validateDocument(doc, base.doc);
  const before = fragment(base.doc.body);
  const title = textValue($("h1").first());
  if (!title) throw Error("The post needs a headline.");
  const meta = { ...(base.problem ? base.record.editorial?.metadata : base.record.metadata) };
  for (const [key, value] of Object.entries(doc.metadata)) {
    if (!same(value, base.doc.metadata[key])) meta[key] = value;
  }
  if (title !== textValue(before("h1").first())) meta.title = title;
  if (!base.problem) {
    const record = { ...base.record, metadata: meta };
    if ($.html() !== before.html()) {
      alignNotes($);
      record.body = $.html();
    }
    return record;
  }

  const record = structuredClone(base.record);
  const editorial = (record.editorial ||= {});
  editorial.metadata = meta;
  for (const key of recordFields) {
    if (same(base.doc.fields[key], doc.fields[key])) continue;
    const value = doc.fields[key];
    if (["start", "end"].includes(key) && !Number.isInteger(value)) throw Error("Period years must be integers.");
    if (["existing", "archives", "needs", "flags"].includes(key) && !Array.isArray(value))
      throw Error("Invalid " + key);
    record[key] = value;
  }
  function validateLinks(value) {
    if (!value || typeof value !== "object") return;
    for (const [key, item] of Object.entries(value)) {
      if (key === "url" && item) checkURL(item);
      else validateLinks(item);
    }
  }
  validateLinks(doc.fields);
  const rich = (editorial.rich ||= {});
  for (const node of before("hp-field").get()) {
    const name = node.attribs["data-name"];
    const current = $("hp-field").filter((_, n) => n.attribs["data-name"] === name);
    if (!current.length && name === "title") throw Error("Keep the problem headline.");
    const old = before(node);
    if (current.length && current.html() === old.html()) continue;
    const val = current.length ? readField($, current, name) : "";
    if (name === "caption") editorial.image = { ...editorial.image, caption: val };
    else if (name === "caseTitle" || name === "caseText")
      record.caseStudy[name === "caseTitle" ? "title" : "text"] = val;
    else if (name === "approach")
      record.approach = typeof base.record.approach === "string" && val.length === 1 ? val[0] : val || [];
    else record[name] = val;
    if (name === "title" && val !== base.record.title) editorial.ratedTitle ||= base.record.title;
    // Let the normal renderer link citations for plain prose. Keep authored markup
    // only for fields with formatting the canonical plain-text record cannot hold.
    if (current.length && current.find("*").not("p, li").length) rich[name] = current.html();
    else delete rich[name];
  }
  if (meta.description == null && record.short !== base.record.short) meta.description = record.short;
  // The short field drives the catalog, API and default social description.
  if (meta.description === base.record.short && record.short !== base.record.short)
    meta.description = record.short;
  const img = $("figure.pic img");
  if (before("figure.pic img").length && !img.length) {
    editorial.noImage = true;
    $(".head").removeClass("has-img");
  } else if (img.length) {
    delete editorial.noImage;
    editorial.image = { ...editorial.image, src: img.attr("src"), alt: img.attr("alt") };
  }
  $("hp-live, hp-field").empty();
  before("hp-live, hp-field").empty();
  if ($.html() !== before.html()) editorial.layout = $.html();
  return record;
}
