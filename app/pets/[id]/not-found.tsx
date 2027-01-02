import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function PetNotFound() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="font-display text-3xl text-green-900">Pet not found</h1>
        <p className="mt-3 text-stone-500">
          This listing may have been removed, or the link may be incorrect.
        </p>
        <Link href="/pets"
          className="mt-7 inline-block rounded-full bg-amber-500 px-7 py-3 font-semibold text-white transition-colors hover:bg-amber-400">
          Browse all pets
        </Link>
      </div>
    </>
  );
}
