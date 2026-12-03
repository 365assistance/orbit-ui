import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 950 } });
await page.goto('http://127.0.0.1:4399/orbit-prototype/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const hb = await page.$$('header button'); await hb[hb.length-1].click();
await page.waitForTimeout(400);
await page.getByText(/^User management/).first().click();
await page.waitForTimeout(600);
const kebabs = await page.$$('[aria-haspopup="menu"]');
await kebabs[0].click(); await page.waitForTimeout(300);
await page.getByRole('menuitem', { name: /Manage|Edit/i }).first().click();
await page.waitForTimeout(600);
// zoom into the roles area
const el = await page.$('[aria-label="Realm-level roles"]');
const box = el ? await el.boundingBox() : null;
if (box) await page.screenshot({ path: '/tmp/roletag.png', clip: { x: box.x-20, y: box.y-70, width: box.width+40, height: box.height+90 } });
else await page.screenshot({ path: '/tmp/roletag.png' });
await browser.close();
