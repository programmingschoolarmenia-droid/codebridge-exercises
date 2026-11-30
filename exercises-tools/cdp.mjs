// Small Chrome driver shared by test tools.
import { spawn } from "node:child_process"; import os from "node:os"; import path from "node:path"; import fs from "node:fs";
export async function openChrome() {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "cb-chrome-"));
  const proc = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--disable-gpu", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--allow-file-access-from-files", "--disable-background-timer-throttling", "--disable-ipc-flooding-protection", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-features=CalculateNativeWinOcclusion", "--autoplay-policy=no-user-gesture-required", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsBase = await new Promise((res) => { let b = ""; proc.stderr.on("data", (d) => { b += d; const m = b.match(/ws:\/\/[^\s]+/); if (m) res(m[0]); }); });
  const port = new URL(wsBase).port;
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0, onLoad = null; const pend = new Map(), errors = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } if (d.method === "Page.loadEventFired" && onLoad) { const f = onLoad; onLoad = null; f(); } if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((r, rej) => { const i = ++id; const to = setTimeout(() => { pend.delete(i); rej(new Error("timeout " + method + " " + JSON.stringify(params).slice(0, 120))); }, 30000); pend.set(i, (d) => { clearTimeout(to); r(d); }); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => { const r = await send("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(e.slice(0, 80) + ": " + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text)); return r.result.result.value; };
  const shot = async (file) => { const r = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(file, Buffer.from(r.result.data, "base64")); };
  const view = (w, h) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  const go = async (url) => { const loaded = new Promise((r) => { onLoad = r; setTimeout(r, 8000); }); await send("Page.navigate", { url }); await loaded; };
  await send("Runtime.enable"); await send("Page.enable"); await send("Page.bringToFront"); await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  const close = () => { ws.close(); proc.kill(); setTimeout(() => fs.rmSync(prof, { recursive: true, force: true }), 300); };
  return { go, send, ev, shot, view, close, errors, sleep: (ms) => new Promise((r) => setTimeout(r, ms)) };
}
