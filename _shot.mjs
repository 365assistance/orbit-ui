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
const m = await page.evaluate(() => {
  const g = (sel) => { const e=document.querySelector(sel); if(!e) return null; const s=getComputedStyle(e); return {pt:s.paddingTop,pr:s.paddingRight,pb:s.paddingBottom,pl:s.paddingLeft,mt:s.marginTop,mb:s.marginBottom}; };
  return {
    content: g('[data-slot="drawer-content"]'),
    header: g('[data-slot="drawer-header"]'),
    body: g('[data-slot="drawer-body"]'),
    footer: g('[data-slot="drawer-footer"]'),
  };
});
console.log(JSON.stringify(m, null, 1));
await page.screenshot({ path: '/tmp/padcheck.png' });
await browser.close();
