import type { ReactNode } from 'react';

const css = `
.legal{max-width:760px;margin:0 auto;padding:64px 24px 96px}
.legal h1{margin:0 0 8px}
.legal h2{font-size:24px;font-weight:700;letter-spacing:-.01em;margin:40px 0 10px}
.legal p,.legal li{color:var(--ink);font-size:17px;line-height:1.65}
.legal ul{padding-left:22px;margin:8px 0}
.legal .updated{color:var(--muted);font-size:15px;margin:0 0 32px}
`;

/** The shell for the privacy and terms pages: one readable column. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="legal">
      <style>{css}</style>
      <h1 className="h1" style={{ fontSize: 'clamp(40px,5vw,60px)' }}>{title}</h1>
      <p className="updated">Last updated {updated}</p>
      {children}
    </article>
  );
}
