import { LeadRequest } from '@klyr/contracts';
import { saveLead, storeReady } from '@/lib/lead-store';

export const dynamic = 'force-dynamic';

/** Klyr's own API, once it's hosted: leads then go there (and show in Klyr Admin) instead of the site's store. */
const API = process.env.LEADS_API_URL ?? (process.env.NODE_ENV !== 'production' && !storeReady() ? 'http://localhost:4000' : '');

/** A person sends one form; a script sends hundreds. Best effort: each server instance counts on its own. */
const hits = new Map<string, { n: number; until: number }>();
function tooMany(ip: string) {
  const now = Date.now(), h = hits.get(ip);
  if (!h || h.until < now) { hits.set(ip, { n: 1, until: now + 60_000 }); if (hits.size > 5000) hits.clear(); return false; }
  return ++h.n > 5;
}

const json = (body: unknown, status: number) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

/** Whether the form can take leads right now, so the page can show the form or say it isn't open yet. */
export function GET() {
  return json({ open: !!API || storeReady() }, 200);
}

/** The "Talk to an agent" form. Same rules as the API's `POST /leads`: validated, bots dropped quietly. */
export async function POST(req: Request) {
  // Only the site's own pages post here.
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return json({ code: 'forbidden' }, 403);
  if (tooMany(req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown')) return json({ code: 'rate_limited' }, 429);
  const raw = await req.text();
  if (raw.length > 10_000) return json({ code: 'too_large' }, 413);
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return json({ code: 'invalid' }, 400); }
  const parsed = LeadRequest.safeParse(body);
  if (!parsed.success) return json({ code: 'invalid' }, 400);
  const b = parsed.data;
  if (b.website) return json({ received: true, emailed: false }, 202);

  if (API) {
    const r = await fetch(`${API}/leads`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }).catch(() => null);
    return r?.ok ? json({ received: true, emailed: true }, 202) : json({ code: 'unavailable' }, 503);
  }
  if (!storeReady()) return json({ code: 'not_open' }, 503);
  await saveLead({
    name: b.name, email: b.email, phone: b.phone, intent: b.intent, area: b.area, timeline: b.timeline, message: b.message,
    marketingConsentAt: b.marketingConsent ? new Date().toISOString() : null, source: b.source, utm: b.utm,
  });
  return json({ received: true, emailed: false }, 202);
}
