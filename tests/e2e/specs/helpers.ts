import { readFileSync } from 'node:fs';
import { API_LOG, URLS } from '../playwright.config';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export const call = async (method: string, path: string, body?: unknown, token?: string): Promise<Json> => {
  const r = await fetch(URLS.api + path, { method, headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
  return r.json().catch(() => ({}));
};

/** The latest 6-digit code emailed to `to`, read from the API's log (it prints emails in development). */
export async function codeFor(to: string): Promise<string> {
  // The code is the first 6-digit number after the "to <email>" line (it's in the subject and the body).
  const re = new RegExp(`to ${to.replace(/[.+]/g, '\\$&')}\\D{0,200}?(\\d{6})`, 'g');
  for (let i = 0; i < 50; i++) {
    const m = [...readFileSync(API_LOG, 'utf8').matchAll(re)].at(-1);
    if (m) return m[1]!;
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error(`no code emailed to ${to}`);
}

/** A new buyer, signed in through the API; returns the session token. */
export async function buyer(name = 'Sam Lee') {
  const email = `e2e.${Date.now()}.${Math.random().toString(36).slice(2, 6)}@example.com`;
  await call('POST', '/auth/signup', { legalName: name, email, plan: 'buyer', setup: { areas: ['Oakville'], firstTime: true }, acceptTerms: true, acceptPrivacy: true, recoGuideRead: true });
  return (await call('POST', '/auth/email/verify', { email, code: await codeFor(email) })).session.token as string;
}

/** A staff member signed in with a fresh authenticator (TOTP), as Klyr Admin requires. */
export async function staff(email: string) {
  const { totpAt, totpStep } = await import('../../../apps/api/src/identity/crypto.js');
  await call('POST', '/auth/email/start', { email });
  const token = (await call('POST', '/auth/email/verify', { email, code: await codeFor(email) })).session.token as string;
  const setup = await call('POST', '/auth/mfa/totp/setup', undefined, token);
  // A fresh database has no authenticator for this person yet; locally, clear it first (see tests/e2e/README).
  if (!setup.secret) throw new Error(`${email} already has an authenticator; remove it from totp_credentials and rerun`);
  await call('POST', '/auth/mfa/totp/enable', { code: totpAt(setup.secret, totpStep()) }, token);
  return token;
}
