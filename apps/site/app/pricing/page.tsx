import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { LANDLORD_FEE, SELLER_FLAT_FEE, SELLER_PERCENT_FEE } from '@klyr/core';
import { START } from '@/lib/links';

export const metadata: Metadata = { title: 'Pricing · Klyr', description: 'Buyers get 60–80% of the buyer commission back. Sellers pay $999 or 1%. Tenants pay nothing.' };

const css = `
.plans{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;align-items:stretch}
.plan{background:#fff;border:1px solid var(--line);border-radius:22px;padding:28px 24px;display:flex;flex-direction:column;gap:16px}
.plan.hi{background:var(--ink);color:#fff;border-color:var(--ink)}
.plan.hi .muted{color:rgba(255,255,255,.7)}
.plan .who{font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--brand)}
.plan.hi .who{color:var(--on-dark)}
.plan .big{font-size:46px;font-weight:800;letter-spacing:-.045em;line-height:1}
.plan ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;font-size:15px}
.plan li{display:flex;gap:8px}
.plan li svg{flex:none;margin-top:3px;color:var(--money)}
.plan.hi li svg{color:#6EE7B7}
.plan .btn{margin-top:auto}
.muted{color:var(--muted)}
@media (max-width:1060px){.plans{grid-template-columns:1fr 1fr}}
@media (max-width:620px){.plans{grid-template-columns:1fr}}
`;

const PLANS: { who: string; big: string; sub: string; items: string[]; hi?: boolean }[] = [
  { who: 'Buying', big: '60–80%', sub: 'of the buyer commission back to you', hi: true, items: ['A licensed agent who represents you', 'The closing cost on every home', 'Visits, offers and closing in one app', 'Cash back paid after closing'] },
  { who: 'Selling', big: `$${SELLER_FLAT_FEE}`, sub: `+ HST, Self-directed. Or ${SELLER_PERCENT_FEE * 100}% + HST, Assisted.`, items: ['Pricing, listing and negotiation by a licensed agent', 'Your net proceeds before you sign', 'Every offer shown as what you’d keep', 'Assisted: your agent at every showing'] },
  { who: 'Renting', big: '$0', sub: 'Klyr is paid by the landlord', items: ['Move-in cost on every rental', 'Rent-control status on every rental', 'One application, prepared by your agent'] },
  { who: 'Leasing out', big: `$${LANDLORD_FEE}`, sub: '+ HST, flat', items: ['Applicants compared on the same terms', 'The Ontario Standard Lease', 'Deposit-interest reminders every year'] },
];

export default function PricingPage() {
  return (
    <>
      <style>{css}</style>
      <section className="section" style={{ paddingTop: 72 }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 760 }}>
            <span className="eyebrow">Pricing</span>
            <h1 className="h1" style={{ fontSize: 'clamp(40px,5.4vw,68px)' }}>Simple fees. <span className="mark">No surprises.</span></h1>
            <p className="lead">Full representation by a licensed Ontario agent on every plan. The app shows what you’ll pay or keep before you sign anything.</p>
          </div>
          <div className="plans">
            {PLANS.map(p => (
              <div key={p.who} className={`plan${p.hi ? ' hi' : ''}`}>
                <span className="who">{p.who}</span>
                <div><div className="big">{p.big}</div><div className="muted" style={{ marginTop: 8, fontSize: 15 }}>{p.sub}</div></div>
                <ul>{p.items.map(i => <li key={i}><Check size={17} aria-hidden />{i}</li>)}</ul>
                <a href={START} className={`btn${p.hi ? '' : ' ghost'}`}>Get started</a>
              </div>
            ))}
          </div>
          <p className="note" style={{ margin: 0, maxWidth: '80ch' }}>
            Buyer cash back is a share of the commission the seller offers the buyer’s brokerage, so it varies by listing; each home in the app shows the exact amount. Sellers also choose what to offer the buyer’s brokerage. HST is 13% in Ontario.
          </p>
        </div>
      </section>
    </>
  );
}
