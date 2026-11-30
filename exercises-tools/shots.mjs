// Screenshots every target, for visual review. Usage: node shots.mjs outDir
import fs from "node:fs"; import path from "node:path"; import { openChrome } from "./cdp.mjs";
const SITE = path.resolve(import.meta.dirname, "../exercises-site"); const out = process.argv[2];
const heights = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "heights.json")));
const c = await openChrome();
for (const rel of Object.keys(heights)) {
  await c.view(1000, Math.min(heights[rel], 900));
  await c.go("file://" + encodeURI(path.join(SITE, rel))); await c.sleep(60);
  await c.shot(path.join(out, rel.replace("targets/", "").replace(/\//g, "_").replace(".html", ".png")));
}
c.close();
