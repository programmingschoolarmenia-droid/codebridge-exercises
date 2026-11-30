// Verifies all content: node check.js [lesson-key]
const fs = require("fs"), path = require("path"), vm = require("vm");
const { htmlTags, htmlAttrs, cssProps, upTo, jsViolations } = require("./rules.js");
const SITE = path.join(__dirname, "../exercises-site"), SRC = path.join(__dirname, "src");
const only = process.argv[2];
global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(SITE, "data/curriculum.js"), "utf8"));
const CB = global.CB; let fails = 0, passes = 0; const allTasks = new Map();
const fail = (w, msg) => { fails++; console.log(`FAIL ${w}: ${msg}`); };
const struct = ["html", "head", "meta", "title", "body", "style"];

function cssRules(css, where, lesson, cb, inner) {
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i); if (open < 0) break;
    const head = css.slice(i, open).trim();
    let depth = 1, j = open + 1;
    while (depth && j < css.length) { if (css[j] === "{") depth++; else if (css[j] === "}") depth--; j++; }
    const body = css.slice(open + 1, j - 1);
    if (head.startsWith("@keyframes")) { if (lesson < 15) fail(where, "@keyframes before lesson 15"); cssRules(body, where, lesson, cb, "kf"); }
    else if (head.startsWith("@media")) { if (lesson < 19) fail(where, "@media before lesson 19"); cssRules(body, where, lesson, cb, "media"); }
    else cb(head, body, inner);
    i = j;
  }
}
function checkTarget(course, lesson, e) {
  const where = `${course}-${lesson}/${e.id}`, file = path.join(SITE, e.target);
  if (!fs.existsSync(file)) return fail(where, "missing target");
  const src = fs.readFileSync(file, "utf8"), noStyle = src.replace(/<style>[\s\S]*?<\/style>/, "");
  const tagsOk = course === "html" ? upTo(htmlTags, lesson) : [...upTo(htmlTags, 6), "div"];
  const attrsOk = course === "html" ? upTo(htmlAttrs, lesson) : [...upTo(htmlAttrs, 6), "class", "id"];
  if (course === "html" && /<style|style=/.test(src)) fail(where, "CSS in an HTML lesson");
  if (/style="/.test(noStyle)) fail(where, "inline style attribute");
  const stack = []; const voids = new Set(["br", "img", "input", "meta"]); let maxDiv = 0;
  for (const m of noStyle.matchAll(/<(\/?)([a-zA-Z0-9]+)([^>]*)>/g)) {
    const tag = m[2].toLowerCase();
    if (m[1]) { const top = stack.pop(); if (top !== tag) fail(where, `broken nesting: </${tag}> closes <${top}>`); continue; }
    if (!voids.has(tag)) stack.push(tag);
    maxDiv = Math.max(maxDiv, stack.filter((t) => t === "div").length);
    if (![...struct, ...tagsOk].includes(tag)) fail(where, `tag <${tag}> not taught`);
    if (struct.includes(tag)) continue;
    for (const a of m[3].replace(/="[^"]*"/g, " ").matchAll(/[a-zA-Z-]+/g)) if (!attrsOk.includes(a[0])) fail(where, `attribute ${a[0]} not taught`);
    for (const s of m[3].matchAll(/(?:src|href)="([^"#]+)"/g)) if (!/^https?:/.test(s[1]) && !fs.existsSync(path.resolve(path.dirname(file), s[1]))) fail(where, "missing file " + s[1]);
  }
  if (stack.length) fail(where, "unclosed tags: " + stack.join(","));
  if (course === "css" && lesson === 1 && maxDiv > 1) fail(where, "div in div before CSS 2");
  if (course === "css") {
    const style = (src.match(/<style>([\s\S]*?)<\/style>/) || [, ""])[1];
    const props = upTo(cssProps, lesson);
    const used = new Set();
    cssRules(style, where, lesson, (sel, body, inner) => {
      if (inner !== "kf") {
        const ok = /^[.#][a-z0-9-]+(:hover)?$/.test(sel) || (sel === "html" && lesson >= 17);
        if (!ok) fail(where, `selector "${sel}" not taught`);
        if (sel.includes(":hover") && lesson < 5) fail(where, "hover before lesson 5");
        const n = sel.replace(/^[.#]/, "").replace(":hover", ""); used.add(n);
        if (sel !== "html" && !noStyle.includes(n)) fail(where, `selector ${sel} matches nothing`);
      }
      for (const d of body.split(";").map((s) => s.trim()).filter(Boolean)) {
        const k = d.indexOf(":"), p = d.slice(0, k).trim(), v = d.slice(k + 1).trim();
        if (!props.includes(p)) fail(where, `property ${p} not taught by lesson ${lesson}`);
        if (/gradient|grid|inline-flex|calc\(|var\(|!important|\burl\(|\bauto\b|%/.test(v) && !(p === "animation") && !(p === "overflow")) fail(where, `value "${p}: ${v}" not taught`);
        if (p === "display" && v === "flex" && lesson < 7) fail(where, "flex before lesson 7");
        if (p === "display" && !["block", "inline-block", "none", "flex"].includes(v)) fail(where, "display value " + v);
        if (p === "position" && v !== "absolute" && lesson < 11) fail(where, "position " + v + " before lesson 11");
        if (p === "transform" && /skew|matrix|3d/.test(v)) fail(where, "transform " + v);
      }
    });
    for (const c of noStyle.matchAll(/class="([^"]+)"/g)) if (!style.includes("." + c[1])) fail(where, `class ${c[1]} has no style`);
  }
  for (const a of e.assets || []) if (!fs.existsSync(path.join(SITE, "assets", a))) fail(where, "missing asset " + a);
  passes++;
}

const fmt = (v, top = true) => {
  if (Array.isArray(v)) return "[" + v.map((x) => fmt(x, false)).join(", ") + "]";
  if (v && typeof v === "object") return "{" + Object.entries(v).map(([k, x]) => `${k}: ${fmt(x, false)}`).join(", ") + "}";
  if (typeof v === "string") return top ? v : JSON.stringify(v);
  return String(v);
};
function run(code, ex, rand) {
  let c = code;
  for (const [k, v] of Object.entries(ex.set || {})) {
    const re = new RegExp(`\\b(let|const) ${k} = [^;]+;`);
    if (!re.test(c)) throw new Error(`solution has no "let ${k} = ...;"`);
    c = c.replace(re, `$1 ${k} = ${JSON.stringify(v)};`);
  }
  const inputs = (ex.in || []).map((v) => (v === "(դատարկ)" ? "" : v)), out = [];
  const say = (...a) => out.push(a.map((x) => fmt(x)).join(" "));
  const ctx = { prompt: () => { if (!inputs.length) throw new Error("asks more prompts than the example gives"); return inputs.shift(); }, alert: (v) => out.push(String(v)), console: { log: say }, document: { write: (v) => { for (const part of String(v).split("<br>")) if (part.trim()) out.push(part.trim()); } } };
  vm.runInNewContext(c, ctx, { timeout: 2000 });
  if (inputs.length && !ex.loose) throw new Error("example gives more inputs than asked");
  return out;
}

const srcText = (key) => { const a = path.join(SRC, key + ".txt"), b = path.join(SRC, "more", key + ".txt"); return (fs.existsSync(a) ? fs.readFileSync(a, "utf8") : "") + "\n" + (fs.existsSync(b) ? fs.readFileSync(b, "utf8") : ""); };
function checkJsSrc(n, onlyMore) {
  const { parseJs } = requireBuild();
  const p = parseJs(onlyMore ? (fs.existsSync(path.join(SRC, "more", `js-${n}.txt`)) ? fs.readFileSync(path.join(SRC, "more", `js-${n}.txt`), "utf8") : "") : srcText(`js-${n}`));
  const titles = new Set();
  for (const lv of ["easy", "medium", "extra"]) for (const e of p[lv]) {
    const where = `js-${n}/${e.id} ${e.t}`;
    const domLesson = n >= 17 && (e.html || e.test || (e.kind === "Գուշակիր արդյունքը" && /document\.|querySelector/.test(e.code || "")));
    if (titles.has(e.t)) fail(where, "duplicate title"); titles.add(e.t);
    if (!e.x) fail(where, "no task");
    const k = e.x.replace(/\W/g, ""); 
    if (!e.kind) { if (allTasks.has(e.x)) fail(where, "same task text as " + allTasks.get(e.x)); allTasks.set(e.x, where); }
    for (const cs of e.x.matchAll(/`([^`]+)`/g)) for (const v of jsViolations(cs[1], n)) if (!/^[\s\S]*$/.test("")) fail(where, "task mentions: " + v);
    const free = e.kind === "Ազատ թեմա";
    if (e.kind === "Գուշակիր արդյունքը" && !e.code) fail(where, "guess needs code");
    if (e.code) for (const v of jsViolations(e.code, n)) if (e.kind !== "Գտիր սխալը" && e.kind !== "Լրացրու բացերը") fail(where, "shown code: " + v);
    if (e.kind === "Գուշակիր արդյունքը") {
      if (!domLesson) { try { const o = run(e.code, { in: e.inputs || [] }); if (!o.length) fail(where, "guess code prints nothing"); else passes++; } catch (err) { fail(where, "guess code: " + err.message); } }
      continue;
    }
    if (e.kind === "Գտիր սխալը" && !e.code) fail(where, "bug needs code");
    if (!e.sol) { if (!free) fail(where, "no solution"); continue; }
    for (const v of jsViolations(e.sol, n)) fail(where, "solution: " + v);
    if (e.html) for (const v of jsViolations((e.html.match(/<script[\s\S]*?<\/script>/g) || []).join("\n"), n)) fail(where, "html: " + v);
    if (!domLesson) {
      if (!e.ex.length && !e.prop && !e.hidden.length && !free && e.kind !== "Գտիր սխալը") fail(where, "no examples");
      for (const ex of [...e.ex, ...e.hidden]) {
        try { const got = run(e.sol, ex); if (JSON.stringify(got.map((x) => x.trim())) !== JSON.stringify(ex.out)) fail(where, `${JSON.stringify(ex.in || ex.set)} → got ${JSON.stringify(got)}, expected ${JSON.stringify(ex.out)}`); else passes++; }
        catch (err) { fail(where, err.message); }
      }
      if (e.prop) { const f = new Function("out", "return " + e.prop); for (let t = 0; t < 40; t++) { try { const o = run(e.sol, { in: e.inputs || [], loose: true }); if (!f(o)) { fail(where, `property failed on ${JSON.stringify(o)}`); break; } } catch (err) { fail(where, err.message); break; } } passes++; }
    }
    for (const [word, re] of [["`alert`", /alert\(/], ["`document.write`", /document\.write\(/], ["`console.log`", /console\.log\(/]]) if (e.x.includes(word) && !re.test(e.sol)) fail(where, `task says ${word}, solution does not`);
  }
  const counts = `easy ${p.easy.length}, medium ${p.medium.length}, extra ${p.extra.length}`;
  return counts;
}
let _b; const requireBuild = () => { if (!_b) { const src = fs.readFileSync(path.join(__dirname, "build.js"), "utf8"); const fn = src.slice(src.indexOf("function parseJs"), src.indexOf("const publicJs")); _b = new Function("const LV={easy:'e',medium:'m',extra:'x'};" + fn + ";return {parseJs};")(); } return _b; };

function checkLegacyJs(n, d) {
  const sols = require(`./solutions/js-${n}.js`);
  for (const lv of ["easy", "medium", "extra"]) for (const e of d[lv]) {
    const where = `js-${n}/${e.id}`;
    if (e.kind === "Գուշակիր արդյունքը") { try { run(e.code, {}); passes++; } catch (err) { fail(where, err.message); } continue; }
    const sol = sols[e.id]; if (!sol) continue; // extra items are checked from src/more by checkJsSrc
    for (const v of jsViolations(sol, n)) fail(where, "solution: " + v);
    for (const ex of e.ex || []) { try { const got = run(sol, ex); if (JSON.stringify(got) !== JSON.stringify(ex.out)) fail(where, `got ${JSON.stringify(got)}`); else passes++; } catch (err) { fail(where, err.message); } }
  }
}

function checkReactSrc(n) {
  const { parseJs } = requireBuild();
  const { reactViolations } = require("./rules.js");
  const p = parseJs(srcText(`react-${n}`));
  for (const lv of ["easy", "medium", "extra"]) for (const e of p[lv]) {
    const where = `react-${n}/${e.id} ${e.t}`;
    if (!e.x) fail(where, "no task");
    if (!e.kind) { if (allTasks.has(e.x)) fail(where, "same task text as " + allTasks.get(e.x)); allTasks.set(e.x, where); }
    const src = e.kind === "Գուշակիր արդյունքը" ? e.code : e.sol;
    if (!src || /from "react|<\w/.test(src)) continue; // React code runs in react-run.mjs
    for (const v of reactViolations(src, n)) fail(where, v);
    if (e.kind === "Գուշակիր արդյունքը") { try { const o = run(e.code, { in: e.inputs || [] }); if (!o.length) fail(where, "guess code prints nothing"); else passes++; } catch (err) { fail(where, "guess code: " + err.message); } continue; }
    if (!e.ex.length && !e.hidden.length && !e.prop && e.kind !== "Գտիր սխալը" && e.kind !== "Ազատ թեմա") fail(where, "no examples");
    for (const ex of [...e.ex, ...e.hidden]) {
      try { const got = run(e.sol, ex); if (JSON.stringify(got.map((x) => x.trim())) !== JSON.stringify(ex.out)) fail(where, `${JSON.stringify(ex.in || ex.set)} → got ${JSON.stringify(got)}, expected ${JSON.stringify(ex.out)}`); else passes++; }
      catch (err) { fail(where, err.message); }
    }
    if (e.prop) { const f = new Function("out", "return " + e.prop); for (let t = 0; t < 40; t++) { try { const o = run(e.sol, { in: [...(e.inputs || [])], loose: true }); if (!f(o)) { fail(where, `property failed on ${JSON.stringify(o)}`); break; } } catch (err) { fail(where, err.message); break; } } passes++; }
  }
}

const report = [];
for (const [ck, c] of Object.entries(CB.courses)) for (const g of c.groups) for (const l of g.lessons) {
  const key = `${ck}-${l.id}`, file = path.join(SITE, `data/${key}.js`);
  if (!fs.existsSync(file) || (only && only !== key)) continue;
  vm.runInThisContext(fs.readFileSync(file, "utf8"));
  const d = CB.store[key];
  const all = [...d.easy, ...d.medium, ...d.extra];
  if (ck === "react") checkReactSrc(l.id);
  else if (ck === "js") {
    if (fs.existsSync(path.join(SRC, `js-${l.id}.txt`))) checkJsSrc(l.id); else { checkLegacyJs(l.id, d); checkJsSrc(l.id, true); }
  } else for (const e of all) { if (e.target) checkTarget(ck, l.id, e); else if (!e.code && e.kind !== "Ազատ թեմա") fail(`${key}/${e.id}`, "nothing to show"); }
  report.push(`${key}: ${d.easy.length}/${d.medium.length}/${d.extra.length}`);
}
console.log(report.join("  "));
console.log(`\n${report.length} lessons, ${passes} checks passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
