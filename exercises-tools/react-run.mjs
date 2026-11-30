// Runs every React exercise's solution in real Chrome and checks its test. Usage: node react-run.mjs [lesson-number]
// Test helpers (all actions are async — use await):
//   $ $$ text(sel) val(sel)  click(sel) type(sel, v) key(k, type?, target?) hover(sel) leave(sel) fire(sel, name) submit(sel)
//   tick(ms) flush()  eq(a, b) ok(v, msg)  alerts logs  title()  reload phases with ---
import fs from "node:fs"; import path from "node:path"; import http from "node:http"; import { createRequire } from "node:module"; import { openChrome } from "./cdp.mjs";
const here = import.meta.dirname, SRC = path.join(here, "src"), SITE = path.resolve(here, "../exercises-site");
const require = createRequire(import.meta.url);
const { parseJs, compileReact } = require("./build.js");
const { reactViolations } = require("./rules.js");
const only = process.argv[2];

const STUBS = String.raw`
window.alerts=[];window.logs=[];window.__errors=[];window.__fails=[];
const __rt={setTimeout:setTimeout.bind(window)};
window.addEventListener('error',(e)=>__errors.push(String(e.message)));
console.error=(...a)=>__errors.push(a.map(String).join(' ').slice(0,300));
window.alert=(v)=>alerts.push(String(v));
console.log=(...a)=>logs.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' '));
window.prompt=()=>{if(!__inputs.length)throw new Error('more prompts than inputs');return __inputs.shift()};
let __t=[],__now=0,__id=1;
window.setTimeout=(f,ms=0,...a)=>{const id=__id++;__t.push({id,at:__now+ms,f,a});return id};
window.setInterval=(f,ms=0,...a)=>{const id=__id++;__t.push({id,at:__now+Math.max(ms,1),f,a,every:Math.max(ms,1)});return id};
window.clearTimeout=window.clearInterval=(id)=>{__t=__t.filter(t=>t.id!==id)};
window.timersLeft=()=>__t.length;
window.flush=()=>new Promise(r=>__rt.setTimeout(r,20));
window.tick=async(ms)=>{const end=__now+ms;for(;;){const n=__t.filter(t=>t.at<=end).sort((a,b)=>a.at-b.at)[0];if(!n)break;__now=n.at;if(n.every)n.at+=n.every;else __t=__t.filter(t=>t!==n);n.f(...n.a);await flush()}__now=end;await flush()};
window.fetch=(u)=>{const k=String(u);if(!(k in __api))return Promise.reject(new Error('unknown url '+k));const data=__api[k];if(data&&data.__status)return Promise.resolve({ok:false,status:data.__status,json:()=>Promise.resolve({})});return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve(data)})};
window.$=(s)=>document.querySelector(s);window.$$=(s)=>[...document.querySelectorAll(s)];
const __el=(s)=>{const e=typeof s==='string'?$(s):s;if(!e)throw new Error('no element '+s);return e};
window.text=(s)=>{const e=typeof s==='string'?$(s):s;return e?e.textContent.trim():null};
window.val=(s)=>__el(s).value;
window.title=()=>document.title;
window.click=async(s)=>{__el(s).click();await flush()};
window.type=async(s,v)=>{const e=__el(s);const proto=e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:e.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(e,String(v));e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));await flush()};
window.fire=async(s,n,o={})=>{__el(s).dispatchEvent(new MouseEvent(n,{bubbles:true,cancelable:true,...o}));await flush()};
window.hover=async(s)=>{const e=__el(s);e.dispatchEvent(new MouseEvent('mouseover',{bubbles:true,relatedTarget:document.documentElement}));e.dispatchEvent(new MouseEvent('mouseenter',{bubbles:false}));await flush()};
window.leave=async(s)=>{const e=__el(s);e.dispatchEvent(new MouseEvent('mouseout',{bubbles:true,relatedTarget:document.documentElement}));e.dispatchEvent(new MouseEvent('mouseleave',{bubbles:false}));await flush()};
window.key=async(k,n='keydown',t)=>{(t?__el(t):document.activeElement||document.body).dispatchEvent(new KeyboardEvent(n,{key:k,code:k===' '?'Space':k,bubbles:true,cancelable:true}));await flush()};
window.submit=async(s)=>{__el(s).requestSubmit();await flush()};
window.eq=(a,b)=>{if(String(a)!==String(b))__fails.push('expected '+JSON.stringify(String(b))+' got '+JSON.stringify(String(a)))};
window.ok=(v,m)=>{if(!v)__fails.push(m||'not ok')};
`;

const pages = new Map();
const server = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  if (pages.has(u)) { s.setHeader("content-type", "text/html; charset=utf-8"); return s.end(pages.get(u)); }
  const f = path.join(SITE, u);
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.statusCode = 404; return s.end("nf"); }
  s.setHeader("content-type", f.endsWith(".js") ? "text/javascript" : f.endsWith(".svg") ? "image/svg+xml" : "application/octet-stream");
  fs.createReadStream(f).pipe(s);
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const base = `http://127.0.0.1:${server.address().port}`;
const c = await openChrome();

let total = 0, bad = 0, n404 = 0;
const files = fs.readdirSync(SRC).filter((f) => /^react-\d+\.txt$/.test(f)).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6)));
for (const f of files) {
  const n = parseInt(f.slice(6)); if (only && +only !== n) continue;
  const more = path.join(SRC, "more", f); const p = parseJs(fs.readFileSync(path.join(SRC, f), "utf8") + "\n" + (fs.existsSync(more) ? fs.readFileSync(more, "utf8") : ""));
  const titles = new Set();
  for (const lv of ["easy", "medium", "extra"]) for (const e of p[lv]) {
    const where = `react-${n}/${e.id} ${e.t}`;
    const fail = (m) => { console.log("FAIL", where, "::", m); bad++; };
    if (titles.has(e.t)) fail("duplicate title"); titles.add(e.t);
    const guess = e.kind === "Գուշակիր արդյունքը";
    const src = guess ? e.code : e.sol;
    for (const v of reactViolations(e.sol || "", n)) fail("solution: " + v);
    if (e.code && e.kind !== "Գտիր սխալը") for (const v of reactViolations(e.code, n)) fail("shown code: " + v);
    if (e.kind === "Գտիր սխալը" && !e.code) fail("bug needs code");
    if (guess && !e.code) fail("guess needs code");
    if (!src) { if (e.kind !== "Ազատ թեմա" && e.kind !== "Հարց") fail("no solution"); continue; }
    if (!/from "react|<\w/.test(src)) continue; // plain JS: checked in Node by check.js
    if (!e.test) { fail("no test"); continue; }
    let app;
    try { app = compileReact(src.replace(/@\//g, "/assets/")); } catch (err) { fail("does not compile: " + err.message.split("\n")[0]); continue; }
    const inputs = e.inputs || (e.ex[0] && e.ex[0].in) || [];
    const url = `/__t/${n}/${e.id}.html`;
    pages.set(url, `<!doctype html><html><head><meta charset="utf-8"><title>Vite + React</title>${e.css ? `<style>${e.css}</style>` : ""}</head><body><div id="root"></div>
<script src="/assets/react/vendor.js"></script>
<script>window.__inputs=${JSON.stringify(inputs)};window.__api=${JSON.stringify(e.api || {})};${STUBS}</script>
<script>${app}</script></body></html>`);
    total++;
    const phases = e.test.split(/^---$/m);
    const fails = [];
    await c.go(base + "/__blank"); await c.ev("localStorage.clear()").catch(() => {});
    for (const test of phases) {
      await c.go(base + url);
      await c.sleep(30);
      try {
        const r = await c.ev(`(async()=>{await flush();try{${test}\n}catch(err){__fails.push('test threw: '+err.message)}await flush();return {f:__fails,e:__errors}})()`);
        fails.push(...r.f, ...r.e.map((x) => "page error: " + x));
      } catch (err) { fails.push(err.message.slice(0, 200)); }
    }
    if (fails.length) fail(fails.slice(0, 4).join(" | "));
  }
}
console.log(`react-run: ${total} exercises run in Chrome, ${bad} failed`);
c.close(); server.close(); process.exit(bad ? 1 : 0);
