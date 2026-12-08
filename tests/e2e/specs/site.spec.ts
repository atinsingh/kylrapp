import { expect, test } from '@playwright/test';
import { INBOX_PASSWORD, URLS } from '../playwright.config';

const SITE = URLS.site;

test('every marketing page loads, with no registration claim until a RECO number is set', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const [path, heading] of [['/', /Buy a home\./], ['/sell', /Sell your home\./], ['/rent', /Renting, minus the/], ['/pricing', /Simple fees/], ['/privacy', /^Privacy$/], ['/terms', /^Terms$/]] as const) {
    await page.goto(SITE + path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await expect(page.getByText(/Registered with RECO|registered with RECO/)).toHaveCount(0);
  }
  expect(errors).toEqual([]);
  expect(await (await page.request.get(SITE + '/robots.txt')).text()).toContain('Disallow: /inbox');
  expect((await page.request.get(SITE + '/opengraph-image')).headers()['content-type']).toBe('image/png');
});

test('the cash-back slider answers for the price you pick', async ({ page }) => {
  await page.goto(SITE + '/');
  const card = page.getByLabel('Cash back calculator');
  await expect(card).toContainText('$13,500');
  await card.getByLabel('Home price').fill('1200000');
  await expect(card).toContainText('$18,000');
  await expect(card).toContainText('$24,000');
});

test('a visitor sends the form, staff see it in the inbox, download it and remove it', async ({ page, browser }) => {
  await page.goto(SITE + '/sell?utm_source=e2e&utm_campaign=launch');
  const form = page.getByRole('form', { name: 'Talk to an agent' });
  await expect(form.getByRole('radio', { name: 'Sell', exact: true })).toHaveAttribute('aria-checked', 'true');
  await form.getByLabel('Your name', { exact: true }).fill('Jordan Blake');
  await form.getByLabel('Email', { exact: true }).fill('jordan.e2e@example.com');
  await form.getByLabel(/Where/).fill('Oakville');
  await form.getByRole('button', { name: 'Talk to an agent' }).click();
  await expect(page.getByText('A licensed Klyr agent will reply within one business day.')).toBeVisible();

  // Not without the password.
  expect((await page.request.get(SITE + '/inbox')).status()).toBe(401);
  const staff = await browser.newContext({ httpCredentials: { username: 'staff', password: INBOX_PASSWORD } });
  const inbox = await staff.newPage();
  await inbox.goto(SITE + '/inbox');
  const lead = inbox.locator('article', { hasText: 'Jordan Blake' });
  await expect(lead).toContainText('Selling · Oakville');
  await expect(lead).toContainText('via e2e / launch');
  const csv = await (await inbox.request.get(SITE + '/inbox?format=csv')).text();
  expect(csv).toContain('jordan.e2e@example.com');
  inbox.on('dialog', d => d.accept());
  await lead.getByRole('button', { name: 'Remove' }).click();
  await expect(inbox.locator('article', { hasText: 'Jordan Blake' })).toHaveCount(0);
  await staff.close();
});

test('bots and other sites are turned away', async ({ request }) => {
  const lead = { name: 'Ana Costa', email: 'ana.e2e@example.com', intent: 'buy' };
  expect((await request.post(SITE + '/api/lead', { data: { ...lead, email: 'nope' } })).status()).toBe(400);
  expect((await request.post(SITE + '/api/lead', { data: lead, headers: { origin: 'https://elsewhere.example' } })).status()).toBe(403);
  const bot = await request.post(SITE + '/api/lead', { data: { ...lead, website: 'http://spam.example' } });
  expect(bot.status()).toBe(202);
});
