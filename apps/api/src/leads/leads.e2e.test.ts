import { eq, like } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createDb } from '../db/client.js';
import { leads } from '../db/schema.js';
import { startApp } from '../test/harness.js';
import { people, resetStaff } from '../test/people.js';
import { purgeOldLeads } from './retention.js';

let h: Awaited<ReturnType<typeof startApp>>;
let p: ReturnType<typeof people>;
const { db, pool } = createDb();
beforeAll(async () => { h = await startApp(); p = people(h); await import('../db/seed.js'); await resetStaff(db); });
afterAll(async () => { await db.delete(leads).where(like(leads.email, '%@lead.example')); await h?.app.close(); await pool.end(); });
const OFFICER = 'priya.nair@klyr.example';
const mail = (to: string) => h.outbox.filter(m => m.to === to).at(-1);

describe('leads from the marketing site', () => {
  it('takes a lead without an account, thanks the person, and shows it in Klyr Admin', async () => {
    const email = `ana.${Date.now()}@lead.example`;
    const lead = { name: 'Ana Costa', email: email.toUpperCase(), phone: '416-555-0199', intent: 'buy', area: 'Oakville', timeline: '3_months', marketingConsent: true, source: '/', utm: { source: 'instagram' } };
    expect((await h.call('POST', '/leads', { ...lead, email: 'not-an-email' })).status).toBe(400);
    expect((await h.call('POST', '/leads', { ...lead, intent: 'invest' })).status).toBe(400);
    const made = await h.call('POST', '/leads', lead);
    expect(made.status).toBe(202);
    expect(made.body).toEqual({ received: true });
    expect(mail(email)!.subject).toBe('We got your details · Klyr');
    expect(mail(email)!.text).toMatch(/Hi Ana,[\s\S]*buying a home/);

    // The same request again within a day is not a second lead.
    await h.call('POST', '/leads', lead);
    expect(await db.select().from(leads).where(eq(leads.email, email))).toHaveLength(1);

    // Only staff see leads.
    const client = await h.signedIn(), admin = await p.staff(OFFICER);
    expect((await h.call('GET', '/admin/leads')).status).toBe(401);
    expect((await h.call('GET', '/admin/leads', undefined, client)).status).toBe(403);
    const list = (await h.call('GET', '/admin/leads?status=new', undefined, admin)).body;
    const mine = list.leads.find((l: { email: string }) => l.email === email);
    expect(mine).toMatchObject({ name: 'Ana Costa', phone: '416-555-0199', intent: 'buy', area: 'Oakville', timeline: '3_months', marketingConsent: true, source: '/', utm: { source: 'instagram' }, status: 'new' });
    expect(list.counts.new).toBeGreaterThanOrEqual(1);

    // An agent marks it contacted, with a note.
    const after = (await h.call('POST', `/admin/leads/${mine.id}`, { status: 'contacted', note: 'Called, viewing Saturday' }, admin)).body;
    expect(after.leads.find((l: { id: string }) => l.id === mine.id)).toMatchObject({ status: 'contacted', note: 'Called, viewing Saturday', handledByName: 'Priya Nair' });
    expect((await h.call('POST', `/admin/leads/${mine.id}`, { status: 'won' }, admin)).status).toBe(400);

    // Removed on request.
    expect((await h.call('DELETE', `/admin/leads/${mine.id}`, undefined, admin)).status).toBe(200);
    expect(await db.select().from(leads).where(eq(leads.email, email))).toHaveLength(0);
    expect((await h.call('DELETE', `/admin/leads/${mine.id}`, undefined, admin)).status).toBe(404);
  });

  it('drops bot submissions quietly and removes leads after two years', async () => {
    const bot = `bot.${Date.now()}@lead.example`;
    const r = await h.call('POST', '/leads', { name: 'Best SEO', email: bot, intent: 'sell', website: 'http://spam.example' });
    expect(r.status).toBe(202);
    expect(await db.select().from(leads).where(eq(leads.email, bot))).toHaveLength(0);
    expect(mail(bot)).toBeUndefined();

    const old = `old.${Date.now()}@lead.example`;
    await h.call('POST', '/leads', { name: 'Old Lead', email: old, intent: 'rent' });
    await db.update(leads).set({ createdAt: new Date(Date.now() - 731 * 86_400_000) }).where(eq(leads.email, old));
    expect(await purgeOldLeads(db)).toBeGreaterThanOrEqual(1);
    expect(await db.select().from(leads).where(eq(leads.email, old))).toHaveLength(0);
  });
});
