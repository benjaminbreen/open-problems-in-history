import test from "node:test";
import assert from "node:assert/strict";
import { load } from "cheerio";
import { compilePost } from "../scripts/editor/documents.mjs";
import { exhibitPage, sourcePath } from "../scripts/post-content.mjs";
import { detailHTML } from "../src/render.js";

const context = { tally: {}, counts: {}, mine: {} };
const fragment = (html) => load(html, null, false);
const meta = { description: "Original summary", published: "", image: "", thumbnail: "" };
const original = {
  id: "sample",
  title: "Original question",
  short: "Original summary",
  matters: "This matters.",
  stuck: "Still open.",
  solved: "A test.",
  approach: ["Read the record."],
  flags: [],
  existing: [],
  archives: [],
};
function problem() {
  const $ = fragment(detailHTML({ ...context, manuscript: true }, original));
  $("hp-live").empty();
  return {
    problem: true,
    record: structuredClone(original),
    doc: { body: $.html(), metadata: { ...meta }, fields: {} },
  };
}
test("problem edits flow through plain record fields, rich body, and future vote states", () => {
  const base = problem();
  const $ = fragment(base.doc.body);
  $("hp-field[data-name=title]").text("Revised question");
  $("hp-field[data-name=short]").text("Revised catalog summary");
  $("hp-field[data-name=matters] p").html("Check the <em>archive</em>.");
  $("section").first().after('<aside class="post-inset"><p>Source note</p></aside>');
  const record = compilePost(base, { ...base.doc, body: $.html() });
  assert.equal(record.title, "Revised question");
  assert.equal(record.short, "Revised catalog summary");
  assert.equal(record.matters, "Check the archive.");
  assert.equal(record.editorial.ratedTitle, original.title);
  const html = detailHTML({ ...context, tally: { "sample:up": 17 } }, record);
  assert.match(html, /<em>archive<\/em>/);
  assert.match(html, /Source note/);
  assert.match(html, />17</);
  assert.doesNotMatch(html, /<hp-(live|field)/);
  assert.match(html, /id="cbox"/);
});
test("formatting a source paragraph alone does not snapshot unrelated page layout", () => {
  const base = problem(),
    $ = fragment(base.doc.body);
  $("hp-field[data-name=stuck]").html("<p><b>Still open.</b></p>");
  const record = compilePost(base, { ...base.doc, body: $.html() });
  assert.equal(record.editorial.layout, undefined);
  assert.equal(record.stuck, original.stuck);
  assert.match(detailHTML(context, record), /<b>Still open\.<\/b>/);
});
test("exhibit passage moves renumber their notes while preserving the original interactive module", () => {
  const body =
    '<article><h1>Notebook</h1><div class="lead-noted">' +
    ["a", "b"]
      .map(
        (id, i) =>
          `<div class="lead-passage"><p>${id}<sup class="lead-noteref"><a href="#note-${id}">${i + 1}</a></sup></p></div>`,
      )
      .join("") +
    '<section class="lead-notes"><ol>' +
    ["a", "b"].map((id) => `<li id="note-${id}"><a class="lead-note-number"></a>Source</li>`).join("") +
    '</ol></section></div><script type="module" src="/leads/notes.js"></script></article>';
  const base = { record: {}, doc: { body, metadata: { ...meta }, fields: {} } };
  const $ = fragment(body);
  $(".lead-passage").last().insertBefore($(".lead-passage").first());
  const updated = compilePost(base, {
    ...base.doc,
    body: $.html(),
    metadata: { ...meta, author: "A. Historian", extra: { archive: "Smithsonian" } },
  });
  const result = load(
    exhibitPage("<html><head><title>Notebook</title></head><body><main></main></body></html>", updated),
  );
  assert.equal(result(".lead-noteref a").first().attr("href"), "#note-b");
  assert.equal(result(".lead-noteref a").first().text(), "1");
  assert.equal(result(".lead-notes li").first().attr("id"), "note-b");
  assert.equal(result('script[type="module"]').attr("src"), "/leads/notes.js");
  assert.equal(result('meta[name="author"]').attr("content"), "A. Historian");
  assert.equal(result('meta[name="hp-archive"]').attr("content"), "Smithsonian");
});
test("metadata-only exhibit edits continue to use the original article template", () => {
  const base = {
    record: {},
    doc: { body: "<article><h1>Research</h1></article>", metadata: { ...meta }, fields: {} },
  };
  const record = compilePost(base, { ...base.doc, metadata: { ...meta, description: "New description" } });
  assert.equal(record.body, undefined);
  assert.equal(record.metadata.description, "New description");
  assert.throws(() => sourcePath("/leads/../../elsewhere"));
});
