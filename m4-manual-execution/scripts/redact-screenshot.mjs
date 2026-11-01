// Masks the demo-credentials panel of an OrangeHRM login-page screenshot (CLAUDE.md: evidence must redact
// the credentials the demo shows). The original file is never changed; a redacted copy is written next to it.
//   node m4-manual-execution/scripts/redact-screenshot.mjs <in.png> <out.png>
// The image is processed locally in a headless Chromium canvas (no network). The panel is found as the
// connected light-grey box around the "Username : …" lines (region of the 1920×1080 login layout), painted
// over with its own background colour and labelled. Fails if no panel is found or text pixels remain.
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('usage: node m4-manual-execution/scripts/redact-screenshot.mjs <in.png> <out.png>'); process.exit(2); }
if (existsSync(out)) { console.error(`refusing to overwrite ${out}`); process.exit(2); }

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent('<canvas id="c"></canvas>');
  const result = await page.evaluate(async (dataUrl) => {
    const img = new Image(); img.src = dataUrl; await img.decode();
    const c = document.getElementById('c'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const W = c.width, H = c.height, d = g.getImageData(0, 0, W, H).data;
    const px = (x, y) => { const i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    const near = (a, b, t = 6) => Math.abs(a[0] - b[0]) <= t && Math.abs(a[1] - b[1]) <= t && Math.abs(a[2] - b[2]) <= t;
    // search window: the centre column of the login card, between the "Login" heading and the form
    const x0 = Math.round(W * 0.2), x1 = Math.round(W * 0.8), y0 = Math.round(H * 0.33), y1 = Math.round(H * 0.55);
    // the panel colour = the most common light grey (not white) in the window
    const counts = new Map();
    for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) { const p = px(x, y); if (p[0] > 215 && p[0] < 245 && Math.abs(p[0] - p[2]) < 12) { const k = p.join(','); counts.set(k, (counts.get(k) || 0) + 1); } }
    if (!counts.size) return { error: 'no light-grey panel found' };
    const bg = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);
    // flood fill from the first panel-coloured pixel in the card's centre column, so other grey areas
    // (the logo circle, input borders) are not included
    let seed = null;
    for (let y = y0; y < y1 && !seed; y++) { const x = Math.round(W * 0.4); if (near(px(x, y), bg)) seed = [x, y]; }
    if (!seed) return { error: 'panel seed not found' };
    let minX = W, minY = H, maxX = 0, maxY = 0;
    const seen = new Uint8Array(W * H), stack = [seed];
    while (stack.length) {
      const [x, y] = stack.pop();
      if (x < 0 || y < 0 || x >= W || y >= H || seen[y * W + x] || !near(px(x, y), bg)) continue;
      seen[y * W + x] = 1;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    const rect = { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
    if (rect.w < 200 || rect.h < 40 || rect.h > 200) return { error: `unexpected panel size ${rect.w}×${rect.h}`, rect };
    g.fillStyle = `rgb(${bg.join(',')})`;
    g.fillRect(rect.x + 4, rect.y + 4, rect.w - 8, rect.h - 8); // keep the rounded border, cover all text
    g.fillStyle = 'rgb(100,116,139)'; g.font = '16px sans-serif'; g.textBaseline = 'middle';
    g.fillText('[demo credentials redacted]', rect.x + 24, rect.y + rect.h / 2);
    // verify: inside the covered area only the background colour and our label remain
    const after = g.getImageData(rect.x + 4, rect.y + 4, rect.w - 8, rect.h - 8).data;
    let foreign = 0;
    const labelRight = rect.x + 24 + g.measureText('[demo credentials redacted]').width + 4 - (rect.x + 4);
    for (let i = 0; i < after.length; i += 4) {
      const xi = (i / 4) % (rect.w - 8);
      if (xi < labelRight) continue; // the label itself
      if (!near([after[i], after[i + 1], after[i + 2]], bg, 2)) foreign++;
    }
    return { rect, bg, foreign, png: c.toDataURL('image/png') };
  }, `data:image/png;base64,${readFileSync(src).toString('base64')}`);
  if (result.error) throw new Error(`${src}: ${result.error}`);
  if (result.foreign) throw new Error(`${src}: ${result.foreign} non-background pixels remain in the masked area`);
  writeFileSync(out, Buffer.from(result.png.split(',')[1], 'base64'));
  console.log(JSON.stringify({ src, out, maskedRect: result.rect, background: `rgb(${result.bg.join(',')})` }));
} finally { await browser.close(); }
