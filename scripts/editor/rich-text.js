import { Editor, Mark, Node } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";

const sourceLink = Mark.create({
  name: "sourceLink",
  inclusive: false,
  addAttributes: () => ({ attributes: { default: {} } }),
  parseHTML: () => [
    {
      tag: "a[href]",
      getAttrs: (el) => ({
        attributes: Object.fromEntries(
          [...el.attributes]
            .filter((a) => ["href", "rel", "title", "target", "class", "id", "aria-label"].includes(a.name))
            .map((a) => [a.name, a.value]),
        ),
      }),
    },
  ],
  renderHTML: ({ mark }) => ["a", mark.attrs.attributes, 0],
});
const attribution = Mark.create({
  name: "attribution",
  inclusive: false,
  addAttributes: () => ({ model: { default: "" } }),
  parseHTML: () => [{ tag: "span[data-written-by]", getAttrs: (el) => ({ model: el.dataset.writtenBy }) }],
  renderHTML: ({ mark }) => [
    "span",
    { "data-written-by": mark.attrs.model, title: "Written by " + mark.attrs.model },
    0,
  ],
});
const creditBadge = Node.create({
  name: "creditBadge",
  inline: true,
  group: "inline",
  atom: true,
  addAttributes: () => ({ model: { default: "" } }),
  parseHTML: () => [
    { tag: "span.post-credit", getAttrs: (el) => ({ model: el.textContent.replace(/^Written by /, "") }) },
  ],
  renderHTML: ({ node }) => ["span", { class: "post-credit" }, "Written by " + node.attrs.model],
});
const token = Node.create({
  name: "originalInline",
  inline: true,
  group: "inline",
  atom: true,
  addAttributes: () => ({ id: { default: "" }, label: { default: "" } }),
  parseHTML: () => [
    { tag: "span[data-hp-token]", getAttrs: (el) => ({ id: el.dataset.hpToken, label: el.textContent }) },
  ],
  renderHTML: ({ node }) => [
    "span",
    { "data-hp-token": node.attrs.id, contenteditable: "false" },
    node.attrs.label,
  ],
});

export function writeInto(target, onChange) {
  // Consecutive prose paragraphs share one ProseMirror document, so selections,
  // pasting, Return, Backspace and keyboard undo work across paragraph boundaries.
  const plain = (node) =>
    node?.matches("p") &&
    [...node.attributes].every((a) => a.name === "data-hp-selected") &&
    !node.querySelector("hp-field,hp-live,script,iframe");
  const grouped = plain(target);
  let el = target;
  if (grouped) {
    let first = target,
      last = target;
    while (plain(first.previousElementSibling)) first = first.previousElementSibling;
    while (plain(last.nextElementSibling)) last = last.nextElementSibling;
    const range = document.createRange();
    range.setStartBefore(first);
    range.setEndAfter(last);
    el = document.createElement("div");
    el.append(range.extractContents());
    range.insertNode(el);
    target.removeAttribute("data-hp-selected");
  }
  const source = el.innerHTML;
  const buffer = el.cloneNode(true);
  const originals = new Map();
  for (const child of buffer.querySelectorAll(
    "sup,sub,svg,button,small,time,abbr,code,br[id],span:not([data-written-by]):not(.post-credit),i[class],img,a[id]:not([href])",
  )) {
    if (!buffer.contains(child)) continue;
    const id = String(originals.size);
    originals.set(id, child.outerHTML);
    const span = document.createElement("span");
    span.dataset.hpToken = id;
    span.textContent = child.textContent || child.getAttribute("alt") || "◊";
    child.replaceWith(span);
  }
  el.innerHTML = "";
  el.classList.add("hp-writing");
  let dirty = false;
  const editor = new Editor({
    element: el,
    extensions: [
      StarterKit.configure({
        link: false,
        heading: false,
        codeBlock: false,
        blockquote: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        horizontalRule: false,
        dropcursor: false,
      }),
      sourceLink,
      attribution,
      creditBadge,
      token,
    ],
    content: grouped ? buffer.innerHTML : "<p>" + buffer.innerHTML + "</p>",
    injectCSS: false,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-label": el.closest("h1") || el.matches("h1") ? "Post headline" : "Edit passage",
        "aria-multiline": "true",
      },
      transformPastedHTML: (html) => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        for (const node of doc.querySelectorAll("script,iframe,style,object,embed,svg,img")) node.remove();
        for (const node of doc.body.querySelectorAll("*")) {
          for (const attr of [...node.attributes]) {
            if (attr.name !== "href" || !/^(https?:\/\/|\/(?!\/)|#|mailto:)/i.test(attr.value))
              node.removeAttribute(attr.name);
          }
        }
        return doc.body.innerHTML;
      },
    },
    onUpdate: () => {
      dirty = true;
      onChange();
    },
  });
  function html() {
    if (!dirty) return source;
    const template = document.createElement("template");
    template.innerHTML = editor.getHTML();
    for (const span of template.content.querySelectorAll("[data-hp-token]")) {
      if (originals.has(span.dataset.hpToken)) span.outerHTML = originals.get(span.dataset.hpToken);
    }
    if (grouped) return template.innerHTML;
    const paragraphs = [...template.content.children];
    // The parent owns the article's typography and identity. Keep inline edits inside it.
    return paragraphs.map((p) => p.innerHTML).join("<br><br>");
  }
  function commit(element) {
    element.innerHTML = html();
    element.classList.remove("hp-writing");
    if (!element.className) element.removeAttribute("class");
    if (!grouped) return element;
    const index = editor.state.selection.$from.index(0);
    const selected = element.children[index] || element.firstElementChild;
    element.replaceWith(...element.childNodes);
    return selected;
  }
  return {
    el,
    editor,
    commit,
    close() {
      // Capture the selection before destroying its editable DOM.
      const result = commit(el);
      editor.destroy();
      return result;
    },
  };
}
