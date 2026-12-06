'use client';

import { useState } from 'react';
import { HST, money, SELLER_FLAT_FEE, SELLER_PERCENT_FEE, sellerNet } from '@klyr/core';

/** What a seller keeps against a traditional 2.5% listing fee, for either Klyr plan. */
export function SellerCalculator() {
  const [price, setPrice] = useState(1_100_000);
  const flat = sellerNet({ price, plan: 'flat', coop: 0.025, mortgageBalance: 0 });
  const pct = sellerNet({ price, plan: 'percent', coop: 0.025, mortgageBalance: 0 });
  const traditional = Math.round(price * 0.025 * HST);
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <label className="calc-price" style={{ color: 'var(--ink)' }}>
        <span style={{ color: 'var(--muted)' }}>Your home sells for</span>
        <strong>{money(price)}</strong>
        <input type="range" min={400_000} max={3_000_000} step={10_000} value={price} onChange={e => setPrice(Number(e.target.value))} aria-label="Sale price" />
      </label>
      <div className="sell-rows">
        <Row label="Traditional listing fee, 2.5% + HST" value={money(traditional)} muted />
        <Row label={`Klyr Self-directed, $${SELLER_FLAT_FEE} + HST`} value={money(flat.fee)} save={flat.vsTraditional} />
        <Row label={`Klyr Assisted, ${SELLER_PERCENT_FEE * 100}% + HST`} value={money(pct.fee)} save={pct.vsTraditional} />
      </div>
      <p className="note" style={{ margin: 0 }}>Listing side only. You choose what to offer the buyer’s brokerage, and the app shows your net after it, your lawyer and your mortgage.</p>
    </div>
  );
}

function Row({ label, value, save, muted }: { label: string; value: string; save?: number; muted?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '14px 0', borderTop: '1px solid var(--line)' }}>
      <span style={{ color: muted ? 'var(--muted)' : 'var(--ink)', fontWeight: muted ? 400 : 600 }}>{label}</span>
      <span style={{ textAlign: 'right' }}>
        <span style={{ fontWeight: 700, color: muted ? 'var(--muted)' : 'var(--ink)' }}>{value}</span>
        {save != null && <span style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--money)' }}>You keep {money(save)} more</span>}
      </span>
    </div>
  );
}
