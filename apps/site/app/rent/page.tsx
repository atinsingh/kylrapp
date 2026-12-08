import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { HST, LANDLORD_FEE, money, RENT_GUIDELINE } from '@klyr/core';
import { LeadForm } from '@/components/lead-form';
import { sectionsCss } from '@/components/sections-css';
import { LEADS_OPEN } from '@/lib/leads-open';

export const metadata: Metadata = {
  title: 'Rent or lease out a home in Ontario · Klyr',
  description: `Free for tenants: the move-in cost and rent-control status on every rental. Landlords: one flat fee of $${LANDLORD_FEE} plus HST.`,
  alternates: { canonical: '/rent' },
};

export default function RentPage() {
  return (
    <>
      <style>{sectionsCss}</style>

      <section className="hero">
        <div className="wrap grid2">
          <div className="hero-copy">
            <span className="pill"><i />For tenants and landlords in Ontario</span>
            <h1 className="h1">Renting, minus the <span className="scribble">surprises.
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden><path d="M3 13 C 60 3, 120 17, 180 8 S 270 5, 297 12" fill="none" stroke="#FFD866" strokeWidth="7" strokeLinecap="round" /></svg>
            </span></h1>
            <p className="lead" style={{ color: 'var(--ink)' }}>
              Tenants pay us nothing and see what a place costs to move into, and whether the rent can jump next year, before applying. Landlords pay one flat fee and compare every applicant on the same terms.
            </p>
            <div className="hero-ctas">
              <a href="#talk" className="btn">Talk to an agent</a>
            </div>
          </div>
          <div className="split" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <strong style={{ fontSize: 18 }}>A $2,800/month apartment, before you apply</strong>
            <div className="calc-rows" style={{ color: 'var(--ink)' }}>
              {[['First month', money(2800)], ['Last month’s rent deposit', money(2800)], ['Klyr’s fee to you', '$0']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: '1px dashed var(--sep)' }}><span>{k}</span><strong>{v}</strong></div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', borderTop: '2px solid var(--ink)', fontSize: 18 }}><strong>To move in</strong><strong style={{ color: 'var(--money)' }}>{money(5600)}</strong></div>
            </div>
            <p className="note" style={{ margin: 0 }}>Rent-controlled? The listing says. If the unit was first lived in before November 15, 2018, increases are capped by Ontario’s guideline ({RENT_GUIDELINE.pct}% for {RENT_GUIDELINE.year}).</p>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div className="also" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'stretch' }}>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="eyebrow">Renting a place</span>
              <div className="price-tag">$0</div>
              <ul className="still" style={{ gridTemplateColumns: '1fr' }}>
                {[
                  ['Move-in cost on every listing', 'First month and last month’s deposit, the only deposit Ontario allows.'],
                  ['Rent control, spelled out', 'Whether increases are capped, from the date the unit was first lived in.'],
                  ['One application, done properly', 'Your agent prepares it and presents it. You never pay us; the landlord does.'],
                ].map(([t, d]) => <li key={t}><Check size={22} strokeWidth={3} aria-hidden /><div><strong>{t}</strong><span>{d}</span></div></li>)}
              </ul>
            </div>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="eyebrow">Leasing yours out</span>
              <div><span className="price-tag">${LANDLORD_FEE}</span> <span style={{ color: 'var(--muted)' }}>+ HST, {money(Math.round(LANDLORD_FEE * HST))} in total</span></div>
              <ul className="still" style={{ gridTemplateColumns: '1fr' }}>
                {[
                  ['Your first year, after fees', 'See the rent you keep before you list, including what you offer a tenant’s agent.'],
                  ['Applicants on the same terms', 'Every application side by side, compared fairly on what the law lets you ask.'],
                  ['The Ontario Standard Lease', 'Filled in and signed properly, with a reminder each year for deposit interest.'],
                ].map(([t, d]) => <li key={t}><Check size={22} strokeWidth={3} aria-hidden /><div><strong>{t}</strong><span>{d}</span></div></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="talk">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 100 }}>
            <span className="hand">no pressure</span>
            <h2 className="h2">Looking, or leasing out?</h2>
            <p className="lead">Tell us which, and where. A licensed Klyr agent will reply within one business day.</p>
          </div>
          <LeadForm open={LEADS_OPEN} intent="rent" />
        </div>
      </section>
    </>
  );
}
