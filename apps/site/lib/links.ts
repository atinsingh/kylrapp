/** Where "Get started" and "Sign in" go: the Klyr web app (app.klyr.ca in production). */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
export const START = `${APP_URL}/start`;
export const SIGN_IN = `${APP_URL}/signin`;

/** Placeholder until the real brokerage details are confirmed (Launch Checklist action 2). */
export const BROKERAGE_LINE = 'Klyr Realty Inc., Brokerage · Registered with RECO';
