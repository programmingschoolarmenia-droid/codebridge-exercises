// Runs DOM lessons (17+) in real Chrome. Usage: node dom-run.mjs [lesson-number]
import fs from "node:fs"; import path from "node:path"; import http from "node:http"; import { openChrome } from "./cdp.mjs";
const here = import.meta.dirname, SRC = path.join(here, "src");
const buildSrc = fs.readFileSync(path.join(here, "build.js"), "utf8");
const parseJs = new Function("const LV={easy:'e',medium:'m',extra:'x'};" + buildSrc.slice(buildSrc.indexOf("function parseJs"), buildSrc.indexOf("const publicJs")) + ";return parseJs;")();
const only = process.argv[2];
const server = http.createServer((q, s) => { s.setHeader("content-type", "text/html; charset=utf-8"); s.end("<!doctype html><title>t</title><body>"); }).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const c = await openChrome(); await c.send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/` }); await c.sleep(200);
const STUBS = String.raw`
window.alerts=[];window.logs=[];window.__errors=[];window.__real={setTimeout:setTimeout.bind(window)};
window.onerror=(m)=>{__errors.push(String(m))};
window.alert=(v)=>alerts.push(String(v));
console.log=(...a)=>logs.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' '));
window.prompt=()=>{if(!__inputs.length)throw new Error('more prompts than inputs');return __inputs.shift()};
let __t=[],__now=0,__id=1;
window.setTimeout=(f,ms=0,...a)=>{const id=__id++;__t.push({id,at:__now+ms,f,a});return id};
window.setInterval=(f,ms=0,...a)=>{const id=__id++;__t.push({id,at:__now+ms,f,a,every:ms});return id};
window.tick=(ms)=>{const end=__now+ms;for(;;){const n=__t.filter(t=>t.at<=end).sort((a,b)=>a.at-b.at)[0];if(!n)break;__now=n.at;if(n.every)n.at+=n.every;else __t=__t.filter(t=>t!==n);n.f(...n.a)}__now=end};
window.fetch=(u)=>{const k=String(u);if(!(k in __api))return Promise.reject(new Error('unknown url '+k));const data=__api[k];if(data&&data.__status)return Promise.resolve({ok:false,status:data.__status,json:()=>Promise.resolve({})});return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve(data)})};
window.flush=()=>new Promise(r=>__real.setTimeout(r,25));
window.$=(s)=>document.querySelector(s);window.$$=(s)=>[...document.querySelectorAll(s)];
window.click=(s)=>{const e=typeof s==='string'?$(s):s;if(!e)throw new Error('no element '+s);e.click()};
window.type=(s,v)=>{const e=$(s);if(!e)throw new Error('no element '+s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
window.fire=(s,n,o={})=>{const e=typeof s==='string'?$(s):s;if(!e)throw new Error('no element '+s);e.dispatchEvent(new MouseEvent(n,{bubbles:true,...o}));};
window.key=(k,n='keydown',t=document.body)=>t.dispatchEvent(new KeyboardEvent(n,{key:k,bubbles:true}));
window.submit=(s)=>{const f=$(s);if(!f)throw new Error('no form '+s);f.requestSubmit()};
window.__fails=[];window.eq=(a,b)=>{if(String(a)!==String(b))__fails.push('expected '+JSON.stringify(String(b))+' got '+JSON.stringify(String(a)))};window.ok=(v,m)=>{if(!v)__fails.push(m||'not ok')};
`;
const RUN = String.raw`async (html, sol, phases, inputs, api, stubs) => {
  localStorage.clear();
  const fails=[];
  for (const test of phases) {
    const f=document.createElement('iframe');document.body.appendChild(f);
    const doc='<!doctype html><html><head><meta charset="utf-8"><script>window.__inputs='+JSON.stringify(inputs).replace(/</g,'\\u003c')+';window.__api='+JSON.stringify(api).replace(/</g,'\\u003c')+';'+stubs+'<\/script></head><body>'+html+'<script>'+sol.replace(/<\/script>/g,'<\\/script>')+'<\/script></body></html>';
    await new Promise((r)=>{f.onload=r;f.srcdoc=doc});
    const w=f.contentWindow;
    try { await w.eval('(async()=>{'+test+'\n})()'); } catch(e){ fails.push('test threw: '+e.message); }
    await new Promise(r=>setTimeout(r,5));
    if (w.__errors.length) fails.push('page error: '+w.__errors.join('; '));
    fails.push(...w.__fails);
    f.remove();
  }
  return fails;
}`;
let total = 0, bad = 0;
for (const f of fs.readdirSync(SRC).filter((f) => /^js-\d+\.txt$/.test(f)).sort((a, b) => parseInt(a.slice(3)) - parseInt(b.slice(3)))) {
  const n = parseInt(f.slice(3)); if (n < 17 || (only && +only !== n)) continue;
  const more = path.join(SRC, "more", f); const p = parseJs(fs.readFileSync(path.join(SRC, f), "utf8") + "\n" + (fs.existsSync(more) ? fs.readFileSync(more, "utf8") : ""));
  for (const lv of ["easy", "medium", "extra"]) for (const e of p[lv]) {
    const where = `js-${n}/${e.id} ${e.t}`;
    if (e.kind === "Ազատ թեմա" && !e.sol) continue;
    if (!e.html && !e.test) continue; // pure JS: checked by check.js in Node
    let sol = e.sol, html = e.html || "", test = e.test;
    if (e.kind === "Գուշակիր արդյունքը") { sol = e.code; test = test || "ok(logs.length||alerts.length,'prints nothing')"; }
    if (!sol) { console.log("FAIL", where, "no solution"); bad++; continue; }
    if (!test) { console.log("FAIL", where, "no test"); bad++; continue; }
    const phases = test.split(/^---$/m);
    total++;
    const expr = `(${RUN})(${JSON.stringify(html)},${JSON.stringify(sol)},${JSON.stringify(phases)},${JSON.stringify(e.inputs || [])},${JSON.stringify(e.api || {})},${JSON.stringify(STUBS)})`;
    try { const r = await c.ev(expr); if (r.length) { console.log("FAIL", where, "::", r.join(" | ")); bad++; } }
    catch (err) { console.log("FAIL", where, err.message); bad++; }
  }
}
console.log(`dom-run: ${total} exercises run in Chrome, ${bad} failed`);
c.close(); server.close(); process.exit(bad ? 1 : 0);
