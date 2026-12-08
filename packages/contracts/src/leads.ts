import { z } from 'zod';

/** What someone on the marketing site is looking to do. */
export const LEAD_INTENTS = ['buy', 'sell', 'sell_buy', 'rent', 'lease'] as const;
export type LeadIntent = (typeof LEAD_INTENTS)[number];
export const LEAD_TIMELINES = ['now', '3_months', '6_months', 'browsing'] as const;
export const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'closed'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

const optional = (max: number) => z.string().trim().max(max).optional().transform(v => v || undefined);

/**
 * "Talk to an agent" from the marketing site: no account needed. Contact details are used to reply to the
 * request; marketing email needs its own unticked-by-default consent (CASL).
 */
export const LeadRequest = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: optional(30),
  intent: z.enum(LEAD_INTENTS),
  area: optional(80),
  timeline: z.enum(LEAD_TIMELINES).optional(),
  message: optional(1000),
  marketingConsent: z.boolean().default(false),
  /** The page the form was on, and the campaign that brought them, if any. */
  source: optional(200),
  utm: z.object({ source: optional(100), medium: optional(100), campaign: optional(100) }).optional(),
  /** Honeypot: people never see this field, so anything in it is a bot. */
  website: z.string().max(200).optional(),
});
export type LeadRequest = z.input<typeof LeadRequest>;

export const LeadUpdate = z.object({ status: z.enum(LEAD_STATUSES), note: z.string().trim().max(1000).optional() });
export type LeadUpdate = z.infer<typeof LeadUpdate>;
