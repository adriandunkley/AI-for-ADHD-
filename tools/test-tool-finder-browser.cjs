// Author: Adrian Dunkley
'use strict';
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async () => {
  const launch = { headless: true, args: ['--no-sandbox'] };
  if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(launch);
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [], network = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('request', r => { if (/^https?:/.test(r.url())) network.push(r.url()); });
    await page.goto(pathToFileURL(path.join(__dirname, 'choose-your-tool.html')).href);
    const choices = await page.locator('.choice').all();
    if (choices.length !== 8) throw new Error('Expected eight choices');
    for (const choice of choices) {
      await choice.click();
      if (!await page.locator('#result').isVisible() || !(await page.locator('#prompt').inputValue()).trim()) throw new Error('Missing selection result');
    }
    await page.locator('#copy').click();
    await page.waitForTimeout(100);
    if (!(await page.locator('#feedback').innerText()).match(/copied|selected/i)) throw new Error('Copy feedback missing');
    await page.locator('#reset').click();
    if (await page.locator('#result').isVisible()) throw new Error('Reset did not clear selection');
    await page.locator('[data-key=start]').click();
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Mobile overflow');
    if (!await page.locator('#prompt').evaluate(el => el.scrollTop === 0)) throw new Error('Prompt starts scrolled');
    await page.setViewportSize({ width: 1280, height: 900 });
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Desktop overflow');
    await page.reload();
    if (await page.locator('#result').isVisible() || errors.length || network.length) throw new Error(`Page error, unexpected network or persisted selection: ${errors.join(', ')}`);
    console.log('PASS: eight choices, prompt, copy feedback, reset, mobile and desktop, no network or JS errors.');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
