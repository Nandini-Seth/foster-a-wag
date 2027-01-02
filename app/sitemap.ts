import type { MetadataRoute } from 'next';
import { listIndexablePetIds } from '@/lib/petQueries';
import { absoluteUrl } from '@/lib/seo';

// Listings change without a deploy, and there is no database at build time.
export const dynamic = 'force-dynamic';

const STATIC_PATHS = [
  '/',
  '/pets',
  '/faq',
  '/how-to-foster',
  '/for-rescues',
  '/about',
  '/contact',
  '/register',
  '/register/foster',
  '/register/rescue',
  '/privacy',
  '/terms',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const petIds = await listIndexablePetIds();
  return [...STATIC_PATHS, ...petIds.map((id) => `/pets/${id}`)].map((path) => ({
    url: absoluteUrl(path),
  }));
}
