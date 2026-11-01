// Pixel check for M5 screenshots before publication (R5.15): an image is refused if the login page's
// demo-credentials panel is visible with text in it. The panel is the light-grey box (rgb 232,234,239,
// documented by the M3/M4 redactions) in the login card's centre column; the masked panel is a solid
// #5f6b7a block (m5-automation/automation/fixtures maskedScreenshot). Images are analysed locally in a headless Chromium canvas.
//   import { checkScreenshots } from './screenshot-check.mjs'
//   await checkScreenshots([{ key, png: Buffer }]) → [{ key, verdict: 'clean' | 'masked-login' | 'credentials-visible' | 'error', detail }]
//   node m5-automation/scripts/screenshot-check.mjs <file.png> …   (prints the verdict per file; exit 1 if any is not publishable)
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

function analyze(dataUrl) {
  return (async () => {
    const img = new Image(); img.src = dataUrl; await img.decode();
    const c = document.getElementById('c'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const W = c.width, H = c.height, d = g.getImageData(0, 0, W, H).data;
    const px = (x, y) => { const i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    const near = (a, b, t) => Math.abs(a[0] - b[0]) <= t && Math.abs(a[1] - b[1]) <= t && Math.abs(a[2] - b[2]) <= t;
    const y0 = Math.round(H * 0.33), y1 = Math.round(H * 0.55), cx = Math.round(W * 0.4);
    // flood-fill the box of colour `col` that starts in the card's centre column (other grey areas excluded)
    const box = (col) => {
      let seed = null;
      for (let y = y0; y < y1 && !seed; y++) if (near(px(cx, y), col, 6)) seed = [cx, y];
      if (!seed) return null;
      let minX = W, minY = H, maxX = 0, maxY = 0, n = 0;
      const seen = new Uint8Array(W * H), stack = [seed];
      while (stack.length) {
        const [x, y] = stack.pop();
        if (x < 0 || y < 0 || x >= W || y >= H || seen[y * W + x] || !near(px(x, y), col, 6)) continue;
        seen[y * W + x] = 1; n++;
        minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
        if (n > 400000) break; // a whole-page background, not a panel
        stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
      }
      return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1, n };
    };
    const panelSized = (b) => b && b.w >= 300 && b.w <= 900 && b.h >= 60 && b.h <= 200;
    const panel = box([232, 234, 239]);
    if (panelSized(panel)) {
      let dark = 0; // text pixels inside the grey panel = credentials readable
      for (let y = panel.y + 4; y < panel.y + panel.h - 4; y++) for (let x = panel.x + 4; x < panel.x + panel.w - 4; x++) {
        const [r, gg, b] = px(x, y); if (0.299 * r + 0.587 * gg + 0.114 * b < 160) dark++;
      }
      if (dark >= 50) return { verdict: 'credentials-visible', detail: `grey panel ${panel.w}×${panel.h} at ${panel.x},${panel.y} with ${dark} text pixels` };
    }
    const mask = box([0x5f, 0x6b, 0x7a]);
    if (panelSized(mask)) return { verdict: 'masked-login', detail: `masked panel ${mask.w}×${mask.h} at ${mask.x},${mask.y}` };
    return { verdict: 'clean', detail: 'no credentials panel' };
  })();
}

export async function checkScreenshots(items) {
  if (!items.length) return [];
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent('<canvas id="c"></canvas>');
    const out = [];
    for (const it of items) {
      try { out.push({ key: it.key, ...(await page.evaluate(analyze, `data:image/png;base64,${it.png.toString('base64')}`)) }); }
      catch (e) { out.push({ key: it.key, verdict: 'error', detail: String(e.message ?? e).slice(0, 120) }); }
    }
    return out;
  } finally { await browser.close(); }
}
export const publishable = (verdict) => verdict === 'clean' || verdict === 'masked-login';

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const res = await checkScreenshots(process.argv.slice(2).map((f) => ({ key: f, png: readFileSync(f) })));
  for (const r of res) console.log(`${r.verdict.padEnd(20)} ${r.key} (${r.detail})`);
  process.exit(res.every((r) => publishable(r.verdict)) ? 0 : 1);
}
