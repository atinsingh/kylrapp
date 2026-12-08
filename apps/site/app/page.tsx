import Link from 'next/link';
import { Check } from 'lucide-react';
import { HST, LANDLORD_FEE, money, SELLER_FLAT_FEE, SELLER_PERCENT_FEE } from '@klyr/core';
import { CashBackSlider } from '@/components/cash-back-slider';
import { CostCalculator } from '@/components/cost-calculator';
import { LeadForm } from '@/components/lead-form';
import { sectionsCss } from '@/components/sections-css';
import { LEADS_OPEN } from '@/lib/leads-open';
import { SellerCalculator } from '@/components/seller-calculator';
import { APP_URL, BROKERAGE_LINE, START } from '@/lib/links';


const ON_FEE = money(Math.round(LANDLORD_FEE * HST));
/** The worked example used across the page: a $900,000 home with 2.5% offered to the buyer's brokerage. */
const EX = { price: 900_000, commission: 22_500, low: 13_500, high: 18_000 };

export default function HomePage() {
  return (
    <>
      <style>{sectionsCss}</style>

      <section className="hero">
        <div className="wrap grid2">
          <div className="hero-copy">
            <span className="pill"><i />For home buyers in Ontario</span>
            <h1 className="h1">Buy a home.<br />Get <span className="scribble">thousands back.
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden><path d="M3 13 C 60 3, 120 17, 180 8 S 270 5, 297 12" fill="none" stroke="#FFD866" strokeWidth="7" strokeLinecap="round" /></svg>
            </span></h1>
            <p className="lead" style={{ color: 'var(--ink)' }}>
              When you buy, the seller pays your agent’s brokerage a commission. Most brokerages keep it. <strong>We send most of it to you:</strong> about {money(EX.low)} on a {money(EX.price)} home.
            </p>
            <div className="hero-ctas">
              <a href={START} className="btn">{APP_URL ? 'See homes and your cash back' : 'Talk to an agent'}</a>
              <Link href="#how" className="quiet">Wait, how?</Link>
            </div>
            <p className="note" style={{ margin: 0, fontSize: 14 }}>Free to ask. A licensed Ontario agent represents you. {BROKERAGE_LINE}.</p>
          </div>
          <div className="cheque-wrap">
            <span className="note-arrow hand" aria-hidden>drag me
              <svg viewBox="0 0 44 40"><path d="M6 4 C 10 22, 20 30, 36 32 M28 25 L37 32 L27 37" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <CashBackSlider />
          </div>
        </div>
      </section>

      <section className="section white" id="how">
        <div className="wrap grid2" style={{ alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span className="hand">no, really. Here’s how.</span>
            <h2 className="h2">The money was always there. You just never saw it.</h2>
            <p className="lead">Every home sale in Ontario has a commission built in. The seller pays it, and part goes to the brokerage that brought the buyer. That’s you.</p>
            <p className="lead">A traditional brokerage keeps all of its share. Klyr keeps a slice to pay your agent and run the app, and sends you the rest.</p>
          </div>
          <div className="split">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: 18 }}>Buyer-side commission on a {money(EX.price)} home</strong>
              <span className="price-tag" style={{ fontSize: 30 }}>{money(EX.commission)}</span>
            </div>
            <div className="split-bar">
              <div className="split-you"><span>You: {money(EX.low)} to {money(EX.high)}</span><small>60–80%, sent after closing</small></div>
              <div className="split-us"><span>Klyr</span><small>the rest</small></div>
            </div>
            <p className="note" style={{ margin: 0 }}>Example at 2.5%, which many sellers offer. Some offer more or less, so every listing in the app shows the real amount before you book a visit.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
          <h2 className="h2" style={{ maxWidth: 720 }}>Three steps. One of them is getting paid.</h2>
          <ol className="steps3" style={{ margin: 0, padding: 0 }}>
            <li><h3 className="h3">Find a place you like</h3><p>Search homes across the GTA. Each one shows its price, your monthly payment and the cash back you’d get.</p></li>
            <li><h3 className="h3">Buy it with a real agent</h3><p>Your Klyr agent books the visits, writes the offer with you and negotiates. Licensed, on your side, start to finish.</p></li>
            <li><h3 className="h3">Get your money</h3><p>After closing we send your cash back to your bank account. It’s the same amount whichever lender or lawyer you chose.</p></li>
          </ol>
        </div>
      </section>

      <section className="section white" id="buy">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 100 }}>
            <span className="hand">the other thing nobody tells you</span>
            <h2 className="h2">No surprise bills on closing day.</h2>
            <p className="lead">Land transfer tax. The lawyer. The inspection. Title insurance. Nobody adds these up for you until the week you close, and it’s often well over ten thousand dollars.</p>
            <p className="lead">We add them up on every home, before you fall for the kitchen. Then we subtract your cash back. Try it.</p>
          </div>
          <CostCalculator />
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
            <h2 className="h2">Cash back doesn’t mean you’re on your own.</h2>
            <p className="lead">You get everything a full-service brokerage does. We just built an app for the paperwork, so your agent can spend their time on you.</p>
          </div>
          <ul className="still">
            {[
              ['A licensed agent who represents you', 'A registered Ontario salesperson or broker. Not a call centre, not a chatbot.'],
              ['Visits booked in a tap', 'Pick a time. Your agent confirms it with the listing brokerage and meets you there.'],
              ['Offers you actually understand', 'Build the offer together and see what you’d pay to close at that price. Deadlines are counted for you.'],
              ['Quotes with nothing hidden', 'Compare lawyers, lenders, inspectors and insurers by what you pay. If Klyr earns a referral fee, you see it first.'],
              ['One checklist to closing', 'Deposit, conditions, lawyer, walk-through. A reminder before every deadline.'],
              ['Your paperwork in one place', 'Agreements, offers and receipts, signed and stored in Canada.'],
            ].map(([t, d]) => (
              <li key={t}><Check size={22} strokeWidth={3} aria-hidden /><div><strong>{t}</strong><span>{d}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section dark" id="catch">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
            <span className="hand" style={{ color: 'var(--hl)' }}>fair question</span>
            <h2 className="h2">“OK, so what’s the catch?”</h2>
            <p className="lead">We’d ask too. There isn’t a trick, but there are three things you should know before you sign up.</p>
          </div>
          <div className="catch">
            <div><h3 className="h3">The money comes after closing</h3><p>Not before. You still need your down payment and closing funds on the day. Your cash back lands afterwards and refills your savings.</p></div>
            <div><h3 className="h3">The amount depends on the seller</h3><p>Your cash back is a share of what the seller offers. Many offer around 2.5%; some offer less. We show the real number on every listing.</p></div>
            <div><h3 className="h3">Your lender has to know</h3><p>Lenders require cash back to be disclosed, so we tell them for you. It’s a normal part of the paperwork.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="sell">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
            <span className="hand">not buying?</span>
            <h2 className="h2">Selling or renting works the same way: you keep more.</h2>
          </div>
          <div className="also">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h3 className="h3">Selling: ${SELLER_FLAT_FEE} or {SELLER_PERCENT_FEE * 100}%, not 2.5%</h3>
              <SellerCalculator />
            </div>
            <div className="also-col" id="rent">
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <div className="price-tag">$0</div>
                <h3 className="h3">Renting a place</h3>
                <p style={{ margin: 0, color: 'var(--muted)' }}>Free for tenants. Every rental shows what it costs to move in and whether your rent increases are capped.</p>
              </div>
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <div className="price-tag">${LANDLORD_FEE}</div>
                <h3 className="h3">Leasing yours out</h3>
                <p style={{ margin: 0, color: 'var(--muted)' }}>One flat fee ({ON_FEE} with HST). Applicants side by side on the same terms, and the Ontario Standard Lease done properly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section white faq" id="faq">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, position: 'sticky', top: 100 }}>
            <h2 className="h2">Things people ask us.</h2>
            <p className="lead">Something else on your mind? Sign up and ask your agent. That’s what they’re for.</p>
          </div>
          <div>
            {[
              ['Is cash back legal in Ontario?', 'Yes. A brokerage can share its commission with its own client, as long as it’s disclosed. Yours is set out in writing before you sign with us, and we tell your lender.'],
              ['Can I use it for my down payment?', 'Not directly, because it arrives after closing. Think of it as money that comes back: it covers what you spent on land transfer tax and legal fees, or refills your savings.'],
              ['What’s the difference between 60% and 80%?', 'It depends on the plan you choose when you sign your buyer agreement. Your agent walks you through both, and the app shows your amount on every listing either way.'],
              ['Do I have to use your lender or lawyer?', 'No. Use anyone you like. Your cash back is the same. If you ask us for quotes, we rank them by what you pay.'],
              ['Is the closing cost exact?', 'It’s a careful estimate from published rates and the details on each listing, and you can change the inputs. Your lawyer confirms the final amounts before closing.'],
              ['Where do you work?', 'Ontario only, starting with the Greater Toronto Area.'],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="talk">
        <div className="wrap grid2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 100 }}>
            <span className="hand">no pressure</span>
            <h2 className="h2">Find out what’s coming back to you.</h2>
            <p className="lead">Tell us what you’re looking for. A licensed Klyr agent will reply within one business day with real numbers for your budget and area.</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['It costs nothing to ask', 'No commitment until you sign a buyer agreement', 'One reply from a person, not a drip campaign'].map(t => (
                <li key={t} style={{ display: 'flex', gap: 10 }}><Check size={20} strokeWidth={3} color="var(--money)" aria-hidden style={{ flex: 'none', marginTop: 3 }} />{t}</li>
              ))}
            </ul>
          </div>
          <LeadForm open={LEADS_OPEN} />
        </div>
      </section>
    </>
  );
}
