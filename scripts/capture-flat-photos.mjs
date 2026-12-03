import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
await mkdir('artifacts/photo-review', {recursive:true});
const browser = await chromium.launch({channel:'chrome', args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors = [];
try {
  for (const [name, viewport] of Object.entries({desktop:{width:1440,height:1000},phone:{width:390,height:844}})) {
    const page = await browser.newPage({viewport});
    page.on('pageerror', e => errors.push(e.message));
    for (const id of ['', 'caldwell-hall', 'childress-hall', 'dawson-hicks-hall']) {
      await page.goto(`${process.env.PREVIEW_URL || 'http://127.0.0.1:3002'}/?view=flat${id ? `&building=${id}` : ''}`);
      await page.waitForSelector('[data-map-view="flat"]', {timeout:30000});
      await page.waitForFunction(() => Number(document.querySelector('[data-testid="map-host"]')?.getAttribute('data-map-features')) > 0);
      await page.waitForTimeout(1500);
      await page.screenshot({path:`artifacts/photo-review/${name}-${id || 'flat-overview'}.png`});
    }
    await page.close();
  }
} finally { await browser.close(); }
await writeFile('artifacts/photo-review/browser-errors.json', JSON.stringify(errors,null,2));
if(errors.length) throw new Error(JSON.stringify(errors));
