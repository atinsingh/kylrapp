'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

const INTENTS = [['buy', 'Buy'], ['sell', 'Sell'], ['sell_buy', 'Sell and buy'], ['rent', 'Rent'], ['lease', 'Lease out']] as const;
const TIMELINES = [['now', 'I’m ready now'], ['3_months', 'In the next 3 months'], ['6_months', 'In the next 6 months'], ['browsing', 'Just looking for now']] as const;

/**
 * "Talk to an agent": name, email and what they want. Posts to the site's own `/api/lead`, which keeps the lead
 * or passes it to the Klyr API. When the site has nowhere to keep leads yet, it says so instead.
 */
export function LeadForm({ intent: first = 'buy' }: { intent?: (typeof INTENTS)[number][0] }) {
  // Asked at runtime, so the same build works with or without somewhere to keep leads.
  const [open, setOpen] = useState(true);
  useEffect(() => { fetch('/api/lead').then(r => r.json()).then(d => setOpen(!!d.open)).catch(() => {}); }, []);
  const [intent, setIntent] = useState<(typeof INTENTS)[number][0]>(first);
  const [state, setState] = useState<'idle' | 'busy' | 'sent'>('idle');
  const [error, setError] = useState('');
  const [firstName, setFirstName] = useState('');
  const [emailed, setEmailed] = useState(false);
  // The campaign tags are on the URL someone arrived with; following a link to the form drops them, so keep them from arrival.
  const arrival = useRef<{ source?: string; medium?: string; campaign?: string }>({});
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    arrival.current = { source: q.get('utm_source') ?? undefined, medium: q.get('utm_medium') ?? undefined, campaign: q.get('utm_campaign') ?? undefined };
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget), v = (k: string) => String(f.get(k) ?? '').trim();
    const utm = arrival.current;
    setState('busy'); setError('');
    try {
      const r = await fetch('/api/lead', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: v('name'), email: v('email'), phone: v('phone') || undefined, intent, area: v('area') || undefined,
          timeline: v('timeline') || undefined, message: v('message') || undefined, marketingConsent: f.get('consent') === 'on',
          source: window.location.pathname, utm: utm.source || utm.medium || utm.campaign ? utm : undefined, website: v('website') || undefined,
        }),
      });
      if (r.status === 429) throw new Error('Too many tries. Give it a minute and send again.');
      if (r.status === 400) throw new Error('Please check your name and email, then send again.');
      if (!r.ok) throw new Error('send failed');
      setEmailed(!!(await r.json().catch(() => null))?.emailed);
      setFirstName(v('name').split(' ')[0] ?? '');
      setState('sent');
    } catch (err) {
      setState('idle');
      const m = err instanceof Error ? err.message : '';
      setError(/^(Too many|Please check)/.test(m) ? m : 'Sorry, we couldn’t send that just now. Please try again in a few minutes.');
    }
  }

  // Nowhere to keep leads yet: say so instead of showing a form that can't work.
  if (!open) {
    return (
      <div className="lf lf-done" role="status">
        <span className="hand">almost there.</span>
        <h3 className="h3">We’re not taking requests online just yet.</h3>
        <p style={{ margin: 0, color: 'var(--muted)' }}>Klyr is getting ready to open in Ontario. This form switches on the day we do.</p>
      </div>
    );
  }
  if (state === 'sent') {
    return (
      <div className="lf lf-done" role="status">
        <span className="hand" style={{ color: 'var(--money)' }}>got it{firstName ? `, ${firstName}` : ''}.</span>
        <h3 className="h3">A licensed Klyr agent will reply within one business day.</h3>
        <p style={{ margin: 0, color: 'var(--muted)' }}>{emailed ? 'We’ve emailed you a confirmation. ' : ''}No sales calls at dinner, promise.</p>
      </div>
    );
  }
  return (
    <form className="lf" onSubmit={submit} aria-label="Talk to an agent">
      <div className="lf-row">
        <span className="lf-label" id="lead-intent">I want to</span>
        <div className="seg" role="radiogroup" aria-labelledby="lead-intent">
          {INTENTS.map(([k, t]) => <button key={k} type="button" role="radio" aria-checked={intent === k} onClick={() => setIntent(k)}>{t}</button>)}
        </div>
      </div>
      <div className="lf-grid">
        <label className="lf-field"><span>Your name</span><input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
        <label className="lf-field"><span>Email</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
        <label className="lf-field"><span>Phone <small>optional</small></span><input name="phone" type="tel" maxLength={30} autoComplete="tel" /></label>
        <label className="lf-field"><span>Where? <small>optional</small></span><input name="area" maxLength={80} placeholder="Oakville, east end of Toronto…" /></label>
      </div>
      <label className="lf-field"><span>When?</span><select name="timeline" defaultValue="">
          <option value="">Not sure yet</option>
          {TIMELINES.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
        </select>
      </label>
      <label className="lf-field"><span>Anything we should know? <small>optional</small></span><textarea name="message" rows={2} maxLength={1000} /></label>
      {/* Bots fill every field; people never see this one. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
      <label className="lf-check"><input type="checkbox" name="consent" /><span>Also email me Klyr news and buying tips. Unsubscribe anytime.</span></label>
      {error && <div className="lf-error" role="alert">{error}</div>}
      <button className="btn" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : 'Talk to an agent'}</button>
      <p className="note" style={{ margin: 0 }}>We use your details only to reply to this request. Ask us to remove them anytime. <a href="/privacy">Privacy</a></p>
    </form>
  );
}
