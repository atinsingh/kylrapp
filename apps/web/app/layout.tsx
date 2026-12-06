import type { ReactNode } from 'react';
import { color, font } from '@klyr/tokens';
import { baseCss, fontLinks } from '@klyr/web-kit/styles';

export const viewport = { themeColor: color.surfaceGrouped };

const css = `${baseCss}
/* Phone width: the sidebar becomes a slim top bar, and a tab bar sits at the bottom like the Klyr app. */
.k-home{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .2s,transform .2s}
.k-home:hover{box-shadow:0 10px 28px rgba(11,18,32,.10);transform:translateY(-1px)}
.k-home-body{padding:14px 16px 4px;color:inherit;text-decoration:none!important;flex:1;display:flex;flex-direction:column;gap:3px}
.k-home-price{font-size:22px;font-weight:700;letter-spacing:-.02em}
.k-closing{margin-top:8px;align-self:flex-start;background:var(--money-tint);color:var(--money);border-radius:8px;padding:5px 10px;font-size:13px;font-weight:500}
.k-closing strong{font-weight:700}
.k-home-foot{display:flex;justify-content:space-between;align-items:center;padding:4px 8px 8px 16px;gap:8px;font-size:12px;color:var(--faint)}
.k-home-foot span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.k-panel{background:var(--ink);color:#fff;padding:20px 20px 18px;display:flex;flex-direction:column;gap:4px}
.k-filters-toggle{display:none;align-items:center;justify-content:space-between;gap:10px;border:0;background:none;padding:0;min-height:36px;font-weight:600;font-size:15px;text-align:left}
.k-filters-toggle span{color:var(--muted);font-weight:500;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.k-filters-body{display:flex;flex-direction:column;gap:10px}
.k-tabbar{display:none}
@media (min-width:901px){body:has(.k-side) .k-actionbar{left:240px!important}body:has(.k-side) .k-actionbar>div{margin:0!important;padding-left:40px!important;padding-right:40px!important;max-width:1000px!important}}
@media (max-width:900px){
  .k-side.k-client nav{display:none}
  .k-side.k-client{background:rgba(246,245,241,.92);backdrop-filter:saturate(1.8) blur(16px);position:sticky;top:0}
  .k-side.k-client .k-side-in{flex-wrap:nowrap}
  .k-side.k-client{margin:-24px -16px 16px}
  .k-side.k-client .k-me>div{display:none}
  .k-ab-price,.k-ab-compare{display:none}
  .k-actionbar .k-btn{padding:0 14px}
  .k-tabbar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:20;background:rgba(255,255,255,.94);backdrop-filter:saturate(1.8) blur(16px);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
  .k-tabbar>a,.k-tabbar summary{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:600;color:var(--faint);text-decoration:none;min-height:44px;justify-content:center;list-style:none;cursor:pointer}
  .k-tabbar summary::-webkit-details-marker{display:none}
  .k-tabbar [aria-current=page]{color:var(--brand)}
  .k-more{position:relative}
  .k-more-sheet{position:absolute;right:4px;bottom:calc(100% + 10px);background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 32px rgba(11,18,32,.16);padding:6px;display:flex;flex-direction:column;min-width:200px}
  .k-more-sheet a{display:flex;align-items:center;gap:10px;padding:0 12px;min-height:44px;border-radius:9px;color:var(--text);font-weight:500;font-size:15px}
  .k-more-sheet a svg{color:var(--brand)}
  .k-more-sheet a[aria-current=page]{background:var(--tint)}
  body:has(.k-tabbar) main{padding-bottom:96px!important}
  .k-filters-body>div{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px}
  .k-filters .k-chip{flex:none}
  .k-filters-toggle{display:flex!important}
  .k-filters:not(.open) .k-filters-body{display:none!important}
  body:has(.k-actionbar) main{padding-bottom:170px!important}
  .k-actionbar{bottom:calc(61px + env(safe-area-inset-bottom))!important}
}
.k-strip{position:relative;background:var(--bg)}
.k-strip-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;aspect-ratio:3/2}
.k-strip-track::-webkit-scrollbar{display:none}
.k-strip-slide{flex:0 0 100%;width:100%;height:100%;scroll-snap-align:start;display:block}
.k-strip-slide img{width:100%;height:100%;object-fit:cover;user-select:none;display:block}
.k-strip-nav{position:absolute;top:50%;transform:translateY(-50%);width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:var(--ink);font-size:22px;line-height:1;box-shadow:0 1px 4px rgba(0,0,0,.2);opacity:0;transition:opacity .15s}
.k-strip:hover .k-strip-nav:not([disabled]),.k-strip-nav:focus-visible{opacity:1}
@media (hover:none){.k-strip-nav{display:none}}
.k-strip-dots{position:absolute;bottom:10px;left:0;right:0;display:flex;justify-content:center;gap:5px;pointer-events:none}
.k-strip-dots span{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.55)}.k-strip-dots span.on{background:#fff}
.k-strip-count,.k-strip-tag{position:absolute;top:10px;border-radius:999px;padding:3px 9px;font-size:12px;font-weight:600;color:#fff;background:rgba(0,0,0,.55)}
.k-strip-count{right:10px}.k-strip-tag{left:10px}
.k-pin{background:none;border:0}
.k-pin span{display:inline-block;transform:translate(-50%,-100%);white-space:nowrap;border-radius:999px;padding:5px 10px;color:#fff;background:var(--brand);font:800 12px ${font.family},${font.fallback};box-shadow:0 4px 10px rgba(0,0,0,.25);cursor:pointer}
.k-view{display:inline-flex;background:rgba(118,118,128,.12);border-radius:10px;padding:2px}
.k-view a{padding:8px 16px;border-radius:8px;font-weight:600;font-size:13px;color:var(--text);text-decoration:none;min-height:36px;display:grid;place-items:center}
.k-view a[aria-current=page]{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.1)}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href={fontLinks} rel="stylesheet" />
        <style>{css}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
