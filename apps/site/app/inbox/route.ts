import { timingSafeEqual } from 'node:crypto';
import { readLeads, removeLead, storeReady, type StoredLead } from '@/lib/lead-store';

/**
 * The leads the site is holding, for staff: a plain page behind a password (`LEADS_INBOX_PASSWORD`; any user name).
 * It exists only until Klyr's API is hosted, when leads move to Klyr Admin. Without a password set, there is no page.
 */
export const dynamic = 'force-dynamic';

const INTENT = { buy: 'Buying', sell: 'Selling', sell_buy: 'Selling and buying', rent: 'Renting', lease: 'Leasing out' } as const;
const TIMELINE: Record<string, string> = { now: 'ready now', '3_months': 'within 3 months', '6_months': 'within 6 months', browsing: 'just looking' };
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const when = (iso: string) => new Date(iso).toLocaleString('en-CA', { timeZone: 'America/Toronto', dateStyle: 'medium', timeStyle: 'short' });
const headers = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };

function allowed(req: Request) {
  const want = process.env.LEADS_INBOX_PASSWORD;
  if (!want || !storeReady()) return 'off' as const;
  const [scheme, value] = (req.headers.get('authorization') ?? '').split(' ');
  if (scheme !== 'Basic' || !value) return 'ask' as const;
  const given = Buffer.from(Buffer.from(value, 'base64').toString().split(':').slice(1).join(':')), expect = Buffer.from(want);
  return given.length === expect.length && timingSafeEqual(given, expect) ? 'yes' as const : 'ask' as const;
}
const gate = (a: 'off' | 'ask') => a === 'off'
  ? new Response('Not found', { status: 404, headers })
  : new Response('Sign in to see leads.', { status: 401, headers: { ...headers, 'www-authenticate': 'Basic realm="Klyr leads", charset="UTF-8"' } });

const csvCell = (v: unknown) => { const s = String(v ?? ''); return /[",\n]/.test(s) || /^[=+\-@]/.test(s) ? `"${(/^[=+\-@]/.test(s) ? "'" : '') + s.replace(/"/g, '""')}"` : s; };
function csv(leads: StoredLead[]) {
  const rows = [['Received', 'Name', 'Email', 'Phone', 'Wants', 'Area', 'When', 'Message', 'Marketing email', 'Page', 'Campaign source', 'Campaign']];
  for (const l of leads) rows.push([when(l.receivedAt), l.name, l.email, l.phone ?? '', INTENT[l.intent], l.area ?? '', TIMELINE[l.timeline ?? ''] ?? '', l.message ?? '', l.marketingConsentAt ? 'yes' : 'no', l.source ?? '', l.utm?.source ?? '', l.utm?.campaign ?? '']);
  return rows.map(r => r.map(csvCell).join(',')).join('\r\n');
}

export async function GET(req: Request) {
  const a = allowed(req);
  if (a !== 'yes') return gate(a);
  const leads = await readLeads();
  if (new URL(req.url).searchParams.get('format') === 'csv') {
    return new Response(csv(leads), { headers: { ...headers, 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="klyr-leads-${new Date().toISOString().slice(0, 10)}.csv"` } });
  }
  const cards = leads.map(l => `<article>
  <header><strong>${esc(l.name)} · ${INTENT[l.intent]}${l.area ? ` · ${esc(l.area)}` : ''}</strong><time>${esc(when(l.receivedAt))}</time></header>
  <p><a href="mailto:${esc(l.email)}">${esc(l.email)}</a>${l.phone ? ` &nbsp; <a href="tel:${esc(l.phone)}">${esc(l.phone)}</a>` : ''}</p>
  <p class="meta">${[TIMELINE[l.timeline ?? ''], l.marketingConsentAt ? 'agreed to marketing email' : 'no marketing email', l.source && `from ${esc(l.source)}`, l.utm?.source && `via ${esc([l.utm.source, l.utm.campaign].filter(Boolean).join(' / '))}`].filter(Boolean).join(' · ')}</p>
  ${l.message ? `<p>“${esc(l.message)}”</p>` : ''}
  <form method="post" onsubmit="return confirm('Remove this person’s details for good?')"><input type="hidden" name="path" value="${esc(l.path)}"><button>Remove</button></form>
</article>`).join('\n');
  const html = `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Leads · Klyr</title>
<style>body{margin:0;background:#F6F5F1;color:#0B1220;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:820px;margin:0 auto;padding:32px 20px 64px}h1{font-size:32px;letter-spacing:-.02em;margin:0 0 4px}
.sub{color:#4A5263;margin:0 0 20px}article{background:#fff;border:1px solid #E7E5DF;border-radius:14px;padding:16px 20px;margin-bottom:12px}header{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
time,.meta{color:#4A5263;font-size:14px}p{margin:6px 0}a{color:#2350F0}button{border:0;background:none;color:#C8281E;font:inherit;font-weight:600;font-size:14px;padding:6px 0;cursor:pointer}
.csv{display:inline-block;background:#2350F0;color:#fff;border-radius:10px;padding:9px 16px;font-weight:600;text-decoration:none}</style></head><body><main>
<h1>Leads</h1><p class="sub">${leads.length} from the website, newest first. Use these details only to answer the request; email marketing only where they agreed. Kept for two years.</p>
<p><a class="csv" href="?format=csv">Download as a spreadsheet</a></p>
${cards || '<article><strong>No leads yet</strong><p class="meta">They appear here the moment someone sends the form.</p></article>'}
</main></body></html>`;
  return new Response(html, { headers: { ...headers, 'content-type': 'text/html; charset=utf-8', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'" } });
}

/** Remove one lead (the person asked, or it's spam). */
export async function POST(req: Request) {
  const a = allowed(req);
  if (a !== 'yes') return gate(a);
  // The browser sends the password by itself, so make sure the button was pressed on this page.
  const origin = req.headers.get('origin');
  if (!origin || new URL(origin).host !== req.headers.get('host')) return new Response('Forbidden', { status: 403, headers });
  const p = String((await req.formData()).get('path') ?? '');
  try { await removeLead(p); } catch { return new Response('Bad request', { status: 400, headers }); }
  return new Response(null, { status: 303, headers: { ...headers, location: new URL(req.url).pathname } });
}
