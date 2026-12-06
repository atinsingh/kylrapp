const dev = process.env.NODE_ENV !== 'production';

/** The Klyr web app (app.klyr.ca in production). Until it's live, "Get started" opens the contact form instead. */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? (dev ? 'http://localhost:3000' : '');
export const START = APP_URL ? `${APP_URL}/start` : '/#talk';
export const SIGN_IN = APP_URL ? `${APP_URL}/signin` : '';

/** The Klyr API, which takes the contact form. Unset in production means the form can't send yet. */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? (dev ? 'http://localhost:4000' : '');

/** Placeholder until the real brokerage details are confirmed (Launch Checklist action 2). */
export const BROKERAGE_LINE = 'Klyr Realty Inc., Brokerage · Registered with RECO';
