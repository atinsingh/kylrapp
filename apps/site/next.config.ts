import type { NextConfig } from 'next';

/** The public site: no framing, no sniffing, no stray device permissions; HSTS in production. Search engines welcome. */
const security = () => async () => [{
  source: '/:path*',
  headers: [
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
    ...(process.env.NODE_ENV === 'production' ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
  ],
}];

const config: NextConfig = { output: 'standalone', poweredByHeader: false, headers: security() };
export default config;
