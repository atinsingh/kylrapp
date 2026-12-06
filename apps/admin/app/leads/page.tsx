import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminNav } from '@/components/admin-nav';
import type { LeadList } from '@klyr/api-client';
import { LEAD_STATUSES, type LeadStatus } from '@klyr/contracts';
import { torontoWhen } from '@klyr/core';
import { phone } from '@klyr/web-kit/styles';
import { api, sessionToken } from '@klyr/web-kit/session';
import { LeadActions } from './lead-actions';

export const metadata = { title: 'Leads · Klyr Admin' };
const INTENT = { buy: 'Buying', sell: 'Selling', sell_buy: 'Selling and buying', rent: 'Renting', lease: 'Leasing out' } as const;
const TIMELINE = { now: 'ready now', '3_months': 'within 3 months', '6_months': 'within 6 months', browsing: 'just looking' } as const;
const LABEL: Record<LeadStatus, string> = { new: 'New', contacted: 'Contacted', qualified: 'Qualified', closed: 'Closed' };

/** People who asked to talk to an agent on the marketing site. Newest first; reply within one business day. */
export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  if (!(await sessionToken())) redirect('/signin');
  const wanted = (await searchParams).status;
  const status = LEAD_STATUSES.find(s => s === wanted);
  const res = await api<LeadList>(`/admin/leads${status ? `?status=${status}` : ''}`);
  if (!res.data) redirect('/signin');
  const { counts, leads } = res.data;
  const total = LEAD_STATUSES.reduce((n, s) => n + counts[s], 0);
  return (
    <main className="a-wrap">
      <AdminNav current="leads" />
      <h1 className="k-h1">Leads</h1>
      <p className="k-sub">People who asked to talk to an agent on klyr.ca. We promise a reply within one business day. Use their details only to answer the request; email marketing only where they ticked the box.</p>
      <nav className="k-tabs" aria-label="Status" style={{ alignSelf: 'flex-start' }}>
        <Link href="/leads" aria-current={!status ? 'page' : undefined}>All · {total}</Link>
        {LEAD_STATUSES.map(s => <Link key={s} href={`/leads?status=${s}`} aria-current={status === s ? 'page' : undefined}>{LABEL[s]} · {counts[s]}</Link>)}
      </nav>
      {!leads.length && <section className="k-card"><strong>No leads{status ? ` marked ${LABEL[status].toLowerCase()}` : ' yet'}</strong><span className="k-note">They appear here the moment someone sends the form on the site.</span></section>}
      {leads.map(l => (
        <article key={l.id} className="k-card" aria-label={`Lead from ${l.name}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'baseline' }}>
            <strong style={{ fontSize: 17 }}>{l.name} · {INTENT[l.intent]}{l.area ? ` · ${l.area}` : ''}</strong>
            <span className="k-note">{torontoWhen(l.createdAt)}</span>
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href={`mailto:${l.email}`}>{l.email}</a>
            {l.phone && <a href={`tel:${l.phone}`}>{phone(l.phone)}</a>}
          </div>
          <span className="k-note">
            {[l.timeline && TIMELINE[l.timeline], l.marketingConsent ? 'agreed to marketing email' : 'no marketing email', l.source && `from ${l.source}`, l.utm?.source && `via ${[l.utm.source, l.utm.campaign].filter(Boolean).join(' / ')}`].filter(Boolean).join(' · ')}
          </span>
          {l.message && <span style={{ fontSize: 15 }}>“{l.message}”</span>}
          {l.handledAt && <span className="k-note">{LABEL[l.status]} by {l.handledByName ?? 'staff'} · {torontoWhen(l.handledAt)}{l.note ? ` · ${l.note}` : ''}</span>}
          <LeadActions id={l.id} status={l.status} note={l.note ?? ''} name={l.name} />
        </article>
      ))}
    </main>
  );
}
