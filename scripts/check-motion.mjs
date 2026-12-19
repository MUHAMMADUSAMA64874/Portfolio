// Test a running local preview. The optional executable override is for local Chromium installations.
import assert from 'node:assert/strict';
import { chromium, expect } from 'playwright/test';

const root = new URL('http://127.0.0.1:' + Number(process.env.PORT || 3300) + '/Portfolio/');
const shell = process.env.PORTFOLIO_BROWSER || undefined;
// Use the browser's normal compositor for timing. A forced software renderer
// can stall the entire tab while it starts. Keep it available for GPU-less CI.
const softwareGL = process.env.PORTFOLIO_SWIFTSHADER === '1';

const cases = [
  { name: 'desktop', width: 1366 },
  { name: 'mobile dark', width: 390, dark: true },
  { name: 'reduced motion', width: 1366, reduced: true },
  { name: 'WebGL unavailable', width: 1366, noGL: true },
  { name: 'scripts unavailable', width: 390, noJS: true }
];

// Preserve actual WebGL output, excluding the animated SVG signature, controls
// and other layers that could change a screenshot without a new canvas frame.
const isolate = [
  '.print { background: #ddd !important }',
  '.print :not(canvas):not(:has(canvas)) { visibility: hidden !important }',
  '.print::before, .print::after { content: none !important }'
].join('\n');

async function compareFrames(page, target, moving, isolated = true) {
  const capture = () => target.screenshot({ scale: 'css', style: isolated ? isolate : '' });
  const first = await capture();
  if (moving) {
    await expect.poll(async () => !(await capture()).equals(first), {
      message: 'The playing canvas should render different frames', timeout: 5000
    }).toBe(true);
  } else {
    // Sample across multiple paint cycles to catch throttled render loops.
    for (let sample = 0; sample < 2; sample++) {
      await page.evaluate(() => new Promise(resolve => {
        let remaining = 14;
        function tick() { if (--remaining) requestAnimationFrame(tick); else resolve(); }
        requestAnimationFrame(tick);
      }));
      assert((await capture()).equals(first), 'A stationary portrait changed between frames');
    }
  }
}

async function checkFallback(print) {
  const photo = print.locator('.art-stage img');
  await expect(photo).toBeVisible();
  assert(await photo.evaluate(async element => {
    await element.decode();
    return element.naturalWidth > 0 && element.checkVisibility({ opacityProperty: true });
  }), 'The static fallback should contain a visible, decoded monogram');
}

async function check(browser, scenario) {
  const { width, dark, reduced, noGL, noJS } = scenario;
  const context = await browser.newContext({
    viewport: { width, height: width < 720 ? 844 : 920 },
    isMobile: width < 720, hasTouch: width < 720,
    reducedMotion: reduced ? 'reduce' : 'no-preference'
  });
  const errors = [];
  const blocked = new Set();
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    await page.addInitScript(() => {
      window.coverEvents = [];
      window.coverEnabled = false;
      const watch = new MutationObserver(() => {
        if (document.documentElement?.classList.contains('opening')) {
          window.coverEnabled = true;
          watch.disconnect();
        }
      });
      watch.observe(document,{subtree:true,attributes:true,attributeFilter:['class']});
      document.addEventListener('DOMContentLoaded', () => watch.disconnect(), {once:true});
      document.addEventListener('animationstart', event => {
        if (event.target.closest('.splash')) window.coverEvents.push(event.animationName);
      });
    });
    page.on('pageerror', err => errors.push(err.stack || err.message));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
    });
    page.on('requestfailed', request => {
      if (!blocked.has(request.url()) && request.failure()?.errorText !== 'net::ERR_ABORTED')
        errors.push(request.failure()?.errorText + ' ' + request.url());
    });
    await page.route('**/*', route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.origin !== root.origin) {
        errors.push('Unexpected external request ' + url.href);
        return route.abort();
      }
      if (noJS && request.resourceType() === 'script') {
        blocked.add(url.href);
        return route.abort();
      }
      return route.continue();
    });
    if (noGL) await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      window.glRequests = 0;
      HTMLCanvasElement.prototype.getContext = function (type, ...options) {
        if (/webgl/i.test(type)) { window.glRequests++; return null; }
        return getContext.call(this, type, ...options);
      };
    });

    await page.goto(root.href);
    await page.evaluate(() => document.fonts.ready);
    // Measure within the page. Assertion backoff can miss the last sample on
    // slow software renderers even after the overlay has already disappeared.
    const waitStart = await page.evaluate(() => performance.now());
    const waited = await page.waitForFunction(start => {
      const cover = getComputedStyle(document.querySelector('.splash'));
      if (cover.display === 'none' || cover.visibility === 'hidden') {
        return {ms: Math.round(performance.now() - start)};
      }
    }, waitStart, {polling:35,timeout:softwareGL ? 12000 : 2600});
    console.log(scenario.name, 'remaining cover time after fonts', (await waited.jsonValue()).ms, 'ms');
    await expect(page.locator('.splash')).toBeHidden();
    const opening = await page.evaluate(() => window.coverEvents);
    assert.equal(await page.evaluate(() => window.coverEnabled), !(noJS || reduced));
    if (reduced || noJS) assert.deepEqual(opening, []);
    else if (opening.length) assert(opening.includes('cover-limit'), 'The cover needs a CSS fallback');
    if (dark) {
      await page.getByRole('button', { name: 'Switch to light mode' }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      await page.getByRole('button', { name: 'Switch to dark mode' }).click();
      await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'The page overflows the viewport');

    // Canvas and no-script states have no accessible role. Interact by name.
    const print = page.locator('.print');
    const canvas = print.locator('canvas');
    const toggle = page.locator('.motion-toggle');
    const play = toggle.and(page.getByRole('button', { name: 'Play animation', exact: true }));
    const pause = toggle.and(page.getByRole('button', { name: 'Pause animation', exact: true }));
    await print.scrollIntoViewIfNeeded();

    if (noJS || noGL) {
      if (noJS) assert(blocked.size > 0, 'The script outage was not exercised');
      if (noGL) await page.waitForFunction(() => window.glRequests > 0);
      await checkFallback(print);
      await expect(toggle).toBeHidden();
    } else if (reduced) {
      await compareFrames(page, print, false, false);
      const active = await page.evaluate(() => document.getAnimations()
        .filter(a => a.playState === 'running' || a.pending)
        .map(a => a.animationName || a.effect?.target?.tagName || 'unknown'));
      assert.deepEqual(active, [], 'Reduced motion should start with no active animations');
      if (await toggle.isVisible()) await expect(play).toBeVisible();
      if (!await canvas.isVisible()) await checkFallback(print);
    } else {
      await expect(pause).toBeVisible({ timeout: 12000 });
      await expect(canvas).toBeVisible();
      assert(await canvas.evaluate(c => !!c.getContext('webgl2')), 'Expected a WebGL2 canvas');
      if (!dark) {
        const bounds = await print.boundingBox();
        await page.mouse.move(bounds.x + bounds.width * .4, bounds.y + bounds.height * .5);
        await page.mouse.down();
        await page.mouse.move(bounds.x + bounds.width * .75, bounds.y + bounds.height * .4, { steps: 4 });
        await expect(print).toHaveCSS('cursor','grabbing');
        await page.mouse.up();
        await expect(print).toHaveCSS('cursor','grab');
      }
      await compareFrames(page, canvas, true);
      await pause.click();
      await expect(play).toBeVisible();
      await compareFrames(page, canvas, false);
      const wire = page.getByRole('button',{name:'Wireframe'});
      const solid = await canvas.screenshot();
      await wire.click();
      await expect(wire).toHaveAttribute('aria-pressed','true');
      assert(!solid.equals(await canvas.screenshot()), 'Mesh view must change the canvas');
      await wire.click();
      await expect(wire).toHaveAttribute('aria-pressed','false');
      await play.click();
      await expect(pause).toBeVisible();
      await compareFrames(page, canvas, true);
    }
    if (!noJS) {
      const bounds = await page.evaluate(() => {
        const box = selector => document.querySelector(selector).getBoundingClientRect();
        return [innerWidth <= 760 ? box('.intro').bottom <= box('.portrait').top : box('#name').right <= box('.portrait').left+1,
          box('.location').right <= box('.guide').left,
          box('.guide').right <= box('.networks').left,
          box('.guide').right <= innerWidth];
      });
      assert(bounds.every(Boolean), 'Cover elements must not overlap');
      const guide = page.getByRole('button', {name:'Mouse guide, show a project'});
      await guide.click();
      await expect(page.locator('#guide-tip a')).toHaveAttribute('href','./n8n-hub.html#vector-database-b03d8a39');
      if (reduced) {
        assert.equal(await guide.evaluate(el => el.getAnimations({subtree:true}).length), 0);
      }
      await page.keyboard.press('Escape');
      await expect(page.locator('#guide-tip')).toBeHidden();
      await page.locator('.ai-list summary').nth(1).click();
      await expect(page.locator('.plate-label')).toContainText('Structured records');
      await page.locator('.ai-list details[open] a').click();
      await expect(page.locator('.n8n-card[aria-pressed=true]')).toHaveAttribute('data-id','document-analysis');
      await page.goto(new URL('#project-chef-academy', root).href);
      await expect(page.locator('#project[open]')).toBeVisible();
      assert.deepEqual(await page.evaluate(() => window.coverEvents), [], 'A direct project link skips the cover');
      await page.locator('.scenarios button').last().click();
      await page.keyboard.press('ArrowRight');
      // Deep links step through the whole archive, not the curated home list.
      assert(new URL(page.url()).hash.startsWith('#project-') && !page.url().endsWith('#project-chef-academy'));
      await page.keyboard.press('ArrowLeft');
      assert(page.url().endsWith('#project-chef-academy'));
      await page.keyboard.press('Escape');
      await expect(page.locator('#project')).toBeHidden();
    }
    assert.deepEqual(errors, []);
  } finally {
    if (errors.length) console.error(scenario.name, errors);
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({
    headless: true, executablePath: shell,
    args: softwareGL ? ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : []
  });
  try {
    for (const scenario of cases) {
      try {
        await check(browser, scenario);
        console.log('PASS', scenario.name);
      } catch (err) {
        console.error('FAIL', scenario.name, err);
        process.exitCode = 1;
      }
    }
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
