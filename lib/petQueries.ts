import { queryAll, queryOne } from '@/lib/db';
import { getSession } from '@/lib/session';
import { isUuid } from '@/lib/validate';
import { PUBLIC_PET_STATE } from '@/lib/pets';

/**
 * Pet reads shared by the API routes and the server-rendered pages, so the rules
 * about which posts are public live in one place.
 */

export type PetFilters = {
  species?: string | null;
  city?: string | null;
  sex?: string | null;
  availableBy?: string | null;
  goodWithKids?: boolean;
  goodWithDogs?: boolean;
  goodWithCats?: boolean;
};

export async function listPublicPets(filters: PetFilters = {}, limit?: number): Promise<any[]> {
  const { species, city, sex, availableBy } = filters;

  let query = `
    SELECT p.*, rp.org_name, rp.city as rescue_city
    FROM pets p
    JOIN rescue_profiles rp ON p.rescue_id = rp.id
    WHERE p.status = 'ACTIVE'
  `;
  const params: any[] = [];

  if (species) { params.push(species); query += ` AND p.species = $${params.length}`; }
  // ILIKE, not LIKE: Postgres string comparison is case-sensitive where SQLite's was not.
  if (city) { params.push(`%${city}%`); query += ` AND p.city ILIKE $${params.length}`; }
  if (sex) { params.push(sex); query += ` AND p.sex = $${params.length}`; }
  // "Available by" means the pet can be placed on or before that date. A pet with
  // no date set is included: the listing reads "Contact rescue", so excluding it
  // would hide animals that may well be available.
  if (availableBy && /^\d{4}-\d{2}-\d{2}$/.test(availableBy)) {
    params.push(availableBy);
    query += ` AND (p.available_from IS NULL OR p.available_from <= $${params.length}::date)`;
  }
  // 'YES' only. Someone filtering for "good with kids" needs an assurance, and
  // UNKNOWN is the absence of one.
  if (filters.goodWithKids) { query += ` AND p.good_with_kids = 'YES'`; }
  if (filters.goodWithDogs) { query += ` AND p.good_with_dogs = 'YES'`; }
  if (filters.goodWithCats) { query += ` AND p.good_with_cats = 'YES'`; }

  query += ` ORDER BY p.created_at DESC`;
  if (limit) { params.push(limit); query += ` LIMIT $${params.length}`; }

  return queryAll(query, params);
}

/**
 * One pet, or null when it does not exist or this visitor may not see it.
 *
 * ACTIVE posts are public. PENDING and DELETED are visible only to the rescue
 * that owns them (and to admins), so a hidden post cannot be reached by URL.
 */
export async function getVisiblePet(id: string): Promise<any | null> {
  if (!isUuid(id)) return null;

  const pet = await queryOne<any>(
    // No phone number: this goes out publicly, and the Privacy Policy lists email
    // and website as a rescue's public contact details.
    `SELECT p.*, rp.org_name, rp.contact_email as rescue_email,
            rp.city as rescue_city, rp.website as rescue_website, rp.user_id as rescue_user_id
     FROM pets p
     JOIN rescue_profiles rp ON p.rescue_id = rp.id
     WHERE p.id = $1`,
    [id]
  );

  if (!pet) return null;

  if (pet.status !== PUBLIC_PET_STATE) {
    const session = await getSession();
    const isOwner = session.isLoggedIn && session.userId === pet.rescue_user_id;
    const isAdmin = session.isLoggedIn && session.role === 'ADMIN';
    if (!isOwner && !isAdmin) return null;
  }

  // Internal join key — not part of the public shape.
  delete pet.rescue_user_id;

  return pet;
}

/** IDs of real, public listings. Sample pets stay out of the sitemap. */
export async function listIndexablePetIds(): Promise<string[]> {
  const rows = await queryAll<{ id: string }>(
    `SELECT id FROM pets WHERE status = 'ACTIVE' AND is_demo = false ORDER BY created_at DESC`
  );
  return rows.map((r) => r.id);
}

/** Database rows hold Date objects; client components need plain JSON values. */
export function toPlain<T>(rows: T): T {
  return JSON.parse(JSON.stringify(rows));
}
