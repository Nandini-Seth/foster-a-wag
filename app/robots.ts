import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';

/**
 * Open to every crawler, AI assistants included. /login, /fosters and the
 * dashboards are deliberately not listed: they carry a noindex tag, and a
 * crawler that is blocked here would never see it.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/media/'], disallow: '/api/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
