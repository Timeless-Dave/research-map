import { expect, test } from '@playwright/test';

test('clean browser hydrates without extension attributes or hydration errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(e.message));
  const response = await page.goto('/?view=flat');
  expect(await response!.text()).not.toContain('bis_skin_checked');
  await expect(page.getByTestId('map-host')).toHaveAttribute('data-map-view', 'flat', {timeout:30000});
  await page.getByRole('tab', {name:'Directions',exact:true}).click();
  expect(await page.locator('[bis_skin_checked]').count()).toBe(0);
  expect(errors.filter(e => /hydrat|Minified React error/i.test(e))).toEqual([]);
});

test('new source-verified photos render with attribution on primary and secondary places', async ({ page }) => {
  for (const id of ['caldwell-hall', 'childress-hall', 'dawson-hicks-hall']) {
    await page.goto(`/?view=flat&building=${id}`);
    const panel = page.getByRole('complementary', { name: /campus places/i });
    if (id === 'childress-hall') {
      await expect(panel.getByRole('heading', {name:'Childress Hall',exact:true})).toBeAttached();
      await expect(panel.getByText(/Home of the University Museum/)).toBeAttached();
    }
    await expect(panel.getByText(/Photo:/)).toBeVisible({timeout:20000});
    const photo = panel.locator(`img[src*="${id}-01"]`).first();
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
});
