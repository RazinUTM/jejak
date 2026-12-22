#!/usr/bin/env node
/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * icons: renders icon.svg to icon-192.png and icon-512.png (PWA manifest, apple-touch-icon) with headless Chrome.
 * Run once after icon.svg changes; the PNGs are kept in the repository. Needs Playwright (dev only).
 * Usage: node tools/icons.cjs     env CHROME=/path/to/chrome, PLAYWRIGHT=/path/to/playwright (optional)
 */
'use strict';
const fs = require('fs'), path = require('path');
const APP = path.resolve(__dirname, '..');
function playwright() { try { return require('playwright'); } catch (e) { return require(process.env.PLAYWRIGHT || '/opt/node-tools/node_modules/playwright'); } }
(async () => {
  const { chromium } = playwright();
  const exe = process.env.CHROME || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const svg = fs.readFileSync(path.join(APP, 'icon.svg'), 'utf8');
  for (const n of [192, 512]) {
    const page = await browser.newPage({ viewport: { width: n, height: n }, deviceScaleFactor: 1 });
    await page.setContent('<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:' + n + 'px;height:' + n + 'px}</style>' + svg);
    await page.screenshot({ path: path.join(APP, 'icon-' + n + '.png'), omitBackground: true });
    await page.close();
    console.log('icon-' + n + '.png');
  }
  await browser.close();
})();
