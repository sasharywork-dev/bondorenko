// Full-page screenshot via headless Chrome + DevTools Protocol (no deps).
// Usage: node scripts/shots.mjs WIDTH OUT.png [URL]   (URL default http://localhost:4330/)
// Viewport height is 900 (desktop) / 844 (<480), so 100vh/100svh sections render as in a browser.
// Prints the page height and warns if the page scrolls horizontally.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const [width, out, url = 'http://localhost:4330/'] = process.argv.slice(2);
if (!width || !out) { console.error('usage: node scripts/shots.mjs WIDTH OUT.png [URL]'); process.exit(1); }
const W = Number(width), H = W < 480 ? 844 : 900;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = mkdtempSync(join(tmpdir(), 'shots-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', '--use-mock-keychain', '--password-store=basic', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });

try {
  const wsUrl = await new Promise((res, rej) => {
    let buf = '';
    chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) res(m[0]); });
    setTimeout(() => rej(new Error('chrome did not start')), 10000);
  });
  const port = new URL(wsUrl).port;
  const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pending = new Map(); const events = [];
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id) pending.get(m.id)?.(m); else events.push(m.method); });
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, (m) => m.error ? rej(new Error(m.error.message)) : res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  for (let t = 0; t < 100 && !events.includes('Page.loadEventFired'); t++) await new Promise((r) => setTimeout(r, 100));
  // load lazy images, then wait for fonts
  await evalJs(`(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');await document.fonts.ready;await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));})()`);
  const { sw, cw, sh } = await evalJs(`({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,sh:document.documentElement.scrollHeight})`);
  // Chrome can't capture taller than ~16k px in one go: split into OUT-1.png, OUT-2.png … if needed.
  const TILE = 15000, parts = Math.ceil(sh / TILE);
  mkdirSync(dirname(out), { recursive: true });
  for (let i = 0; i < parts; i++) {
    const y = i * TILE, h = Math.min(TILE, sh - y);
    const file = parts > 1 ? out.replace(/(\.png)?$/, `-${i + 1}.png`) : out;
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y, width: W, height: h, scale: 1 } });
    writeFileSync(file, Buffer.from(shot.data, 'base64'));
    console.log(`${file}  ${W}x${h}${parts > 1 ? ` (part ${i + 1}/${parts}, page ${sh})` : ''}`);
  }
  if (sw > cw) console.log(`⚠ HORIZONTAL SCROLL: scrollWidth ${sw} > ${cw}`);
  ws.close();
} finally {
  const exited = new Promise((r) => chrome.once('exit', r));
  chrome.kill();
  await exited;
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
