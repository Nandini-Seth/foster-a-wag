import type { Metadata } from 'next';

/** The one public address. Every canonical, social tag and sitemap entry uses it. */
export const SITE_URL = 'https://fosterawag.ca';
export const SITE_NAME = 'Foster A Wag';

/** Keep this wording the same here, on the site, and on any directory listing. */
export const SITE_SUMMARY =
  'A free Canadian platform where rescue organizations list animals that need foster homes and foster families find and apply for them.';

const DEFAULT_OG_IMAGE = {
  url: '/og-default.png',
  width: 1200,
  height: 630,
  alt: 'Foster A Wag — foster a dog, cat or small pet with a rescue near you in Canada',
};

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/**
 * Metadata for a public, indexable page. Next merges metadata shallowly — a page
 * that sets `openGraph` replaces the parent's whole object — so every page builds
 * its full set here rather than overriding single fields.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  noindex = false,
}: {
  /** Without the site name; it is appended. */
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  noindex?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const images = [image ?? DEFAULT_OG_IMAGE];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_CA',
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/**
 * Metadata for sign-in, account and staff pages. These must stay crawlable in
 * robots.ts: a crawler that is blocked from a page never sees its noindex.
 */
export function privateMetadata(title: string): Metadata {
  return { title, robots: { index: false, follow: true } };
}

type PetForSeo = {
  id: string;
  name: string;
  species: string;
  breed?: string | null;
  age_years?: number | null;
  sex?: string | null;
  city?: string | null;
  province?: string | null;
  org_name?: string | null;
  primary_photo?: string | null;
  is_demo?: boolean;
  status?: string;
};

/** "Golden Retriever puppy", "Domestic Shorthair cat", "rabbit". */
function petKind(pet: PetForSeo): string {
  const young = typeof pet.age_years === 'number' && pet.age_years < 1;
  const noun =
    young && pet.species === 'Dog' ? 'puppy'
    : young && pet.species === 'Cat' ? 'kitten'
    : pet.species.toLowerCase();

  const breed = pet.breed?.trim();
  if (!breed) return noun;
  return breed.toLowerCase().includes(noun) ? breed : `${breed} ${noun}`;
}

export function petMetadata(pet: PetForSeo): Metadata {
  const kind = petKind(pet);
  const place = [pet.city, pet.province].filter(Boolean).join(', ');
  const where = place ? ` in ${place}` : '';
  const sex = pet.sex === 'Male' || pet.sex === 'Female' ? `${pet.sex.toLowerCase()} ` : '';
  const rescue = pet.org_name ? ` through ${pet.org_name}` : '';

  return pageMetadata({
    // A sample animal must not be described as needing a home, even in a shared link.
    title: pet.is_demo
      ? `${pet.name}, ${kind} (sample listing)`
      : `${pet.name}, ${kind} needing a foster${where}`,
    description: pet.is_demo
      ? `A sample listing showing how ${kind} profiles look on Foster A Wag. This is not a real animal waiting for a foster home.`
      : `Meet ${pet.name}, a ${sex}${kind}${where} looking for a foster home${rescue}. See health, temperament and availability, then apply on Foster A Wag.`,
    path: `/pets/${pet.id}`,
    image: pet.primary_photo ? { url: pet.primary_photo, alt: `${pet.name}, ${kind}` } : undefined,
    noindex: !!pet.is_demo || pet.status !== 'ACTIVE',
  });
}
