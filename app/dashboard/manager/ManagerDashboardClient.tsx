'use client';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';

interface Signup {
  ref: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface SignupData {
  checkedAt: string;
  stats: { newUsers: number; last24Hours: number; last7Days: number; readyToApprove: number };
  signups: Signup[];
}

// Plain words, no emoji: this page is read by an assistant as well as by people.
const statusLabels: Record<string, string> = {
  PENDING: 'New, not reviewed yet',
  INFO_REQUESTED: 'Awaiting their reply',
  INFO_RECEIVED: 'Ready to approve',
  ACTIVE: 'Active',
  REJECTED: 'Rejected',
};

// The time zone is fixed and always printed. A cloud-hosted browser is usually
// set to UTC, and an unlabelled local time would be read as the wrong hour.
const formatTime = (iso: string) =>
  new Date(iso).toLocaleString('en-CA', {
    timeZone: 'America/Toronto',
    year: 'numeric', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  });

const users = (n: number) => `${n} new ${n === 1 ? 'user' : 'users'}`;

function SignupLine({ signup }: { signup: Signup }) {
  const updated = signup.updatedAt !== signup.createdAt;
  return (
    <>
      ref <strong className="font-mono text-stone-900">{signup.ref}</strong>, created{' '}
      <time dateTime={signup.createdAt}>{formatTime(signup.createdAt)}</time>
      {updated && <>, updated <time dateTime={signup.updatedAt}>{formatTime(signup.updatedAt)}</time></>}
    </>
  );
}

export default function ManagerDashboardClient() {
  const [data, setData] = useState<SignupData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/manager/signups', { cache: 'no-store' })
      .then(async (r) => {
        const body = await r.json();
        if (!r.ok) throw new Error(r.status === 401 ? 'Sign in with a manager account to see this page.' : body.error);
        setData(body);
      })
      .catch((e) => setError(e.message || 'Something went wrong.'));
  }, []);

  // A failure must never look like "0 new users" — that is exactly what an
  // assistant checking this page would go on to report.
  if (error) return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p role="alert" className="text-red-700 font-semibold">Signups could not be loaded.</p>
        <p className="text-stone-500 text-sm mt-1">{error}</p>
      </div>
    </>
  );

  if (!data) return (
    <><Navbar /><div className="max-w-4xl mx-auto px-6 py-20 text-center text-stone-500">Loading signups…</div></>
  );

  const { stats, signups, checkedAt } = data;
  const fresh = signups.filter((s) => s.status === 'PENDING');
  const reviewed = signups.filter((s) => s.status !== 'PENDING');

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="font-display text-4xl text-green-900">Signups</h1>
        <p className="text-stone-500 text-sm mt-1">
          Read-only. Checked <time dateTime={checkedAt}>{formatTime(checkedAt)}</time>.
        </p>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
          {([
            ['Not reviewed yet', stats.newUsers],
            ['Ready to approve', stats.readyToApprove],
            ['Joined in last 24 hours', stats.last24Hours],
            ['Joined in last 7 days', stats.last7Days],
          ] as const).map(([label, value]) => (
            <div key={label} className="bg-white rounded-2xl border border-stone-100 p-5 text-center shadow-sm">
              <dt className="text-stone-500 text-xs">{label}</dt>
              <dd className="font-display text-3xl text-green-900 mt-1">{value}</dd>
            </div>
          ))}
        </dl>

        <section className="mb-10">
          <h2 className="font-semibold text-xl text-stone-800 mb-3">{users(fresh.length)}</h2>
          {fresh.length === 0 ? (
            <p className="text-stone-500">Every signup has been looked at.</p>
          ) : (
            <ul className="bg-white rounded-2xl border border-stone-100 shadow-sm divide-y divide-stone-100">
              {fresh.map((s) => (
                <li key={s.ref} className="px-5 py-3 text-sm text-stone-600"><SignupLine signup={s} /></li>
              ))}
            </ul>
          )}
        </section>

        {reviewed.length > 0 && (
          <section>
            <h2 className="font-semibold text-xl text-stone-800 mb-3">Already in review or decided</h2>
            <ul className="bg-white rounded-2xl border border-stone-100 shadow-sm divide-y divide-stone-100">
              {reviewed.map((s) => (
                <li key={s.ref} className="px-5 py-3 text-sm text-stone-600">
                  <span className="font-semibold text-stone-800">{statusLabels[s.status] || s.status}:</span>{' '}
                  <SignupLine signup={s} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
