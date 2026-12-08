import { expect, test } from '@playwright/test';
import { URLS } from '../playwright.config';
import { call, staff } from './helpers';

test('a lead sent to the API shows in Klyr Admin, and staff mark it contacted', async ({ browser }) => {
  const run = Date.now().toString(36), name = `Priya Shah ${run}`, email = `lead.${run}@example.com`;
  await call('POST', '/leads', { name, email, intent: 'buy', area: 'Mississauga', timeline: 'now' });
  const token = await staff('priya.nair@klyr.example');
  const ctx = await browser.newContext();
  await ctx.addCookies([{ name: 'klyr_admin', value: token, url: URLS.admin }]);
  const page = await ctx.newPage();
  await page.goto(URLS.admin + '/leads');
  const lead = page.getByRole('article', { name: `Lead from ${name}` });
  await expect(lead).toContainText('Buying · Mississauga');
  await lead.getByLabel('Note for the team').fill('Called, viewing Saturday');
  await lead.getByRole('button', { name: 'Contacted' }).click();
  await expect(lead).toContainText(/Contacted by Priya Nair/);
  await ctx.close();
});
