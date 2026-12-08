import { randomUUID } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { del, get, list, put } from '@vercel/blob';
import type { LeadIntent } from '@klyr/contracts';

/** A lead as the site keeps it until Klyr's own API is hosted: one private JSON file each. */
export interface StoredLead {
  id: string; receivedAt: string; name: string; email: string; phone?: string; intent: LeadIntent; area?: string;
  timeline?: string; message?: string; marketingConsentAt: string | null; source?: string;
  utm?: { source?: string; medium?: string; campaign?: string };
}
export type NewLead = Omit<StoredLead, 'id' | 'receivedAt'>;

/** Leads nobody followed up are removed after two years, the same rule as the API. */
const KEEP_MS = 730 * 86_400_000;
const PREFIX = 'leads/';
/** Local development and tests: a folder instead of the Vercel store. */
const DIR = process.env.LEADS_DIR;

export const storeReady = () => !!(DIR || process.env.BLOB_READ_WRITE_TOKEN);

export async function saveLead(lead: NewLead): Promise<StoredLead> {
  const now = new Date(), id = randomUUID();
  const full: StoredLead = { id, receivedAt: now.toISOString(), ...lead };
  // Newest-first when sorted by name: the timestamp leads the file name.
  const name = `${PREFIX}${now.toISOString().replace(/[:.]/g, '-')}-${id}.json`, body = JSON.stringify(full, null, 2);
  if (DIR) { await mkdir(path.join(DIR, PREFIX), { recursive: true }); await writeFile(path.join(DIR, name), body); }
  else await put(name, body, { access: 'private', contentType: 'application/json', addRandomSuffix: false });
  return full;
}

/** Every stored lead, newest first, with the path used to remove it. Leads past two years are deleted on the way. */
export async function readLeads(): Promise<(StoredLead & { path: string })[]> {
  const paths = DIR
    ? (await readdir(path.join(DIR, PREFIX)).catch(() => [])).map(f => PREFIX + f)
    : (await list({ prefix: PREFIX, limit: 1000 })).blobs.map(b => b.pathname);
  const out: (StoredLead & { path: string })[] = [];
  for (const p of paths.filter(p => p.endsWith('.json')).sort().reverse().slice(0, 500)) {
    const text = DIR ? await readFile(path.join(DIR, p), 'utf8') : await get(p, { access: 'private' }).then(r => (r?.statusCode === 200 ? new Response(r.stream).text() : ''));
    if (!text) continue;
    const lead = JSON.parse(text) as StoredLead;
    if (Date.now() - new Date(lead.receivedAt).getTime() > KEEP_MS) { await removeLead(p); continue; }
    out.push({ ...lead, path: p });
  }
  return out;
}

export async function removeLead(p: string) {
  if (!p.startsWith(PREFIX) || p.includes('..') || !p.endsWith('.json')) throw new Error('bad path');
  if (DIR) await rm(path.join(DIR, p), { force: true }); else await del(p);
}
