import Link from 'next/link';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';

/** Shell for the help pages: green title band, readable column, two next steps. */
export default function GuidePage({
  eyebrow,
  title,
  intro,
  children,
  cta,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
  cta: { heading: string; primary: { label: string; href: string }; secondary: { label: string; href: string } };
}) {
  return (
    <>
      <Navbar />

      <section className="bg-green-900 text-white">
        <div className="mx-auto max-w-3xl px-6 py-14">
          <div className="mb-5 inline-block rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            {eyebrow}
          </div>
          <h1 className="font-display text-4xl leading-tight md:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-green-100">{intro}</p>
        </div>
      </section>

      <article
        className="mx-auto max-w-3xl px-6 py-14
          [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-green-900
          [&_h2:first-of-type]:mt-0
          [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-stone-800
          [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-stone-700
          [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-stone-700
          [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-5 [&_ol]:text-stone-700
          [&_strong]:font-semibold [&_strong]:text-stone-900
          [&_a]:text-amber-700 [&_a]:underline [&_a]:underline-offset-2"
      >
        {children}
      </article>

      <section className="bg-green-900 py-14 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl text-amber-300">{cta.heading}</h2>
          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href={cta.primary.href}
              className="rounded-full bg-amber-500 px-8 py-3.5 font-bold text-white shadow-lg transition-colors hover:bg-amber-400">
              {cta.primary.label}
            </Link>
            <Link href={cta.secondary.href}
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-green-900 shadow-lg transition-colors hover:bg-amber-50">
              {cta.secondary.label}
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
