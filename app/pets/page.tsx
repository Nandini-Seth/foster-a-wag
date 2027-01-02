import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { listPublicPets, toPlain } from '@/lib/petQueries';
import { pageMetadata } from '@/lib/seo';
import PetsClient from './PetsClient';

// Listings are read per request, so new posts show up without a deploy.
export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Pets Needing Foster Homes in Canada',
  description:
    'Browse dogs, cats, rabbits, birds and small animals from Canadian rescues that need a foster home. Filter by species, city and who they get along with.',
  path: '/pets',
});

export default async function PetsPage() {
  const pets = await listPublicPets();
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Browse Pets', path: '/pets' }]} />
      <PetsClient initialPets={toPlain(pets)} />
    </>
  );
}
