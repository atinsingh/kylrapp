'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LEAD_STATUSES, type LeadStatus } from '@klyr/contracts';
import { errorText, klyr } from '@/lib/client';

const LABEL: Record<LeadStatus, string> = { new: 'New', contacted: 'Contacted', qualified: 'Qualified', closed: 'Closed' };

/** Move a lead along, leave a note for the next person, or remove it when the person asks. */
export function LeadActions({ id, status, note: saved, name }: { id: string; status: LeadStatus; note: string; name: string }) {
  const router = useRouter();
  const [note, setNote] = useState(saved);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function run(action: () => Promise<{ ok: boolean; error?: Parameters<typeof errorText>[0] }>) {
    setBusy(true); setError('');
    const r = await action();
    setBusy(false);
    if (!r.ok) return setError(errorText(r.error));
    router.refresh();
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label className="k-field">Note for the team<input value={note} maxLength={1000} onChange={e => setNote(e.target.value)} placeholder="Called, viewing Saturday" /></label>
      {error && <div className="k-error" role="alert">{error}</div>}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        {LEAD_STATUSES.map(s => (
          <button key={s} className="k-chip" aria-pressed={status === s} disabled={busy} onClick={() => run(() => klyr.admin.updateLead(id, s, note))}>{LABEL[s]}</button>
        ))}
        <button disabled={busy} style={{ marginLeft: 'auto', border: 0, background: 'none', color: 'var(--accent)', fontWeight: 600, fontSize: 14, minHeight: 36 }}
          onClick={() => { if (confirm(`Remove ${name}’s details for good?`)) void run(() => klyr.admin.deleteLead(id)); }}>Remove</button>
      </div>
    </div>
  );
}
