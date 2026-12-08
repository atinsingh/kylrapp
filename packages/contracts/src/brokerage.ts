/**
 * How every Klyr app names the brokerage. Ontario's advertising rules require the registered name, and a RECO
 * registration can be claimed only once it's granted: put the number in `RECO_NUMBER` then, and every app says so.
 */
export const BROKERAGE_NAME = 'Klyr Realty Inc., Brokerage';
export const RECO_NUMBER = '';
export const BROKERAGE_LINE = RECO_NUMBER ? `${BROKERAGE_NAME} · Registered with RECO (#${RECO_NUMBER})` : BROKERAGE_NAME;
