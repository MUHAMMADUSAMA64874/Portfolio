// Render the homepage fallback with its real shader and camera.
// Start npm run preview first. PORT and PORTFOLIO_BROWSER match check-motion.mjs.
import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';

const base = 'http://127.0.0.1:' + Number(process.env.PORT || 3300) + '/Portfolio/';
const browser = await chromium.launch({
  executablePath:process.env.PORTFOLIO_BROWSER || undefined,
  headless:true
});
const root = new URL('../assets/', import.meta.url);
try {
  const page = await browser.newPage({reducedMotion:'reduce',viewport:{width:1200,height:630}});
  await page.goto(base);
  const still = await page.evaluate(async () => {
    const { createSculpture } = await import('./js/dist/kinetic.js');
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1360;
    canvas.style.width = '1360px';
    document.body.replaceChildren(canvas);
    const ctx = canvas.getContext('webgl2', {antialias:true,alpha:true,preserveDrawingBuffer:true});
    if (!ctx) throw new Error('WebGL 2 unavailable');
    const sculpture = createSculpture(canvas, ctx);
    sculpture.resize();
    sculpture.draw(0,0,0,0,true);
    const result = canvas.toDataURL('image/webp',.955);
    sculpture.dispose();
    return result;
  });
  assert(still.startsWith('data:image/webp;base64,') && still.length > 20000);
  await writeFile(new URL('images/kinetic.webp',root), Buffer.from(still.split(',')[1],'base64'));

  // The share card is a separate composition for a 1200 × 630 canvas.
  await page.setContent(`<!doctype html><html lang="en" data-theme="dark"><head>
    <title>Muhammad Usama | Portfolio</title><link rel="stylesheet" href="./css/chrome.css">
    <style>
      body{display:grid;height:630px;margin:0;background:var(--ink);color:var(--text);place-items:center}
      main{width:1080px;position:relative}
      svg{width:80px;--dot:var(--lime)}
      h1{font:650 100px/.94 var(--f-display);letter-spacing:-.05em;margin:50px 0 26px -5px}
      span{color:var(--lime)}
      p{font:520 34px/1.2 var(--f-display);letter-spacing:-.04em;margin:0}
      small{display:block;margin-top:46px;color:var(--muted);font:470 19px/1.3 var(--mono)}
      img{position:absolute;top:50%;transform:translateY(-50%);right:-17px;width:560px}
    </style></head><body><main><svg viewBox="0 0 76 33" aria-hidden="true"><use href="./assets/icons.svg#mark"/></svg>
    <h1>Muhammad<br>Usama<span>.</span></h1>
    <p>Senior Full-Stack <span>&amp; AI Engineer</span></p>
    <small>Karachi, Pakistan</small>
    <img src="./assets/images/kinetic.webp?v=mu3" alt=""></main></body></html>`);
  await page.evaluate(async () => {await document.fonts.ready; await document.images[0].decode()});
  await writeFile(new URL('images/usama-preview.png',root), await page.screenshot());
  for (const width of [192,512]) {
    await page.setViewportSize({width,height:width});
    await page.setContent('<style>body{margin:0}</style><img src="./assets/mark.svg" alt="" style="display:block;width:100%">');
    await page.evaluate(() => document.images[0].decode());
    const file = width===192 ? 'favicon.png' : 'favicon-512.png';
    await writeFile(new URL(file,root),await page.screenshot({omitBackground:true}));
  }
} finally {
  await browser.close();
}
