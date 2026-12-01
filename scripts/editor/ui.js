import { writeInto } from "./rich-text.js";
const route = new URL(location.href).searchParams.get("post");
const api = (name) => "/__edit/" + name + "?post=" + encodeURIComponent(route);
const q = (selector) => document.querySelector(selector);
const main = q("main"),
  toolbar = q("#hp-tools"),
  menu = q("#hp-menu"),
  dialog = q("#hp-dialog");
const status = q("#hp-status"),
  body = q("#hp-dialog-body"),
  actions = q("#hp-dialog-actions");
const problem = route.startsWith("/p/");
document.body.classList.add("hp-reading");
q("#hp-back").href = problem ? "/" : "/leads";
const state = await fetch(api("data")).then((r) => r.json());
let doc = state.doc,
  revision = state.revision,
  active,
  selected,
  timer,
  saving = Promise.resolve(),
  change = 0,
  saved = 0,
  busy = false;
let past = [],
  future = [];
const fieldSelector = "h1,h2,h3,h4,h5,h6,p,figcaption,li,dt,dd,blockquote,td,th,summary,label";
const blockSelector =
  "p,h1,h2,h3,h4,h5,h6,figure,header,aside,section,blockquote,li,dt,dd,table,details,nav,ul,ol,div,article";
const names = {
  back: "Navigation",
  votes: "Reader votes",
  metadata: "Problem metadata · Post details",
  helps: "Research needs",
  scores: "Rankings",
  recent: "Recent work timeline",
  related: "Related reading",
  ideas: "Reader contributions",
  needs: "Who can help · Post details",
  works: "Existing work · Post details",
  archives: "Archives and collections · Post details",
  comments: "Reader comments",
  explanations: "Model scores",
};
function announce(text, error = false) {
  status.textContent = text;
  status.toggleAttribute("data-error", error);
}
function paint() {
  main.innerHTML = doc.body;
  main
    .querySelectorAll("hp-live")
    .forEach((el) => el.setAttribute("aria-label", names[el.dataset.name] || el.dataset.name));
}
function closeText() {
  if (!active) return;
  const wasSelected = active.el.contains(selected) || !selected?.isConnected || selected === active.el;
  const field = active.close();
  active = null;
  if (wasSelected && field) select(unit(field));
}
function select(el) {
  selected?.removeAttribute("data-hp-selected");
  selected = el;
  selected?.setAttribute("data-hp-selected", "");
}
function snapshot() {
  const copy = main.cloneNode(true);
  if (active) {
    const field = copy.querySelector(".hp-writing");
    active.commit(field);
  }
  copy.querySelectorAll("[data-hp-selected]").forEach((el) => el.removeAttribute("data-hp-selected"));
  copy.querySelectorAll("hp-live").forEach((el) => el.removeAttribute("aria-label"));
  return { body: copy.innerHTML, metadata: structuredClone(doc.metadata), fields: structuredClone(doc.fields) };
}
let last;
function remember() {
  const next = snapshot();
  if (JSON.stringify(last) === JSON.stringify(next)) return;
  past.push(last);
  if (past.length > 45) past.shift();
  future = [];
  last = next;
}
function changed() {
  remember();
  change++;
  announce("Saving…");
  clearTimeout(timer);
  timer = setTimeout(() => flush().catch(showError), 650);
}
async function post(action, data) {
  const r = await fetch(api(action), {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Local-Editor": "1" },
    body: JSON.stringify({ revision, version: state.version, ...data }),
  });
  const result = await r.json();
  if (!r.ok) throw Error(result.error || "Could not save.");
  return result;
}
function showError(e) {
  announce(e.message, true);
  if (dialog.open) {
    let message = body.querySelector("[role=alert]");
    if (!message) {
      message = el("p");
      message.setAttribute("role", "alert");
      body.append(message);
    }
    message.textContent = e.message;
  }
}
function flush(force = false) {
  clearTimeout(timer);
  saving = saving
    .catch(() => {})
    .then(async () => {
      if (saved === change && !force) return;
      const generation = change;
      const result = await post("save", { doc: snapshot() });
      revision = result.revision;
      saved = generation;
      if (change === saved) announce("Saved on this Mac");
    });
  return saving;
}
window.addEventListener("beforeunload", (e) => {
  if (saved !== change) {
    e.preventDefault();
    e.returnValue = "";
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && saved !== change) flush().catch(showError);
});
function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text != null) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function button(text, fn, cls) {
  const b = el("button", text, cls);
  b.type = "button";
  b.onclick = () => Promise.resolve().then(fn).catch(showError);
  return b;
}
function modal(title) {
  menu.hidden = true;
  if (dialog.open) dialog.close();
  q("#hp-dialog h2").textContent = title;
  body.replaceChildren();
  actions.replaceChildren();
  dialog.showModal();
}
q("[data-close]").onclick = () => dialog.close();
q("#hp-dialog form").onsubmit = (e) => {
  e.preventDefault();
  actions.querySelector(".hp-primary")?.click();
};
function input(label, value = "", type = "text", parent = body) {
  const wrap = el("label", label),
    n = el(type === "textarea" ? "textarea" : "input");
  if (type !== "textarea") n.type = type;
  n.value = value ?? "";
  wrap.append(n);
  parent.append(wrap);
  return n;
}
function primary(text, fn) {
  actions.append(
    button(
      text,
      async () => {
        await fn();
        if (dialog.open) dialog.close();
      },
      "hp-primary",
    ),
  );
}
function options(items) {
  menu.replaceChildren(
    ...items.map(([label, fn]) =>
      button(label, () => {
        menu.hidden = true;
        return fn();
      }),
    ),
  );
  menu.hidden = false;
}
function safeURL(value) {
  if (!/^(https?:\/\/|\/(?!\/)|#|mailto:)/i.test(value))
    throw Error("Use a full https:// address or a site path.");
  return value;
}
function bounded(node) {
  return node && main.contains(node) && node !== main;
}
function unit(node) {
  if (!bounded(node)) return null;
  return (
    node.closest("figure,aside.post-inset,header.post-hero,blockquote.post-feature,.post-byline") ||
    node.closest(blockSelector)
  );
}
function editAt(node, x, y) {
  if (active?.el === node) return;
  closeText();
  select(unit(node));
  active = writeInto(node, changed);
  const pos = Number.isFinite(x) && active.editor.view.posAtCoords({ left: x, top: y })?.pos;
  active.editor.commands.focus(typeof pos === "number" ? pos : "end");
}
function readable(target) {
  const slot = target.closest("hp-field") || target.querySelector(":scope > hp-field");
  if (slot && !slot.querySelector("p,li,div")) return slot;
  const field = target.closest(fieldSelector);
  if (field && main.contains(field) && !field.querySelector("p,figure,ul,ol,div,table,section,form,hp-field"))
    return field;
  if (target.matches("div,span") && target.textContent.trim() && !target.children.length) return target;
}
main.addEventListener("click", (e) => {
  if (e.target.closest(".tiptap")) return;
  e.preventDefault();
  menu.hidden = true;
  if (e.target.closest("hp-live")) {
    closeText();
    select(null);
    openDetails();
    return;
  }
  const target = e.target;
  const field = readable(target);
  if (target.closest("img")) {
    closeText();
    select(target.closest("img"));
    return;
  }
  if (target.closest(".lead-noteref,.lead-note-number")) return;
  if (target.closest(".post-credit") && !active) {
    const badge = target.closest(".post-credit");
    modal("AI credit");
    const model = input("AI system", badge.textContent.replace(/^Written by /, ""));
    primary("Update credit", () => {
      badge.textContent = "Written by " + model.value.trim();
      changed();
    });
    actions.prepend(
      button("Remove credit", () => {
        badge.remove();
        changed();
        dialog.close();
      }),
    );
    return;
  }
  if (field) {
    editAt(field, e.clientX, e.clientY);
  } else {
    closeText();
    select(unit(target));
  }
});
toolbar.addEventListener("mousedown", (e) => {
  if (e.target.closest("button")) e.preventDefault();
});
function anchor() {
  let node = selected || main.querySelector("article > :last-child:not(script), main > :last-child");
  if (!bounded(node)) node = main.lastElementChild;
  if (node?.matches("img")) node = node.closest("figure") || node;
  return node;
}
function place(node) {
  closeText();
  let at = anchor();
  if (at?.closest("hp-field")) {
    const field = at.closest("hp-field");
    // Article blocks are siblings of canonical fields so the API keeps clean prose.
    at = field.closest("section") || field.closest(".head") || at;
  }
  if (!at || at.matches("article")) (at || main).append(node);
  else if (node.matches("figure") && at.closest(".post-hero")) at.closest(".post-hero").append(node);
  else if (at.closest("figcaption")) (at.closest("figure") || at).after(node);
  else at.after(node);
  select(node);
  changed();
  node.scrollIntoView({ block: "nearest" });
}
function newBlock(kind) {
  const choices = {
    Paragraph: ["p", null, "Write a paragraph…"],
    Heading: ["h2", null, "Section heading"],
    "Featured text": ["blockquote", "post-feature", "Featured passage"],
    "Authorship credit": ["p", "post-byline", "By " + (doc.metadata.author || "Author")],
  };
  if (kind === "Image") return imageDialog();
  let node;
  if (choices[kind]) node = el(...choices[kind]);
  else {
    node = el(kind === "Hero" ? "header" : "aside", null, kind === "Hero" ? "post-hero" : "post-inset");
    node.append(
      el(kind === "Hero" ? "h2" : "h3", kind === "Hero" ? "Hero headline" : "Inset heading"),
      el("p", "Write here…"),
    );
  }
  place(node);
  const target = node.firstElementChild || node;
  editAt(target);
  active.editor.commands.selectAll();
}
function imageDialog(existing) {
  closeText();
  modal(existing ? "Image details" : "Insert image");
  const figure = existing?.closest("figure");
  const src = input("Image URL or site path", existing?.getAttribute("src"));
  const file = input("Or choose an image from this Mac", "", "file");
  file.accept = "image/png,image/jpeg,image/webp,image/gif";
  const alt = input("Alternative text", existing?.alt);
  const caption = input(
    "Caption",
    (figure?.querySelector("hp-field[data-name=caption]") || figure?.querySelector("figcaption"))?.textContent,
    "textarea",
  );
  const oldCaption = caption.value;
  primary(existing ? "Update image" : "Insert image", async () => {
    let url = src.value.trim();
    if (file.files.length) {
      const r = await fetch(api("upload"), {
        method: "POST",
        headers: { "X-Local-Editor": "1" },
        body: file.files[0],
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.error);
      url = data.url;
    }
    safeURL(url);
    const pic = existing || el("img");
    pic.setAttribute("src", url);
    pic.alt = alt.value;
    if (existing) {
      if (caption.value !== oldCaption && figure) {
        const f = figure.querySelector("figcaption") || figure.appendChild(el("figcaption"));
        const slot = f.querySelector("hp-field");
        if (slot) slot.textContent = caption.value;
        else f.textContent = caption.value;
      }
      changed();
    } else {
      const f = el("figure", null, "post-figure");
      f.append(pic, el("figcaption", caption.value));
      place(f);
    }
  });
}
function textCredit(link = false) {
  const editing = active;
  const range = editing && { ...editing.editor.state.selection.toJSON() };
  modal(link ? "Edit link" : "Credit this passage");
  const existingMark = editing?.editor.getAttributes(link ? "sourceLink" : "attribution");
  const value = input(
    link ? "Link address" : "AI system",
    link ? existingMark?.attributes?.href : existingMark?.model,
  );
  if (existingMark && Object.keys(existingMark).length)
    actions.append(
      button(link ? "Remove link" : "Remove credit", () => {
        editing.editor
          .chain()
          .focus()
          .unsetMark(link ? "sourceLink" : "attribution", { extendEmptyMarkRange: true })
          .run();
        dialog.close();
      }),
    );
  primary(link ? "Set link" : "Add credit", () => {
    const text = value.value.trim();
    if (!text) throw Error("Enter " + (link ? "a link address." : "the AI system name."));
    if (link) safeURL(text);
    if (editing) {
      let ch = editing.editor.chain().focus().setTextSelection({ from: range.anchor, to: range.head });
      if (range.anchor !== range.head || existingMark?.model || existingMark?.attributes) {
        ch.extendMarkRange(link ? "sourceLink" : "attribution")
          .setMark(link ? "sourceLink" : "attribution", link ? { attributes: { href: text } } : { model: text })
          .run();
      } else if (link)
        ch.insertContent({
          type: "text",
          text,
          marks: [{ type: "sourceLink", attrs: { attributes: { href: text } } }],
        }).run();
      else {
        ch.insertContent({ type: "creditBadge", attrs: { model: text } }).run();
      }
    } else if (link) throw Error("Select some text in the post first.");
    else {
      const p = el("p");
      p.append(el("span", "Written by " + text, "post-credit"));
      place(p);
    }
  });
}
function blockMenu() {
  closeText();
  const node = selected || anchor();
  if (!node) return;
  const entries = [];
  const label = (n) =>
    n.matches("img")
      ? "image"
      : n.matches(".lead-passage")
        ? "passage with notes"
        : n.matches("header")
          ? "hero"
          : n.matches("aside")
            ? "inset"
            : n.tagName.toLowerCase();
  if (node.matches("img") || (node.matches("figure") && node.querySelector("img")))
    entries.push(["Image details", () => imageDialog(node.matches("img") ? node : node.querySelector("img"))]);
  const group = node.parentElement?.closest("figure,header,aside,.lead-passage,section,article");
  if (bounded(group) && group !== node)
    entries.push([
      "Select enclosing " + label(group),
      () => {
        select(group);
        blockMenu();
      },
    ]);
  if (node.matches("header") && node.querySelector("h1") && !node.querySelector("hp-live")) {
    entries.push([
      "Remove hero and keep headline",
      () => {
        const title = node.querySelector("h1");
        node.before(title);
        node.remove();
        select(title);
        changed();
      },
    ]);
  }
  const pinned =
    node.matches("article,h1,hp-live") || !!node.querySelector("hp-live,h1") || !!node.closest("hp-field");
  if (!pinned) {
    for (const [title, prev] of [
      ["Move up", true],
      ["Move down", false],
    ])
      entries.push([
        title,
        () => {
          const sibling = prev ? node.previousElementSibling : node.nextElementSibling;
          if (!sibling || sibling.matches(".lead-notes,script")) return;
          if (prev) sibling.before(node);
          else sibling.after(node);
          changed();
        },
      ]);
    entries.push([
      "Remove " + label(node),
      () => {
        let remove = node;
        if (node.matches("img")) {
          const f = node.closest("figure");
          if (f && f.querySelectorAll("img").length === 1) remove = f;
        }
        const next = remove.previousElementSibling || remove.nextElementSibling;
        remove.remove();
        select(bounded(next) ? next : null);
        changed();
      },
    ]);
  }
  options(entries.length ? entries : [["Post details", openDetails]]);
}
const displayName = (key) =>
  ({
    listingTitle: "Listing headline override",
    description: "Summary for listings and sharing",
    thumbnail: "Listing thumbnail",
    image: "Social preview image",
    author: "Article author",
    published: "Publication date",
    label: "Category / location label",
    region: "Region",
    field: "Field",
    start: "Start year",
    end: "End year",
    flags: "Research tags",
    archives: "Archives and collections",
    existing: "Existing work",
    needs: "Who can help",
    provenance: "Authorship and provenance",
  })[key] || key.replaceAll("_", " ");
const shapes = {
  archives: { repository: "", collection: "", url: "", digitized: "none", note: "", holdings: [] },
  holdings: { name: "", url: "", ref: "", note: "" },
  existing: { authors: "", title: "", year: 2000, venue: "", url: "", note: "" },
  needs: { who: "archivists", ask: "" },
};
function recordControl(parent, key, value) {
  if (value === null || typeof value !== "object") {
    const n = input(
      displayName(key),
      value,
      typeof value === "number" ? "number" : typeof value === "string" && value.length > 120 ? "textarea" : "text",
      parent,
    );
    return () => (typeof value === "number" ? Number(n.value) : value === null && !n.value ? null : n.value);
  }
  const fold = el("details"),
    title = el("summary", displayName(key));
  fold.append(title);
  const content = el("div");
  fold.append(content);
  parent.append(fold);
  if (Array.isArray(value)) {
    const children = [];
    const add = (item) => {
      const row = el("div");
      const name = String(item?.title || item?.repository || item?.name || item?.who || key);
      const read = recordControl(row, name, item);
      row.append(
        button("Remove", () => {
          row.remove();
        }),
      );
      content.insertBefore(row, addButton);
      children.push([row, read]);
    };
    const addButton = button("Add entry", () => add(structuredClone(shapes[key] || "")));
    content.append(addButton);
    value.forEach(add);
    return () => children.filter(([row]) => row.isConnected).map(([, read]) => read());
  }
  const fields = Object.entries(value).map(([k, v]) => [k, recordControl(content, k, v)]);
  return () => Object.fromEntries(fields.map(([k, read]) => [k, read()]));
}
function openDetails() {
  closeText();
  modal("Post details");
  const readers = [];
  const titleNode = main.querySelector("h1 hp-field, h1");
  const titleTarget = titleNode?.querySelector("hp-field") || titleNode;
  if (titleTarget) {
    const titleValue = titleTarget.textContent.trim();
    const headline = input("Headline", titleValue);
    readers.push(() => {
      if (headline.value.trim() !== titleValue) titleTarget.textContent = headline.value.trim();
    });
  }
  for (const key of [
    "author",
    "description",
    "published",
    "image",
    "listingTitle",
    ...(problem ? [] : ["label", "thumbnail"]),
  ]) {
    const summary = problem && key === "description" && main.querySelector("hp-field[data-name=short]");
    const before = summary ? summary.textContent.trim() : doc.metadata[key] || "";
    const n = input(displayName(key), before, key === "description" ? "textarea" : "text");
    readers.push(() => {
      if (n.value.trim() === before) return;
      doc.metadata[key] = n.value.trim();
      if (summary) summary.textContent = n.value.trim();
    });
  }
  if (problem) {
    const fields = { ...doc.fields };
    fields.needs ||= [];
    for (const [k, v] of Object.entries(fields)) {
      const read = recordControl(body, k, v);
      readers.push(() => {
        doc.fields[k] = read();
      });
    }
  }
  const extra = el("details");
  extra.append(el("summary", "Custom metadata"));
  body.append(extra);
  const list = el("div");
  extra.append(list);
  const metadataRows = [];
  const addMeta = (key = "", value = "") => {
    const row = el("div");
    list.append(row);
    const name = input("Name", key, "text", row),
      text = input("Value", value, "text", row);
    row.append(button("Remove", () => row.remove()));
    metadataRows.push([row, name, text]);
  };
  for (const [k, v] of Object.entries(doc.metadata.extra || {})) addMeta(k, v);
  extra.append(
    button("Add metadata", () => {
      extra.open = true;
      addMeta();
    }),
  );
  readers.push(() => {
    const entries = metadataRows
      .filter(([row, name]) => row.isConnected && name.value.trim())
      .map(([, k, v]) => [k.value.trim(), v.value]);
    if (entries.length || doc.metadata.extra) doc.metadata.extra = Object.fromEntries(entries);
  });
  const history = el("details");
  history.append(el("summary", "Draft and revision history"));
  const historyBody = el("div");
  history.append(historyBody);
  body.append(history);
  if (state.history.length) {
    const selectRev = el("select");
    selectRev.setAttribute("aria-label", "Earlier source revision");
    state.history.forEach((id) => {
      const o = el(
        "option",
        "Before " +
          id
            .slice(0, 19)
            .replace("T", " ")
            .replace(/(\d\d)-(\d\d)-(\d\d)$/, "$1:$2:$3") +
          " UTC",
      );
      o.value = id;
      selectRev.append(o);
    });
    historyBody.append(
      selectRev,
      button("Restore as draft", async () => {
        await flush();
        await post("restore", { previous: selectRev.value });
        location.reload();
      }),
    );
  } else historyBody.append(el("p", "Earlier versions appear here after you apply an edit."));
  historyBody.append(
    button("Download draft copy", () => {
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(snapshot(), null, 2)], { type: "application/json" }),
      );
      const a = el("a");
      a.href = url;
      a.download = route.split("/").pop() + "-draft.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }),
  );
  historyBody.append(
    button("Discard local draft", async () => {
      if (!confirm("Discard this local draft and return to the applied post?")) return;
      await saving.catch(() => {});
      await post("discard", {});
      saved = change;
      location.reload();
    }),
  );
  primary("Save details", () => {
    readers.forEach((read) => read());
    changed();
  });
}
function stepHistory(back) {
  const from = back ? past : future,
    to = back ? future : past;
  if (!from.length) return;
  closeText();
  select(null);
  to.push(last);
  doc = structuredClone(from.pop());
  last = structuredClone(doc);
  paint();
  change++;
  announce("Saving…");
  clearTimeout(timer);
  timer = setTimeout(() => flush().catch(showError), 500);
}
function preview() {
  modal("Preview draft");
  const openPreview = async (target) => {
    const w = window.open("about:blank", "_blank");
    if (!w) throw Error("Allow the local preview tab to open.");
    w.opener = null;
    try {
      await flush(true);
      w.location.href = target + "?hp-preview=" + encodeURIComponent(route);
      dialog.close();
    } catch (e) {
      w.close();
      throw e;
    }
  };
  actions.append(
    button(problem ? "Ranked catalog" : "Leads index", () => openPreview(problem ? "/" : "/leads")),
    button("Article", () => openPreview(route), "hp-primary"),
  );
}
function apply() {
  closeText();
  modal("Apply changes to source?");
  body.append(
    el(
      "p",
      "This writes your draft to the local repository. The live site updates through your usual commit and deploy workflow.",
    ),
  );
  actions.append(button("Keep editing", () => dialog.close()));
  primary("Apply changes", async () => {
    if (busy) return;
    busy = true;
    toolbar.inert = true;
    dialog.querySelector("form").inert = true;
    try {
      await flush(true);
      announce("Checking the site build…");
      await post("apply", {});
      saved = change;
      location.assign(route);
    } finally {
      busy = false;
      toolbar.inert = false;
      dialog.querySelector("form").inert = false;
    }
  });
}
const commands = {
  bold: () => active?.editor.chain().focus().toggleBold().run(),
  italic: () => active?.editor.chain().focus().toggleItalic().run(),
  link: () => textCredit(true),
  credit: () => textCredit(false),
  details: openDetails,
  block: blockMenu,
  insert: () =>
    options(
      ["Paragraph", "Heading", "Inset box", "Hero", "Featured text", "Image", "Authorship credit"].map((kind) => [
        kind,
        () => newBlock(kind),
      ]),
    ),
  undo: () => stepHistory(true),
  redo: () => stepHistory(false),
  preview,
  apply,
};
toolbar.onclick = (e) => {
  const name = e.target.closest("[data-do]")?.dataset.do;
  if (name) commands[name]();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    menu.hidden = true;
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    flush(true).catch(showError);
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z" && !active && !dialog.open) {
    e.preventDefault();
    stepHistory(!e.shiftKey);
  }
});
paint();
last = snapshot();
announce(
  state.conflict
    ? "Source changed since this draft. See the editing guide before applying."
    : revision
      ? "Saved on this Mac"
      : "Draft on this Mac",
  state.conflict,
);
