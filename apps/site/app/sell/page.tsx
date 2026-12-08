import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { HST, money, SELLER_FLAT_FEE, SELLER_PERCENT_FEE } from '@klyr/core';
import { LeadForm } from '@/components/lead-form';
import { sectionsCss } from '@/components/sections-css';
import { SellerCalculator } from '@/components/seller-calculator';
import { LEADS_OPEN } from '@/lib/leads-open';

export const metadata: Metadata = {
  title: 'Sell your home for $999 or 1% · Klyr',
  description: `Full-service listing in Ontario for $${SELLER_FLAT_FEE} or ${SELLER_PERCENT_FEE * 100}% plus HST, not 2.5%. See what you keep before you sign.`,
  alternates: { canonical: '/sell' },
};

/** The worked example: a $1,100,000 sale against a traditional 2.5% listing side. */
const PRICE = 1_100_000;
const SAVED = Math.round(PRICE * 0.025 * HST) - Math.round(SELLER_FLAT_FEE * HST);

export default function SellPage() {
  return (
    <>
      <style>{sectionsCss}</style>

      <section className="hero">
        <div className="wrap grid2">
          <div className="hero-copy">
            <span className="pill"><i />For home sellers in Ontario</span>
            <h1 className="h1">Sell your home.<br />Keep <span className="scribble">a lot more.
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden><path d="M3 13 C 60 3, 120 17, 180 8 S 270 5, 297 12" fill="none" stroke="#FFD866" strokeWidth="7" strokeLinecap="round" /></svg>
            </span></h1>
            <p className="lead" style={{ color: 'var(--ink)' }}>
              A licensed agent prices, lists and negotiates for you, for <strong>${SELLER_FLAT_FEE} or {SELLER_PERCENT_FEE * 100}%</strong> plus HST instead of the usual 2.5%. On a {money(PRICE)} sale that’s up to <strong>{money(SAVED)}</strong> back in your pocket.
            </p>
            <div className="hero-ctas">
              <a href="#talk" className="btn">Get my home’s numbers</a>
            </div>
          </div>
          <SellerCalculator />
        </div>
      </section>

      <section className="section white">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
            <span className="hand">pick how hands-on you want to be</span>
            <h2 className="h2">Two plans. Both with a real agent.</h2>
          </div>
          <div className="also" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {([
              ['Self-directed', `$${SELLER_FLAT_FEE}`, 'You host showings and open houses. Your agent prices the home, lists it, handles every offer and sees it to closing.'],
              ['Assisted', `${SELLER_PERCENT_FEE * 100}%`, 'Your agent does all of that and runs the showings, the open houses and offer night.'],
            ] as const).map(([name, fee, d]) => (
              <div key={name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="eyebrow">{name}</span>
                <div><span className="price-tag">{fee}</span> <span style={{ color: 'var(--muted)' }}>+ HST</span></div>
                <p style={{ margin: 0, color: 'var(--muted)' }}>{d}</p>
              </div>
            ))}
          </div>
          <p className="note" style={{ margin: 0 }}>You also choose what to offer the buyer’s brokerage; it’s shown in your net before you sign the listing agreement.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <h2 className="h2" style={{ maxWidth: 720 }}>Everything a full-service brokerage does.</h2>
          <ul className="still">
            {[
              ['Your net, before you sign', 'Sale price minus our fee, the buyer’s brokerage, your lawyer and your mortgage. One number.'],
              ['Pricing from real sales', 'Your agent prices the home on what sold nearby, not on what makes you sign.'],
              ['Every offer as what you keep', 'Offers side by side, each shown as the money you walk away with, conditions and dates included.'],
              ['Selling and buying?', 'One team plans both closing dates so you’re never paying for two homes, or none.'],
              ['Paperwork in one place', 'The listing agreement, offers and amendments, signed and stored in Canada.'],
              ['A deadline nobody misses', 'Conditions, deposits and closing on one checklist, with reminders before each date.'],
            ].map(([t, d]) => (
              <li key={t}><Check size={22} strokeWidth={3} aria-hidden /><div><strong>{t}</strong><span>{d}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section white faq">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <h2 className="h2" style={{ position: 'sticky', top: 100 }}>Sellers ask us.</h2>
          <div>
            {[
              ['Is a cheaper fee a worse sale?', 'The fee pays for the agent’s time, not the sale price. Pricing, presentation and negotiation are done by a licensed agent either way. You choose how much of the showing work you take on.'],
              ['What about the buyer’s agent?', 'Buyers usually have their own agent, and the seller decides what to offer that brokerage. We show you how that choice changes your net, so you can decide with the numbers in front of you.'],
              ['Can I switch plans?', 'Before you sign the listing agreement, yes. After that, talk to your agent; the agreement sets out how changes work.'],
            ].map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="talk">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 100 }}>
            <span className="hand">no pressure</span>
            <h2 className="h2">What would you keep?</h2>
            <p className="lead">Tell us about your home. A licensed Klyr agent will reply within one business day with a price range and your net under both plans.</p>
          </div>
          <LeadForm open={LEADS_OPEN} intent="sell" />
        </div>
      </section>
    </>
  );
}
