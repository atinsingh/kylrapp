const dev = process.env.NODE_ENV !== 'production';

/** The Klyr web app (app.klyr.ca in production). Until it's live, "Get started" opens the contact form instead. */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? (dev ? 'http://localhost:3000' : '');
export const START = APP_URL ? `${APP_URL}/start` : '/#talk';
export const SIGN_IN = APP_URL ? `${APP_URL}/signin` : '';

/** This site's own address, for share cards, the sitemap and canonical links. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3003');

/**
 * The brokerage as the law lets us describe it. Ontario's advertising rules require the registered name, and a
 * registration can only be claimed once RECO has granted it: set NEXT_PUBLIC_RECO_NUMBER then. Until then the site
 * names the brokerage and makes no registration claim.
 */
export const BROKERAGE = {
  name: process.env.NEXT_PUBLIC_BROKERAGE_NAME ?? 'Klyr Realty Inc., Brokerage',
  reco: process.env.NEXT_PUBLIC_RECO_NUMBER ?? '',
};
export const REGISTERED = !!BROKERAGE.reco;
export const BROKERAGE_LINE = REGISTERED ? `${BROKERAGE.name} · Registered with RECO (#${BROKERAGE.reco})` : BROKERAGE.name;

/** Where privacy questions go. Without it, the privacy page points people to the contact form. */
export const PRIVACY_EMAIL = process.env.NEXT_PUBLIC_PRIVACY_EMAIL ?? '';
