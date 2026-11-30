// Clicks through the whole site from file://. Usage: node site-test.mjs [shotDir]
import path from "node:path"; import { openChrome } from "./cdp.mjs";
const SITE = path.resolve(import.meta.dirname, "../exercises-site"); const shots = process.argv[2];
const c = await openChrome(); await c.view(1280, 720);
await c.go("file://" + encodeURI(SITE) + "/index.html"); await c.sleep(300);
let pass = 0, fail = 0; const ok = (v, m) => { if (v) pass++; else { fail++; console.log("FAIL", m); } };
const lessons = await c.ev(`CB.ready`);
let pages = 0;
for (const key of lessons) {
  const [course, id] = key.split("-");
  await c.ev(`location.hash="#/${course}/${id}"`);
  for (let t = 0; t < 100; t++) { await c.sleep(50); if (await c.ev(`document.querySelectorAll(".tiles a").length > 0 && location.hash === "#/${course}/${id}"`)) break; }
  const ids = await c.ev(`[...document.querySelectorAll(".tiles a")].map(a=>a.dataset.id)`);
  ok(ids.length > 0, key + " has exercises " + await c.ev(`location.hash + " | " + document.querySelector("main").innerText.slice(0,60).replace(/\\n/g," ")`));
  for (const e of ids) {
    await c.ev(`location.hash="#/${course}/${id}/${e}"`);
    for (let t = 0; t < 100; t++) { await c.sleep(10); if (await c.ev(`location.hash === "#/${course}/${id}/${e}" && !!document.querySelector(".ex h1")`)) break; }
    const r = await c.ev(`({t:!!document.querySelector(".ex h1"),x:document.querySelector(".task")?.textContent||"",side:document.documentElement.scrollWidth>innerWidth})`);
    ok(r.t && r.x.length > 5, `${key}/${e} renders`); ok(!r.side, `${key}/${e} sideways`); ok(!r.x.includes("`"), `${key}/${e} raw backtick`);
    pages++;
  }
  await c.ev(`location.hash="#/${course}/${id}"`);
  let href = null;
  for (let t = 0; t < 100 && !href; t++) { await c.sleep(50); href = await c.ev(`document.querySelector(".chip-btn")?.getAttribute("href")`); }
  ok(href, key + " has group chip " + await c.ev(`location.hash + " | " + document.querySelector("main").innerText.slice(0,60).replace(/\\n/g," ")`));
  await c.ev(`location.hash=${JSON.stringify(href)}`);
  for (let t = 0; t < 100; t++) { await c.sleep(50); if (await c.ev(`!!document.querySelector(".board-list,.design-grid")`)) break; }
  await c.sleep(300);
  const b = await c.ev(`(()=>{const el=document.querySelector(".board-list,.design-grid");if(!el)return{n:0,side:false,bottom:0,vh:1,hash:location.hash,txt:document.querySelector("main").innerText.slice(0,80)};return{n:el.children.length,side:document.documentElement.scrollWidth>innerWidth,bottom:el.getBoundingClientRect().bottom,vh:innerHeight}})()`);
  ok(b.n > 0 && !b.side, key + " board ok " + (b.hash || "") + " " + (b.txt || ""));
  ok(b.bottom <= b.vh + 2, `${key} board fits screen (${Math.round(b.bottom)}/${b.vh})`);
  if (shots && ["html-4", "css-20", "js-11", "js-22"].includes(key)) await c.shot(`${shots}/F-${key}.png`);
}
console.log("exercise pages:", pages, "| lessons:", lessons.length, "| JS errors:", c.errors.length, c.errors.slice(0, 3));
console.log(`passed ${pass}, failed ${fail}`); c.close(); process.exit(fail ? 1 : 0);
