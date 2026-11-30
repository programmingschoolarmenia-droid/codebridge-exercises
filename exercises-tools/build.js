// Generates site data and targets from src/. Usage: node build.js
const fs = require("fs"), path = require("path");
const { upTo, propLesson } = require("./rules.js");
const SITE = path.join(__dirname, "../exercises-site"), SRC = path.join(__dirname, "src");
const LV = { easy: "e", medium: "m", extra: "x" };

function parseJs(text) {
  const out = { easy: [], medium: [], extra: [] }; let level = "easy", cur = null, block = null, after = null;
  const parseVal = (v) => { try { return JSON.parse(v); } catch { return v; } };
  const io = (s) => { const i = s.lastIndexOf("=>"); const L = s.slice(0, i).trim(), R = s.slice(i + 2).trim(); return { in: L ? L.split(" | ").map((x) => x.trim()) : [], out: R ? R.split(" | ").map((x) => x.trim()) : [] }; };
  for (const raw of text.split("\n")) {
    const line = raw.replace(/\s+$/, "");
    if (block) { if (line === "end") { cur[block] = (cur[block] || "").replace(/\n$/, ""); block = null; } else cur[block] = (cur[block] || "") + raw + "\n"; continue; }
    if (!line.trim()) continue;
    let m;
    if ((m = line.match(/^# (easy|medium|extra)$/))) { level = m[1]; continue; }
    if (line.startsWith("@ ")) {
      let t = line.slice(2); cur = { t: "", x: "", ex: [], hidden: [] };
      t = t.replace(/\[kind:([^\]]+)\]/, (_, k) => { cur.kind = k; return ""; }).replace(/\[min:(\d+)\]/, (_, k) => { cur.minutes = +k; return ""; });
      cur.t = t.trim(); cur.id = LV[level] + (out[level].length + 1); out[level].push(cur); after = "x"; continue;
    }
    if (!cur) throw new Error("text before first exercise: " + line);
    if (after === "x") { cur.x = line; after = null; continue; }
    if ((m = line.match(/^(code|sol|html|test|css):$/))) { block = m[1]; continue; }
    if (line.startsWith(">set ")) { const i = line.lastIndexOf("=>"); const e = { set: {}, out: io(line.slice(4)).out }; for (const kv of line.slice(5, i).trim().split(" | ")) { const j = kv.indexOf("="); e.set[kv.slice(0, j).trim()] = parseVal(kv.slice(j + 1).trim()); } cur.ex.push(e); continue; }
    if (line.startsWith(">> ")) { cur.hidden.push(io(line.slice(3))); continue; }
    if (line.startsWith("> ") || line === ">") { cur.ex.push(io(line.slice(1))); continue; }
    if (line.startsWith("~ ")) { cur.ex[cur.ex.length - 1].show = line.slice(2); continue; }
    if (line.startsWith("! ")) { cur.prop = line.slice(2); continue; }
    if (line.startsWith("inputs: ")) { cur.inputs = line.slice(8).split(" | ").map((s) => s.trim()); continue; }
    if (line.startsWith("api: ")) { const i = line.indexOf(" => "); (cur.api = cur.api || {})[line.slice(5, i).trim()] = JSON.parse(line.slice(i + 4)); continue; }
    throw new Error(`cannot parse line in "${cur.t}": ${line}`);
  }
  return out;
}

const publicJs = (e) => {
  const r = { id: e.id, t: e.t, x: e.x };
  if (e.kind) r.kind = e.kind; if (e.minutes) r.minutes = e.minutes; if (e.code) r.code = e.code;
  if (e.ex && e.ex.length) r.ex = e.ex.map((x) => { const o = {}; if (x.set) o.set = x.set; else if (x.in.length) o.in = x.in; o.out = x.show ? [x.show] : x.out; return o; });
  return r;
};

function buildDesign(course, n, src, base) {
  const out = {};
  for (const [lv, pre] of Object.entries(LV)) out[lv] = (base ? base[lv] || [] : []).concat((src[lv] || []).map((e, i) => {
    const id = pre + ((base ? (base[lv] || []).length : 0) + i + 1), r = { id, t: e.t, x: e.x };
    if (e.kind) r.kind = e.kind; if (e.minutes) r.minutes = e.minutes; if (e.code) r.code = e.code; if (e.scrollH) r.scrollH = e.scrollH;
    if (e.css && e.css.includes("@media")) r.responsive = true;
    if (e.html) {
      const rel = `targets/${course}/${n}/${id}.html`, file = path.join(SITE, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const html = e.html.trim().replace(/@\//g, "../../../assets/");
      const css = (e.css || "").trim();
      fs.writeFileSync(file, `<!doctype html>\n<html lang="hy">\n<head>\n<meta charset="utf-8">\n<title>${e.t}</title>\n${css ? `<style>\n${css}\n</style>\n` : ""}</head>\n<body>\n${html}\n</body>\n</html>\n`);
      r.target = rel;
      const assets = [...e.html.matchAll(/@\/([\w.-]+)/g)].map((m) => m[1]);
      if (assets.length) r.assets = [...new Set(assets)];
      if (e.tags) r.tags = e.tags;
      else if (course === "html") r.tags = [...new Set([...html.matchAll(/<([a-z0-9]+)/g)].map((m) => m[1]))];
      else {
        const noKf = css.replace(/from\s*\{|to\s*\{/g, "{");
        const ps = [...new Set([...noKf.matchAll(/(?:^|[;{\s])([a-z-]+)\s*:\s*[^;{}]+;/gm)].map((m) => m[1]))].filter((p) => propLesson(p));
        ps.sort((a, b) => propLesson(b) - propLesson(a));
        r.tags = [...ps.slice(0, 7), ...(css.includes(":hover") ? [":hover"] : []), ...(css.includes("@keyframes") ? ["@keyframes"] : []), ...(css.includes("@media") ? ["@media"] : [])];
      }
    }
    return r;
  }));
  return out;
}


/* ---------- Extra exercises: src/more/<key>.* are appended after src/<key>.* (or after a frozen legacy data file) ---------- */
const MORE = path.join(SRC, "more"), LEGACY = path.join(SRC, "legacy");
const moreText = (key) => { const f = path.join(MORE, key + ".txt"); return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : ""; };
const moreDesign = (key) => { const f = path.join(MORE, key + ".js"); if (!fs.existsSync(f)) return {}; delete require.cache[require.resolve(f)]; return require(f); };
function legacyData(key) {
  const f = path.join(LEGACY, key + ".js"); if (!fs.existsSync(f)) return null;
  let d = null; new Function("CB", fs.readFileSync(f, "utf8"))({ add: (c, n, x) => { d = x; } }); return d;
}
// Full JS source text for a lesson (main + more). For legacy lessons, ids of the extra items continue after the legacy ones.
function jsText(key) { const f = path.join(SRC, key + ".txt"); return (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "") + "\n" + moreText(key); }

/* ---------- React ---------- */
// App.jsx as a student writes it -> one browser script. Imports map to the shared vendor bundle.
function compileReact(src) {
  const code = require("esbuild").transformSync(src, { loader: "jsx", format: "cjs", jsx: "transform", jsxFactory: "React.createElement", jsxFragment: "React.Fragment", target: "es2020" }).code;
  return `(function(){var module={exports:{}},exports=module.exports;
function require(n){if(n==="react")return React;if(n==="react-dom/client")return ReactDOMClient;if(n==="react-dom")return ReactDOM;if(n==="react-router-dom"||n==="react-router"){var r={};for(var k in ReactRouterDOM)r[k]=ReactRouterDOM[k];r.BrowserRouter=ReactRouterDOM.MemoryRouter;return r}return {}}
${code.replace(/<\/script/gi, "<\\/script")}
var App=module.exports.default||module.exports.App;
ReactDOMClient.createRoot(document.getElementById("root")).render(React.createElement(App));})();`;
}
const REACT_BASE = "body{margin:16px;font-family:-apple-system,\"Segoe UI\",Arial,\"Noto Sans Armenian\",sans-serif;font-size:18px}button,input,select,textarea{font-size:inherit}";
function buildReact(n, p) {
  const out = {};
  fs.rmSync(path.join(SITE, `targets/react/${n}`), { recursive: true, force: true });
  const pure = Object.values(p).flat().every((e) => !/\breturn\s*\(?\s*</.test(e.sol || e.code || "") && !/from "react/.test(e.sol || e.code || ""));
  for (const lv of Object.keys(p)) out[lv] = p[lv].map((e) => {
    const r = publicJs(e);
    if (e.kind === "Գուշակիր արդյունքը" || !e.sol || pure || !/from "react|<\w/.test(e.sol)) return r;
    const rel = `targets/react/${n}/${e.id}.html`, file = path.join(SITE, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const sol = e.sol.replace(/@\//g, "../../../assets/");
    const inputs = e.inputs || (e.ex[0] && e.ex[0].in) || [];
    fs.writeFileSync(file, `<!doctype html>\n<html lang="hy">\n<head>\n<meta charset="utf-8">\n<title>${e.t}</title>\n<style>${REACT_BASE}</style>\n${e.css ? `<style>\n${e.css}\n</style>\n` : ""}</head>\n<body>\n<div id="root"></div>\n<script src="../../../assets/react/vendor.js"></script>\n<script>window.__inputs=${JSON.stringify(inputs)};</script>\n<script src="../../../assets/react/preview.js"></script>\n<script>\n${compileReact(sol)}\n</script>\n</body>\n</html>\n`);
    r.target = rel;
    const assets = [...e.sol.matchAll(/@\/([\w.-]+)/g)].map((m) => m[1]);
    if (assets.length) r.assets = [...new Set(assets)];
    return r;
  });
  if (pure) out.board = "js";
  return out;
}

if (require.main === module) {
fs.mkdirSync(path.join(SITE, "data"), { recursive: true });
const seen = [];
const keys = new Set();
for (const dir of [SRC, MORE, LEGACY]) for (const f of fs.readdirSync(dir)) { const m = f.match(/^(html|css|js|react)-(\d+)\.(txt|js)$/); if (m) keys.add(`${m[1]}-${m[2]}`); }
for (const key of [...keys].sort()) {
  const [course, n] = key.split("-"); let data;
  const main = ["txt", "js"].map((x) => path.join(SRC, `${key}.${x}`)).find((f) => fs.existsSync(f));
  const legacy = main ? null : legacyData(key);
  if (!main && !legacy) continue;
  if (course === "react") data = buildReact(n, parseJs(jsText(key)));
  else if (course === "js") {
    if (main) { const p = parseJs(jsText(key)); data = {}; for (const k in p) data[k] = p[k].map(publicJs); }
    else { const p = parseJs(moreText(key)); data = {}; for (const k of ["easy", "medium", "extra"]) { const b = legacy[k] || []; data[k] = b.concat(p[k].map((e, i) => ({ ...publicJs(e), id: LV[k] + (b.length + i + 1) }))); } }
  } else if (main) {
    delete require.cache[require.resolve(main)];
    const src = require(main), more = moreDesign(key), merged = {};
    for (const k of ["easy", "medium", "extra"]) merged[k] = (src[k] || []).concat(more[k] || []);
    data = buildDesign(course, n, merged);
  } else data = buildDesign(course, n, moreDesign(key), legacy);
  fs.writeFileSync(path.join(SITE, `data/${course}-${n}.js`), `CB.add(${JSON.stringify(course)}, ${n}, ${JSON.stringify(data, null, 1)});\n`);
  seen.push(key);
}
// Manifest: everything with a data file is ready.
const ready = fs.readdirSync(path.join(SITE, "data")).map((f) => f.match(/^(html|css|js|react)-(\d+)\.js$/)).filter(Boolean).map((m) => `${m[1]}-${m[2]}`);
let heights = {}; try { heights = JSON.parse(fs.readFileSync(path.join(__dirname, "heights.json"), "utf8")); } catch {}
fs.writeFileSync(path.join(SITE, "data/manifest.js"), `CB.ready = ${JSON.stringify(ready)};\nCB.heights = ${JSON.stringify(heights)};\n`);
console.log("built", seen.length, "source files;", ready.length, "lessons ready");
}
module.exports = { parseJs, compileReact, jsText, moreText };
