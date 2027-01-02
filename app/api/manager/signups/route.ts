import { NextResponse } from 'next/server';
import { queryAll } from '@/lib/db';
import { getSession } from '@/lib/session';
import { denyIfNotActive, type AccountStatus } from '@/lib/auth';
import { userRef } from '@/lib/ref';

interface SignupRow {
  id: string;
  status: AccountStatus;
  created_at: Date;
  status_updated_at: Date;
}

/**
 * Signups for the read-only manager dashboard.
 *
 * The manager login is meant to be handed to an automated assistant, so whatever
 * this returns should be treated as leaving the platform. It is limited to a
 * reference code, a status and two timestamps: no names, contact details,
 * locations or account types. Do not widen it without checking the Privacy Policy.
 */
export async function GET() {
  const session = await getSession();
  if (!session.isLoggedIn || session.role !== 'MANAGER') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // Checked against the database each time, so disabling the manager account
  // takes effect at once rather than when its cookie expires.
  const denied = await denyIfNotActive(session);
  if (denied) return denied;

  try {
    const rows = await queryAll<SignupRow>(
      `SELECT id, status, created_at, status_updated_at
       FROM users
       WHERE role IN ('FOSTER', 'RESCUE')
       ORDER BY created_at DESC`
    );

    const now = Date.now();
    const createdWithin = (days: number) =>
      rows.filter((r) => now - r.created_at.getTime() <= days * 24 * 60 * 60 * 1000).length;

    return NextResponse.json(
      {
        checkedAt: new Date(now).toISOString(),
        stats: {
          newUsers: rows.filter((r) => r.status === 'PENDING').length,
          last24Hours: createdWithin(1),
          last7Days: createdWithin(7),
          readyToApprove: rows.filter((r) => r.status === 'INFO_RECEIVED').length,
        },
        signups: rows.map((r) => ({
          ref: userRef(r.id),
          status: r.status,
          createdAt: r.created_at.toISOString(),
          updatedAt: r.status_updated_at.toISOString(),
        })),
      },
      { headers: { 'Cache-Control': 'private, no-store' } }
    );
  } catch (err) {
    console.error('[/api/manager/signups]', err);
    return NextResponse.json({ error: 'Could not load signups' }, { status: 500 });
  }
}
