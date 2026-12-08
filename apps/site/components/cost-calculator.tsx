'use client';

import { useState } from 'react';
import { buyerEstimate, money, type PropertyType } from '@klyr/core';

/** The commission most listings offer the buyer's brokerage; every listing in the app shows its real figure. */
const COOP = 0.025;

/** Hero calculator: the closing cost on a home at any price, with the same engine the app uses on every listing. */
export function CostCalculator() {
  const [price, setPrice] = useState(899_000);
  const [toronto, setToronto] = useState(true);
  const [type, setType] = useState<PropertyType>('House');
  const [firstTime, setFirstTime] = useState(true);
  const [plan, setPlan] = useState(60);
  const e = buyerEstimate({ price, city: toronto ? 'Toronto' : 'Oakville', type, coop: COOP, tax: 0 }, { plan, firstTime });
  const ltt = e.ltt.total;
  const rows: [string, number][] = [
    [`Land transfer tax${firstTime ? ', after first-time refunds' : ''}`, ltt],
    ['Lawyer, with HST and disbursements', e.lawyer],
    [type === 'Condo' ? 'Status certificate' : 'Home inspection', type === 'Condo' ? e.statusCertificate : e.inspection],
    ['Title insurance and adjustments', e.title + e.adjustments],
  ];
  return (
    <div className="calc" aria-label="Closing cost calculator">
      <div className="calc-in">
        <label className="calc-price">
          <span>Home price</span>
          <strong>{money(price)}</strong>
          <input type="range" min={400_000} max={2_500_000} step={5_000} value={price} onChange={ev => setPrice(Number(ev.target.value))} aria-label="Home price" />
        </label>
        <div className="calc-opts">
          <Seg label="Where" value={toronto ? 'to' : 'on'} onChange={v => setToronto(v === 'to')} options={[['to', 'Toronto'], ['on', 'Elsewhere in Ontario']]} />
          <Seg label="Home" value={type} onChange={v => setType(v as PropertyType)} options={[['House', 'House'], ['Townhouse', 'Town'], ['Condo', 'Condo']]} />
          <Seg label="First home?" value={firstTime ? 'y' : 'n'} onChange={v => setFirstTime(v === 'y')} options={[['y', 'Yes'], ['n', 'No']]} />
          <Seg label="Cash back" value={String(plan)} onChange={v => setPlan(Number(v))} options={[['60', '60%'], ['80', '80%']]} />
        </div>
      </div>
      <div className="calc-out" aria-live="polite">
        <div className="calc-k">{e.allIn < 0 ? 'You get back at closing' : 'Your cost to close'}</div>
        <div className="calc-big">{money(Math.abs(e.allIn))}</div>
        <ul className="calc-rows">
          {rows.map(([k, v]) => <li key={k}><span>{k}</span><span>{money(v)}</span></li>)}
          <li className="calc-back"><span>Klyr cash back, {plan}% of the buyer commission</span><span>−{money(e.cashBack)}</span></li>
        </ul>
        <div className="calc-vs">Without Klyr: <s>{money(e.costs)}</s> · you save {money(e.cashBack)}</div>
      </div>
      <p className="note" style={{ margin: '12px 4px 0' }}>Assumes the seller offers {COOP * 100}% to the buyer’s brokerage. Every home in the app shows its real figure and your own inputs. Down payment not included.</p>
    </div>
  );
}

function Seg({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <div className="seg-row">
      <span>{label}</span>
      <div className="seg" role="radiogroup" aria-label={label}>
        {options.map(([v, t]) => <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}>{t}</button>)}
      </div>
    </div>
  );
}
