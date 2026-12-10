/**
 * 使用 Playwright 截取真实页面截图（需先 npm run build && npm run preview）
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = process.env.SHOT_BASE || 'http://localhost:4173/spacewonder/';
const out = resolve(process.cwd(), 'docs/screenshots');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();

const shots = [
  { name: 'desktop-homepage.png', path: '', width: 1440, height: 900, full: true },
  { name: 'mobile-homepage.png', path: '', width: 390, height: 844, full: true, mobile: true },
  { name: 'solar-system-topic.png', path: 'topics/solar-system/', width: 1440, height: 900 },
  { name: 'planet-detail.png', path: 'planets/saturn/', width: 1440, height: 900 },
  { name: 'black-hole-topic.png', path: 'topics/black-holes/', width: 1440, height: 900 },
  { name: 'china-space-topic.png', path: 'topics/china-space/', width: 1440, height: 900 },
  { name: 'universe-scale-simulator.png', path: 'tools/universe-scale/', width: 1440, height: 900 },
  { name: 'solar-system-simulator.png', path: 'tools/solar-system/', width: 1440, height: 900 },
  { name: 'article-reading.png', path: 'articles/big-bang/', width: 1440, height: 900 },
  { name: 'moon-phases-simulator.png', path: 'tools/moon-phases/', width: 1440, height: 900 },
  { name: 'challenges.png', path: 'challenges/', width: 1440, height: 900 },
  { name: 'mobile-solar-system-simulator.png', path: 'tools/solar-system/', width: 390, height: 844, mobile: true },
];

const errors = [];

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: shot.mobile ? 2 : 1,
    isMobile: !!shot.mobile,
    hasTouch: !!shot.mobile,
    locale: 'zh-CN',
  });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`${shot.name}: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`${shot.name}: ${err.message}`));
  await page.goto(BASE + shot.path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: resolve(out, shot.name), fullPage: !!shot.full });
  console.log(`[shot] ${shot.name}`);
  await context.close();
}

await browser.close();
if (errors.length) {
  console.error('页面错误：');
  errors.slice(0, 30).forEach((e) => console.error(' - ' + e));
  process.exitCode = 1;
} else {
  console.log('截图完成，无控制台错误。');
}
