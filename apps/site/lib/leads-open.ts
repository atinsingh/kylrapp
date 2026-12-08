/** Whether the contact form has somewhere to send leads: Klyr's API, or the site's own store. Read at build time. */
export const LEADS_OPEN = process.env.NODE_ENV !== 'production' || !!(process.env.LEADS_API_URL || process.env.BLOB_READ_WRITE_TOKEN || process.env.LEADS_DIR);
