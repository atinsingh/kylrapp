import { expect, test } from '@playwright/test';
import { URLS } from '../playwright.config';
import { buyer } from './helpers';

test('a buyer sees prices first, the closing cost labelled, and the down payment on the listing', async ({ browser }) => {
  const token = await buyer();
  const ctx = await browser.newContext();
  await ctx.addCookies([{ name: 'klyr_session', value: token, url: URLS.web }]);
  const page = await ctx.newPage();
  await page.goto(URLS.web + '/');
  const card = page.locator('.k-home', { hasText: '250 Queens Quay W' });
  await expect(card.locator('.k-home-price')).toHaveText('$689,000');
  await expect(card.locator('.k-closing')).toContainText(/to close after \$[\d,]+ cash back/);
  await card.getByRole('link', { name: /250 Queens Quay/ }).first().click();
  await expect(page.locator('.k-panel')).toContainText('Closing costs after cash back');
  await expect(page.locator('.k-panel')).toContainText(/plus your \$[\d,]+ down payment/);
  await ctx.close();
});

test('on a phone the web app has a tab bar, a More menu and folded filters', async ({ browser }) => {
  const token = await buyer();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addCookies([{ name: 'klyr_session', value: token, url: URLS.web }]);
  const page = await ctx.newPage();
  await page.goto(URLS.web + '/');
  const tabs = page.locator('.k-tabbar');
  await expect(tabs.getByRole('link', { name: 'Saved' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Filters/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Mississauga' })).toBeHidden();
  await tabs.getByText('More').click();
  await tabs.getByRole('link', { name: 'Sell' }).click();
  await expect(page).toHaveURL(/\/sell$/);
  await ctx.close();
});
