import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID, createHash } from "node:crypto";
import { spawn, execFile } from "node:child_process";
import { promisify } from "node:util";
import { build } from "esbuild";
import { load } from "cheerio";
import { loadPost, compilePost, readJSON } from "./documents.mjs";
import { readProblems } from "../../api/problems.js";
import { postPath, sourcePath } from "../post-content.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
process.chdir(path.resolve(here, "../.."));
const storage = ".data/editor";
const builds = storage + "/builds";
const uploads = storage + "/uploads";
for (const dir of [builds, uploads]) fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
const hash = (data) => createHash("sha256").update(data).digest("hex");
const slug = (route) => route.slice(1).replace("/", "--");
const draftFile = (route) => `${storage}/drafts/${slug(route)}.json`;
const historyDir = (route) => `${storage}/history/${slug(route)}`;
const optional = (file) => (fs.existsSync(file) ? readJSON(file) : null);
function atomic(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + "." + randomUUID() + ".tmp";
  fs.writeFileSync(tmp, content, { mode: 0o600 });
  fs.renameSync(tmp, file);
}
const jsonFile = (file, data) => atomic(file, JSON.stringify(data, null, 2) + "\n");
// Reopening the command reuses this checkout's editor and its draft revision checks.
const lockFile = storage + "/session.json";
function showAddress(port) {
  const url = `http://127.0.0.1:${port}/leads`;
  console.log("Local post editor: " + url);
  if (!process.argv.includes("--no-open") && process.platform === "darwin")
    spawn("open", [url], { stdio: "ignore" }).unref();
}
function claimSession() {
  try {
    fs.writeFileSync(lockFile, JSON.stringify({ pid: process.pid }), { flag: "wx", mode: 0o600 });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const existing = readJSON(lockFile);
    try {
      process.kill(existing.pid, 0);
    } catch (e) {
      if (e.code !== "ESRCH") throw e;
      fs.unlinkSync(lockFile);
      return claimSession();
    }
    if (existing.port) showAddress(existing.port);
    else console.log("The local editor is starting in another terminal.");
    process.exit(0);
  }
}
claimSession();
process.once("exit", () => {
  if (optional(lockFile)?.pid === process.pid) fs.rmSync(lockFile, { force: true });
});
function cleanBuilds() {
  for (const id of fs.readdirSync(builds)) {
    if (/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id))
      fs.rmSync(path.join(builds, id), { recursive: true, force: true });
  }
}
cleanBuilds();
async function buildSite(staged) {
  const id = randomUUID(),
    out = path.join(builds, id);
  const stage = path.join(storage, id + ".json");
  if (staged) jsonFile(stage, staged);
  try {
    await promisify(execFile)(process.execPath, ["scripts/build.mjs"], {
      env: { ...process.env, HP_LOCAL_BUILD: id, HP_STAGED_RECORD: staged ? stage : "" },
    });
    return out;
  } catch (e) {
    fs.rmSync(out, { recursive: true, force: true });
    throw Error("Site build failed. " + (e.stderr || e.message).slice(0, 1200));
  } finally {
    if (staged) fs.rmSync(stage, { force: true });
  }
}
const js = (
  await build({ entryPoints: [here + "/ui.js"], bundle: true, format: "esm", write: false, logLevel: "silent" })
).outputFiles[0].contents;
let site = await buildSite();
const pageRewrites = new Map(readJSON("vercel.json").rewrites.map(({ source, destination }) => [source, destination]));
const routes = new Set();
for (const group of ["leads", "p", "cautionary-tales", "null-results"]) {
  for (const id of fs.readdirSync(site + "/" + group)) {
    const route = "/" + group + "/" + id;
    if (postPath.test(route) && fs.existsSync(site + route + "/index.html")) routes.add(route);
  }
}
function version(route) {
  const sources = ["src/render.js", "src/lib/lead-notes.js", "scripts/build.mjs", sourcePath(route)];
  if (route.startsWith("/p/")) {
    const id = route.slice(3);
    sources.push(`data/images/${id}.json`, `data/recent/${id}.json`);
  } else {
    const dir = "src/exhibits/" + route.split("/")[1];
    sources.push(
      ...fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".js"))
        .sort()
        .map((f) => dir + "/" + f),
    );
    sources.push("src/exhibits/leads/static/" + route.split("/")[2] + "/index.html");
    const atlasRegion = {
      "/leads/psalmanazar": "southern-france",
      "/leads/buru-tsunami": "buru",
      "/leads/1770-superstorm": "world",
      "/leads/phantom-disasters": "alps-provence",
      "/leads/prephonograph-music": "world",
      "/leads/makassar-smallpox": "indonesia",
    }[route];
    if (atlasRegion) sources.push("src/lib/atlas-figure.js", `assets/shared/maps/${atlasRegion}.json`);
    if (route === "/leads/buru-tsunami") sources.push("assets/shared/maps/indonesia.json", "src/exhibits/leads/static/buru-tsunami/places.js");
    if (route === "/leads/1770-superstorm") sources.push("src/exhibits/leads/static/1770-superstorm/observations.js");
    if (route === "/leads/phantom-disasters") sources.push("assets/shared/maps/pays-aix.json", "assets/shared/maps/southern-france.json", "src/exhibits/leads/static/phantom-disasters/lambesc.js");
    if (route === "/leads/psalmanazar") sources.push("src/exhibits/leads/static/psalmanazar/hypotheses.js");
  }
  const dig = createHash("sha256");
  for (const file of sources) if (fs.existsSync(file)) dig.update(file).update(fs.readFileSync(file));
  return dig.digest("hex");
}
// A server renders one consistent source snapshot. Restart after editing sources elsewhere.
const versions = new Map([...routes].map((route) => [route, version(route)]));
let applying = false;
const fail = (status, message) => Object.assign(Error(message), { status });
function assertCurrent(route, rev, etag) {
  const persisted = optional(draftFile(route));
  if (version(route) !== versions.get(route) || etag !== versions.get(route))
    throw fail(
      409,
      "The post source changed. Your draft is on disk. Restart the editor and reconcile the draft before applying.",
    );
  if ((persisted?.revision || 0) !== rev)
    throw fail(409, "Another tab saved this draft. Reload before making more changes.");
  return persisted;
}
async function payload(req, max) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > max) throw fail(413, "File or draft exceeds the size limit.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".csv": "text/csv",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
};
const mediaPattern = /^\/media\/editor\/([a-f0-9]{64}\.(?:png|jpg|gif|webp))$/;
function uploadedAssets(record) {
  const matches = JSON.stringify(record).match(/\/media\/editor\/[a-f0-9]{64}\.(?:png|jpg|gif|webp)/g) || [];
  return [...new Set(matches)].filter((url) => fs.existsSync(uploads + "/" + path.basename(url)));
}
function revisionList(route) {
  const dir = historyDir(route);
  return fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((n) => n.endsWith(".json"))
        .sort()
        .reverse()
    : [];
}
function publishSources(route, record, next, base) {
  const writes = new Map([[sourcePath(route), JSON.stringify(record, null, 2) + "\n"]]);
  if (route.startsWith("/p/")) {
    for (const name of ["problems.json", "research-potential.json"])
      writes.set("data/" + name, fs.readFileSync(next + "/data/" + name));
  }
  for (const url of uploadedAssets(record)) {
    const bytes = fs.readFileSync(uploads + "/" + path.basename(url));
    atomic(next + url, bytes);
    if (!fs.existsSync("assets" + url)) writes.set("assets" + url, bytes);
  }
  const backups = new Map();
  try {
    for (const [file, content] of writes) {
      backups.set(file, fs.existsSync(file) ? fs.readFileSync(file) : null);
      atomic(file, content);
    }
    jsonFile(historyDir(route) + "/" + new Date().toISOString().replaceAll(":", "-") + ".json", base.doc);
    fs.rmSync(draftFile(route), { force: true });
  } catch (error) {
    for (const [file, prior] of backups) prior === null ? fs.rmSync(file, { force: true }) : atomic(file, prior);
    throw error;
  }
}
let cachedPreview;
async function previewBuild(route, base, draft) {
  if (!draft) return site;
  const key = [site, route, draft.revision, draft.version, hash(JSON.stringify(draft.doc))].join(":");
  if (cachedPreview?.key === key) return cachedPreview.pending;
  const prior = cachedPreview;
  const pending = buildSite([route, compilePost(base, draft.doc)]);
  cachedPreview = { key, pending };
  if (prior) prior.pending.then((dir) => fs.rmSync(dir, { recursive: true, force: true })).catch(() => {});
  try {
    return await pending;
  } catch (error) {
    if (cachedPreview?.key === key) cachedPreview = null;
    throw error;
  }
}
const routesJSON = JSON.stringify([...routes]);
const launcher = `const routes=new Set(${routesJSON}); const a=document.createElement('a'); a.className='hp-launch'; a.textContent='Edit draft'; document.body.append(a);
function refresh(){const path=location.pathname.replace(/\\/$/,'');a.hidden=!routes.has(path);a.href='/__edit?post='+encodeURIComponent(path)}
refresh();new MutationObserver(refresh).observe(document.querySelector('main')||document.body,{childList:true});window.addEventListener('popstate',refresh);`;

const server = http.createServer(async (req, res) => {
  const reply = (status, type, data) =>
    res
      .writeHead(status, {
        "Content-Type": type,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
      })
      .end(data);
  const json = (data) => reply(200, "application/json", JSON.stringify(data));
  try {
    const origin = `http://127.0.0.1:${server.address().port}`;
    if (req.headers.host !== new URL(origin).host) throw fail(403, "Use the local editor address.");
    const u = new URL(req.url, origin),
      p = decodeURIComponent(u.pathname);
    const route = u.searchParams.get("post");
    if (p === "/_vercel/insights/script.js" && req.method === "GET") return reply(200, types[".js"], "");
    if (p.startsWith("/__edit") && route !== null && !routes.has(route)) throw fail(404, "Unknown post.");
    if (req.method !== "GET") {
      if (req.method !== "POST" || req.headers.origin !== origin || req.headers["x-local-editor"] !== "1")
        throw fail(403, "Use the editor on this Mac.");
      if (!routes.has(route)) throw fail(404, "Unknown post.");
      if (applying) throw fail(409, "Another change is being applied. Try again.");
      if (p === "/__edit/upload") {
        const bytes = await payload(req, 16 * 1024 * 1024);
        const ext = bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))
          ? "png"
          : bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
            ? "jpg"
            : /^GIF8[79]a/.test(bytes.toString("ascii", 0, 6))
              ? "gif"
              : bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP"
                ? "webp"
                : null;
        if (!ext) throw fail(400, "Choose a PNG, JPEG, GIF or WebP image.");
        const name = hash(bytes) + "." + ext;
        atomic(uploads + "/" + name, bytes);
        return json({ url: "/media/editor/" + name });
      }
      if (!["/__edit/save", "/__edit/apply", "/__edit/restore", "/__edit/discard"].includes(p))
        throw fail(404, "Unknown action.");
      const data = JSON.parse(await payload(req, 6 * 1024 * 1024));
      if (applying) throw fail(409, "Another change is being applied. Try again.");
      if (p === "/__edit/discard") {
        const saved = optional(draftFile(route));
        if ((saved?.revision || 0) !== data.revision) throw fail(409, "The draft changed. Reload it first.");
        fs.rmSync(draftFile(route), { force: true });
        return json({ ok: true });
      }
      const current = assertCurrent(route, data.revision, data.version);
      if (p === "/__edit/save" || p === "/__edit/restore") {
        let doc = data.doc;
        if (p.endsWith("restore")) {
          if (!revisionList(route).includes(data.previous)) throw fail(404, "Unknown revision.");
          doc = readJSON(historyDir(route) + "/" + data.previous);
        }
        if (!doc || typeof doc.body !== "string" || !doc.metadata || !doc.fields)
          throw fail(400, "Invalid draft.");
        const revision = randomUUID();
        jsonFile(draftFile(route), { version: data.version, revision, doc });
        return json({ revision });
      }
      if (!current) throw fail(400, "Save the draft first.");
      applying = true;
      let next;
      try {
        const base = loadPost(site, route);
        const record = compilePost(base, current.doc);
        next = await buildSite([route, record]);
        assertCurrent(route, data.revision, data.version);
        publishSources(route, record, next, base);
        const old = site;
        site = next;
        versions.set(route, version(route));
        fs.rmSync(old, { recursive: true, force: true });
        return json({ ok: true });
      } finally {
        applying = false;
        if (next && next !== site) fs.rmSync(next, { recursive: true, force: true });
      }
    }
    if (p === "/__edit/ui.js") return reply(200, types[".js"], js);
    if (p === "/__edit/style.css") return reply(200, types[".css"], fs.readFileSync(here + "/style.css"));
    if (p === "/__edit/launcher.js") return reply(200, types[".js"], launcher);
    if (p === "/__edit" && !route) {
      res.writeHead(302, { Location: "/leads" }).end();
      return;
    }
    if (p === "/__edit" || p === "/__edit/data" || p.startsWith("/__edit/preview")) {
      if (!routes.has(route)) throw fail(404, "Unknown post.");
      const base = loadPost(site, route);
      const draft = optional(draftFile(route));
      if (p === "/__edit/data")
        return json({
          doc: draft?.doc || base.doc,
          revision: draft?.revision || 0,
          version: draft?.version || versions.get(route),
          history: revisionList(route),
          conflict: !!draft && draft.version !== version(route),
        });
      if (p === "/__edit") {
        const $ = load(base.page);
        $("script,iframe,object,embed,base").remove();
        $("main").empty();
        $("body > header,body > aside,body > footer").remove();
        $("body").prepend(fs.readFileSync(here + "/shell.html", "utf8"));
        $("head").append(
          '<link rel="stylesheet" href="/__edit/style.css"><script type="module" src="/__edit/ui.js"></script>',
        );
        res.setHeader(
          "Content-Security-Policy",
          "script-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'; connect-src 'self'; form-action 'none'",
        );
        return reply(200, types[".html"], $.html());
      }
      if (p === "/__edit/preview-data") {
        const out = await previewBuild(route, base, draft);
        return reply(200, types[".json"], fs.readFileSync(out + "/data/problems.json"));
      }
      if (p === "/__edit/preview-app.js") {
        const app = fs
          .readFileSync(site + "/app.js", "utf8")
          .replace(
            "fetch(`/data/problems.json${DATA_V}`)",
            "fetch(" + JSON.stringify("/__edit/preview-data?post=" + encodeURIComponent(route)) + ")",
          );
        return reply(200, types[".js"], app);
      }
      throw fail(404, "Unknown preview.");
    }
    if (u.searchParams.has("hp-preview")) {
      const post = u.searchParams.get("hp-preview");
      if (!routes.has(post) || ![post, "/", "/leads"].includes(p)) throw fail(404, "Unknown preview.");
      const out = await previewBuild(post, loadPost(site, post), optional(draftFile(post)));
      const html = fs
        .readFileSync(path.join(out, p, "index.html"), "utf8")
        .replace(
          /src="\/app\.js[^"]*"/,
          () => 'src="/__edit/preview-app.js?post=' + encodeURIComponent(post) + '"',
        );
      return reply(200, types[".html"], html);
    }
    const upload = mediaPattern.exec(p);
    if (upload && fs.existsSync(uploads + "/" + upload[1]))
      return reply(200, types[path.extname(upload[1])], fs.readFileSync(uploads + "/" + upload[1]));
    if (p.startsWith("/api/")) {
      if (p === "/api/problems") {
        req.query = Object.fromEntries(u.searchParams);
        res.status = (n) => {
          res.statusCode = n;
          return res;
        };
        res.json = (data) => reply(res.statusCode, types[".json"], JSON.stringify(data));
        return await readProblems(
          req,
          res,
          readJSON(site + "/data/problems.json"),
          readJSON(site + "/data/research-potential.json"),
          { hgetall: async () => ({}) },
        );
      }
      if (p === "/api/comments") return json([]);
      if (p === "/api/state") return json({ tally: {}, counts: {}, suggestions: [], human: {} });
      if (p === "/api/mine") return json({});
      throw fail(404, "Unavailable in local editing mode.");
    }
    let file = path.resolve(site, "." + (pageRewrites.get(p) ?? p));
    if (file !== path.resolve(site) && !file.startsWith(path.resolve(site) + path.sep))
      throw fail(404, "Page not found.");
    if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory()) file += "/index.html";
    if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) throw fail(404, "Page not found.");
    if (file.endsWith(".html")) {
      let html = fs.readFileSync(file, "utf8");
      html = html
        .replace("</head>", '<link rel="stylesheet" href="/__edit/style.css"></head>')
        .replace("</body>", '<script type="module" src="/__edit/launcher.js"></script></body>');
      return reply(200, types[".html"], html);
    }
    return reply(200, types[path.extname(file)] || "application/octet-stream", fs.readFileSync(file));
  } catch (e) {
    if (!res.headersSent) reply(e.status || 400, "application/json", JSON.stringify({ error: e.message }));
  }
});
server.on("error", (e) => {
  if (e.code === "EADDRINUSE" && !process.env.PORT) {
    server.listen(0, "127.0.0.1");
    return;
  }
  console.error(e.message);
  process.exit(1);
});
server.on("listening", () => {
  jsonFile(lockFile, { pid: process.pid, port: server.address().port });
  showAddress(server.address().port);
});
server.listen(Number(process.env.PORT ?? 4321), "127.0.0.1");
for (const sig of ["SIGINT", "SIGTERM"])
  process.once(sig, () =>
    server.close(() => {
      cleanBuilds();
      process.exit(0);
    }),
  );
