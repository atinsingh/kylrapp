import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/links';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/sell', '/rent', '/pricing', '/privacy', '/terms'].map(p => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly', priority: p ? 0.6 : 1 }));
}
