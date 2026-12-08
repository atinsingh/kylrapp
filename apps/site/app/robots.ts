import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/links';

/** Everything is public except the staff inbox and the form endpoint. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/inbox', '/api/'] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
