import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Bricolage_Grotesque, Caveat, Inter } from 'next/font/google';
import { color } from '@klyr/tokens';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SITE_URL } from '@/lib/links';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Klyr · Buy a home in Ontario, get thousands back',
  description: 'Klyr is an Ontario real estate brokerage that sends buyers 60–80% of the buyer commission after closing, shows the full cost to close on every home, and lists homes for $999 or 1%.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Buy a home. Get thousands back.', description: 'A licensed Ontario agent, and 60–80% of the buyer commission back to you after closing.', type: 'website', locale: 'en_CA', siteName: 'Klyr' },
  twitter: { card: 'summary_large_image' },
};
/** Fonts are bundled with the site at build time, so visitors' browsers never contact Google. */
const body = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-body', display: 'swap' });
const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--f-display', display: 'swap' });
const hand = Caveat({ subsets: ['latin'], weight: ['600', '700'], variable: '--f-hand', display: 'swap' });

export const viewport = { themeColor: color.surfaceGrouped };

const css = `
:root{--brand:${color.brand};--brand-ink:${color.brandInk};--tint:${color.brandTint};--on-dark:${color.brandOnDark};--ink:${color.text};--muted:${color.textSecondary};--faint:${color.textTertiary};--paper:${color.surfaceGrouped};--well:${color.canvas};--line:${color.line};--sep:${color.separator};--money:${color.money};--money-tint:${color.moneyTint};--hl:${color.highlight}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:80px}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.55 var(--f-body),system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;font-feature-settings:"cv11","ss01"}
a{color:var(--brand);text-decoration:none}
a:hover{text-decoration:underline}
:focus-visible{outline:none;box-shadow:0 0 0 4px rgba(35,80,240,.32);border-radius:8px}
button,input,select{font:inherit;color:inherit}
img{max-width:100%;display:block}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.hand{font-family:var(--f-hand),'Bradley Hand',cursive;font-weight:700;font-size:26px;line-height:1.1;color:var(--brand)}
.eyebrow{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--brand)}
.h1,.h2,.h3,.brand{font-family:var(--f-display),var(--f-body),system-ui,sans-serif}
.h1{font-size:clamp(46px,7vw,92px);font-weight:800;letter-spacing:-.04em;line-height:.94;margin:0;text-wrap:balance}
.h2{font-size:clamp(32px,4.4vw,56px);font-weight:800;letter-spacing:-.03em;line-height:1.02;margin:0;text-wrap:balance}
.h3{font-size:22px;font-weight:700;letter-spacing:-.015em;line-height:1.25;margin:0}
.lead{font-size:clamp(18px,1.6vw,21px);line-height:1.5;color:var(--muted);margin:0;max-width:56ch;text-wrap:pretty}
.mark{background:linear-gradient(transparent 62%,var(--hl) 62%,var(--hl) 92%,transparent 92%);padding:0 .04em}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 26px;border-radius:14px;background:var(--brand);color:#fff;font-weight:600;font-size:16px;border:0;cursor:pointer;transition:background .15s,transform .15s;text-decoration:none!important}
.btn:hover{background:var(--brand-ink)}
.btn:active{transform:scale(.98)}
.btn.ghost{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--sep)}
.btn.ghost:hover{background:var(--well)}
.btn.small{min-height:40px;padding:0 16px;border-radius:11px;font-size:15px}
.section{padding:112px 0}
.section.white{background:#fff}
.section.dark{background:var(--ink);color:#fff}
.section.dark .lead{color:rgba(255,255,255,.72)}
.section.dark .hand{font-family:var(--f-hand),'Bradley Hand',cursive;font-weight:700;font-size:26px;line-height:1.1;color:var(--brand)}
.eyebrow{color:var(--on-dark)}
.card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px}
.grid3{display:grid;gap:20px;grid-template-columns:repeat(3,1fr)}
.grid2{display:grid;gap:56px;grid-template-columns:1fr 1fr;align-items:center}
.icon{flex:none;width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:var(--tint);color:var(--brand)}
.note{font-size:13px;line-height:1.5;color:var(--faint)}
@media (max-width:960px){.grid3{grid-template-columns:1fr}.grid2{grid-template-columns:1fr;gap:40px}.section{padding:80px 0}}
@media (max-width:560px){.wrap{padding:0 20px}.section{padding:64px 0}.btn{width:100%}}
/* Header */
.hdr{position:sticky;top:0;z-index:30;background:rgba(246,245,241,.86);backdrop-filter:saturate(1.8) blur(18px);border-bottom:1px solid transparent;transition:border-color .2s}
.hdr-in{display:flex;align-items:center;gap:28px;height:68px}
.brand{display:flex;align-items:center;gap:9px;font-size:22px;font-weight:800;letter-spacing:-.03em;color:var(--ink)!important;text-decoration:none!important}
.nav{display:flex;gap:26px;margin-right:auto}
.nav a{color:var(--muted);font-size:15px;font-weight:500}
.nav a:hover{color:var(--ink);text-decoration:none}
.hdr-cta{display:flex;align-items:center;gap:16px}
.hdr-cta .signin{color:var(--ink);font-weight:600;font-size:15px}
@media (max-width:860px){.nav{display:none}.hdr-in{justify-content:space-between}.hdr-cta .signin{display:none}}
/* Footer */
.ftr{background:var(--ink);color:rgba(255,255,255,.72);padding:64px 0 40px;font-size:14px}
.ftr a{color:#fff}
.ftr-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:32px}
.ftr h4{color:#fff;font-size:13px;letter-spacing:.06em;text-transform:uppercase;margin:0 0 12px}
.ftr ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.ftr-legal{border-top:1px solid rgba(255,255,255,.12);margin-top:48px;padding-top:24px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.6)}
@media (max-width:760px){.ftr-grid{grid-template-columns:1fr 1fr}}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA" className={`${body.variable} ${display.variable} ${hand.variable}`}>
      <head>
        <style>{css}</style>
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {/* Cookie-free page counts. Switch on Web Analytics in Vercel, then set NEXT_PUBLIC_ANALYTICS=1. */}
        {process.env.NEXT_PUBLIC_ANALYTICS === '1' && <Analytics />}
      </body>
    </html>
  );
}
