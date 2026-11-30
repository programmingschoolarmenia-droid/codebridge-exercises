// Measures each target's height and fails if it spills sideways. Writes heights.json. Usage: node measure.mjs
import fs from "node:fs"; import path from "node:path"; import { openChrome } from "./cdp.mjs";
const SITE = path.resolve(import.meta.dirname, "../exercises-site");
const only = process.argv[2]; const files = []; const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : f.endsWith(".html") && files.push(p); } };
walk(path.join(SITE, "targets", only || ""));
let old = {}; try { old = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "heights.json"), "utf8")); } catch {}
const c = await openChrome(); const heights = only ? Object.fromEntries(Object.entries(old).filter(([k]) => !k.startsWith("targets/" + only + "/"))) : {}; let bad = 0;
for (const f of files) {
  const rel = path.relative(SITE, f); let h = 0, side = false; if (process.env.DBG) console.log(rel);
  const widths = rel.startsWith("targets/react") ? [640] : fs.readFileSync(f, "utf8").includes("@media") ? [390, 1000, 1070] : [1000, 1070];
  const isReact = rel.startsWith("targets/react");
  for (const w of widths) {
    await c.view(w, 200);
    await c.go("file://" + encodeURI(f)); await c.sleep(isReact ? 400 : 30);
    const r = await c.ev(`(()=>{let bottom=0;for(const e of document.body.querySelectorAll('*')){let clip=false;for(let u=e.parentElement;u&&u!==document.body;u=u.parentElement){if(getComputedStyle(u).overflow!=='visible')clip=true}if(clip)continue;const r=e.getBoundingClientRect();if(r.height)bottom=Math.max(bottom,r.bottom+scrollY)}return{h:Math.ceil(Math.max(bottom+8,document.documentElement.scrollHeight>200?document.documentElement.scrollHeight:0)),sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length}})()`);
    h = Math.max(h, r.h); if (r.sw > r.cw) side = true;
    if (r.broken) { console.log("BROKEN IMAGE", rel); bad++; }
  }
  if (side) { console.log("SIDEWAYS", rel); bad++; }
  heights[rel] = rel.startsWith("targets/react") ? Math.max(220, h + 8) : h + 8;
}
fs.writeFileSync(path.join(import.meta.dirname, "heights.json"), JSON.stringify(heights, null, 0));
console.log(`measured ${files.length} targets, ${bad} problems`); c.close(); process.exit(bad ? 1 : 0);
