import Link from 'next/link';
import { Check } from 'lucide-react';
import { HST, LANDLORD_FEE, money, SELLER_FLAT_FEE, SELLER_PERCENT_FEE } from '@klyr/core';
import { CashBackSlider } from '@/components/cash-back-slider';
import { CostCalculator } from '@/components/cost-calculator';
import { LeadForm } from '@/components/lead-form';
import { SellerCalculator } from '@/components/seller-calculator';
import { APP_URL, START } from '@/lib/links';

const css = `
.hero{position:relative;padding:56px 0 96px;overflow:hidden}
.hero .grid2{grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}
.hero-copy{display:flex;flex-direction:column;gap:26px}
.pill{align-self:flex-start;background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 14px 7px 10px;font-size:14px;font-weight:600;display:inline-flex;gap:8px;align-items:center}
.pill i{width:8px;height:8px;border-radius:50%;background:var(--money);display:block}
.scribble{position:relative;white-space:nowrap;color:var(--money)}
.scribble svg{position:absolute;left:-2%;right:-2%;bottom:-.16em;width:104%;height:.3em;overflow:visible}
.hero-ctas{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.hero-ctas .quiet{font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px;text-decoration-color:var(--hl)}
.cheque-wrap{position:relative;padding:18px 0 0 18px}
.cheque-wrap::before{content:"";position:absolute;inset:36px -14px -16px 34px;background:var(--hl);border-radius:26px;transform:rotate(3deg)}
.cheque{position:relative;background:#fff;border:1.5px solid var(--ink);border-radius:22px;padding:28px 28px 22px;display:flex;flex-direction:column;gap:16px;transform:rotate(-1.2deg);box-shadow:6px 8px 0 var(--ink)}
.cheque-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;color:var(--muted);font-size:16px}
.cheque-top strong{font:800 30px/1 'Bricolage Grotesque',Inter,sans-serif;letter-spacing:-.02em;color:var(--ink)}
.cheque input{width:100%;accent-color:var(--brand);height:30px;margin:0}
.cheque-line{border-top:2px dashed var(--sep)}
.cheque-out{display:flex;flex-direction:column;gap:2px;color:var(--muted)}
.cheque-amt{white-space:nowrap;font:800 clamp(28px,3.3vw,42px)/1.05 'Bricolage Grotesque',Inter,sans-serif;letter-spacing:-.035em;color:var(--money);font-variant-numeric:tabular-nums}
.cheque-amt small{font-size:.45em;font-weight:600;color:var(--muted);letter-spacing:0}
.cheque-sub{font-size:15px}
.cheque-uses{margin:0;font-size:15px;color:var(--ink);background:var(--paper);border-radius:12px;padding:12px 14px}
.note-arrow{position:absolute;right:8px;top:-34px;display:flex;align-items:flex-end;gap:6px;transform:rotate(4deg)}
.note-arrow svg{width:44px;height:40px;margin-bottom:-22px}
.split{background:#fff;border:1.5px solid var(--ink);border-radius:22px;padding:28px;box-shadow:6px 8px 0 var(--ink)}
.split-bar{display:flex;height:76px;border-radius:14px;overflow:hidden;margin:14px 0 10px;font-weight:700}
.split-you{flex:7;background:var(--money);color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 18px}
.split-us{flex:3;background:var(--well);color:var(--ink);display:flex;flex-direction:column;justify-content:center;padding:0 14px}
.split-bar small{font-weight:500;font-size:13px;opacity:.85}
.steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;counter-reset:n}
.steps3 li{list-style:none;counter-increment:n;display:flex;flex-direction:column;gap:8px}
.steps3 li::before{content:counter(n);font:800 54px/1 'Bricolage Grotesque',Inter,sans-serif;color:var(--hl);-webkit-text-stroke:1.5px var(--ink)}
.steps3 p{margin:0;color:var(--muted)}
.calc{position:relative;background:#fff;border:1.5px solid var(--ink);border-radius:24px;padding:10px;box-shadow:6px 8px 0 var(--ink)}
.calc-in{padding:18px 18px 14px;display:flex;flex-direction:column;gap:16px}
.calc-price{display:flex;flex-direction:column;gap:2px;font-size:14px;color:var(--muted)}
.calc-price strong{font:800 32px/1.1 'Bricolage Grotesque',Inter,sans-serif;letter-spacing:-.02em;color:var(--ink)}
.calc-price input{width:100%;accent-color:var(--brand);margin-top:8px;height:28px}
.calc-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}
.seg-row{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:var(--muted)}
.seg{display:flex;background:var(--well);border-radius:10px;padding:3px;gap:2px}
.seg button{flex:1;border:0;background:none;border-radius:8px;min-height:34px;font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;white-space:nowrap;padding:0 6px}
.seg button[aria-checked=true]{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(11,18,32,.14)}
.calc-out{background:var(--ink);color:#fff;border-radius:16px;padding:22px 22px 18px}
.calc-k{font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:rgba(255,255,255,.66)}
.calc-big{font:800 52px/1.05 'Bricolage Grotesque',Inter,sans-serif;letter-spacing:-.035em;margin:2px 0 12px}
.calc-rows{list-style:none;margin:0;padding:0;font-size:14px}
.calc-rows li{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px dashed rgba(255,255,255,.22);color:rgba(255,255,255,.8)}
.calc-rows li span:last-child{font-variant-numeric:tabular-nums;color:#fff;font-weight:600;white-space:nowrap}
.calc-rows .calc-back span{color:#6EE7B7!important;font-weight:600}
.calc-vs{margin-top:12px;font-size:13px;color:rgba(255,255,255,.6)}
.still{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 40px}
.still li{display:flex;gap:14px;padding:18px 0;border-top:1px solid var(--line)}
.still svg{flex:none;margin-top:4px;color:var(--money)}
.still strong{display:block;font-size:18px}
.still span{color:var(--muted);font-size:16px}
.catch{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.catch>div{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:26px;display:flex;flex-direction:column;gap:10px}
.catch p{margin:0;color:rgba(255,255,255,.74);font-size:16px}
.also{display:grid;grid-template-columns:1.25fr 1fr;gap:20px;align-items:stretch}
.also-col{display:flex;flex-direction:column;gap:20px}
.price-tag{font:800 44px/1 'Bricolage Grotesque',Inter,sans-serif;letter-spacing:-.03em}
.faq details{border-top:1px solid var(--line);padding:22px 0}
.faq details:last-child{border-bottom:1px solid var(--line)}
.faq summary{font-size:19px;font-weight:600;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:24px;font-weight:400;color:var(--brand);line-height:1}
.faq details[open] summary::after{content:"−"}
.faq p{color:var(--muted);margin:12px 0 0;max-width:70ch}
.lf{background:#fff;border:1.5px solid var(--ink);border-radius:24px;padding:28px;box-shadow:6px 8px 0 var(--ink);display:flex;flex-direction:column;gap:16px;position:relative}
.lf-done{gap:10px;padding:40px 28px}
.lf-row{display:flex;flex-direction:column;gap:8px}
.lf-label,.lf-field{font-size:14px;font-weight:600;color:var(--ink)}
.lf .seg{flex-wrap:wrap}
.lf .seg button{min-height:40px;font-size:14px;flex:1 0 auto;padding:0 12px}
.lf .seg button[aria-checked=true]{background:var(--brand);color:#fff;box-shadow:none}
.lf-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.lf-field{display:flex;flex-direction:column;gap:6px}
.lf-field>span{display:flex;gap:6px;align-items:baseline}
.lf-field small{font-weight:400;color:var(--faint)}
.lf-field input,.lf-field select,.lf-field textarea{font:inherit;font-weight:400;font-size:16px;min-height:48px;border-radius:12px;border:1px solid var(--sep);background:#fff;padding:0 14px;color:var(--ink);width:100%}
.lf-field textarea{padding:12px 14px;resize:vertical}
.lf-field input:focus,.lf-field select:focus,.lf-field textarea:focus{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px rgba(35,80,240,.22)}
.lf-check{display:flex;gap:10px;align-items:flex-start;font-size:15px;color:var(--muted)}
.lf-check input{width:18px;height:18px;margin-top:3px;accent-color:var(--brand);flex:none}
.lf-error{background:#FDECEA;color:#C8281E;border-radius:12px;padding:12px 14px;font-size:15px;font-weight:500}
.lf .btn[disabled]{opacity:.6;cursor:default}
@media (max-width:960px){.hero .grid2{grid-template-columns:1fr}.steps3,.catch,.also,.still{grid-template-columns:1fr}.note-arrow{display:none}}
@media (max-width:560px){.hero{padding:32px 0 64px}.calc-opts{grid-template-columns:1fr}.calc-big{font-size:42px}.lf{padding:22px 18px}.lf-grid{grid-template-columns:1fr}.cheque{padding:22px 20px 18px}.cheque-wrap{padding:8px 0 0}.cheque-wrap::before{inset:24px -6px -12px 14px}}
`;

/** Whether the contact form has somewhere to send leads: Klyr's API, or the site's own store. Read at build time. */
const LEADS_OPEN = process.env.NODE_ENV !== 'production' || !!(process.env.LEADS_API_URL || process.env.BLOB_READ_WRITE_TOKEN || process.env.LEADS_DIR);
const ON_FEE = money(Math.round(LANDLORD_FEE * HST));
/** The worked example used across the page: a $900,000 home with 2.5% offered to the buyer's brokerage. */
const EX = { price: 900_000, commission: 22_500, low: 13_500, high: 18_000 };

export default function HomePage() {
  return (
    <>
      <style>{css}</style>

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
            <p className="note" style={{ margin: 0, fontSize: 14 }}>Free to join. A licensed Ontario agent represents you. Klyr Realty Inc., Brokerage is registered with RECO.</p>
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
