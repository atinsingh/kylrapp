import { lt } from 'drizzle-orm';
import type { Db } from '../db/db.module.js';
import { leads } from '../db/schema.js';

/** Leads nobody converted are removed after two years. */
export const LEAD_KEEP_DAYS = 730;

/** Run by the worker; returns how many leads were removed. */
export async function purgeOldLeads(db: Db, now = new Date()) {
  const gone = await db.delete(leads).where(lt(leads.createdAt, new Date(now.getTime() - LEAD_KEEP_DAYS * 86_400_000))).returning({ id: leads.id });
  return gone.length;
}
