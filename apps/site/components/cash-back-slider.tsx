'use client';

import { useState } from 'react';
import { money } from '@klyr/core';

/** What most Ontario listings offer the buyer's brokerage; each listing in the app shows its real figure. */
const COOP = 0.025;
const USES = ['closing costs', 'the movers', 'a real couch', 'a rainy-day fund', 'the first mortgage payments', 'paint. So much paint'];

/** The hero: one slider, one answer. How much comes back to you at this price. */
export function CashBackSlider() {
  const [price, setPrice] = useState(900_000);
  const low = Math.round(price * COOP * 0.6), high = Math.round(price * COOP * 0.8);
  return (
    <div className="cheque" aria-label="Cash back calculator">
      <div className="cheque-top">
        <span>If you buy a home for</span>
        <strong>{money(price)}</strong>
      </div>
      <input type="range" min={400_000} max={2_000_000} step={10_000} value={price} onChange={e => setPrice(Number(e.target.value))} aria-label="Home price" />
      <div className="cheque-line" aria-hidden />
      <div className="cheque-out" aria-live="polite">
        <span>Klyr sends you</span>
        <div className="cheque-amt">{money(low)}<small> to </small>{money(high)}</div>
        <span className="cheque-sub">after you close, straight to your bank account</span>
      </div>
      <p className="cheque-uses">People put it toward {USES.slice(0, -1).join(', ')} and {USES.at(-1)}.</p>
      <p className="note" style={{ margin: 0 }}>60–80% of a {COOP * 100}% buyer-side commission. The exact amount is on every listing in the app.</p>
    </div>
  );
}
