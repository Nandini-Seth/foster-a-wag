import Link from 'next/link';
import GuidePage from '@/components/GuidePage';
import JsonLd, { BreadcrumbJsonLd } from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { FAQ_SECTIONS } from './questions';

export const metadata = pageMetadata({
  title: 'Pet Fostering FAQ for Canada',
  description:
    'Does fostering cost money? Can I foster a dog in an apartment, or if I already have a pet? Short answers for foster families and rescues in Canada.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <GuidePage
      eyebrow="FAQ"
      title="Questions about fostering a pet"
      intro="Short answers for foster families and rescues in Canada."
      cta={{
        heading: 'Ready to get started?',
        primary: { label: 'Become a foster', href: '/register/foster' },
        secondary: { label: 'Register your rescue', href: '/register/rescue' },
      }}
    >
      <BreadcrumbJsonLd items={[{ name: 'FAQ', path: '/faq' }]} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_SECTIONS.flatMap((s) => s.questions).map((q) => ({
            '@type': 'Question',
            name: q.question,
            acceptedAnswer: { '@type': 'Answer', text: q.answer },
          })),
        }}
      />

      {FAQ_SECTIONS.map((section) => (
        <section key={section.title} className="mb-12 last:mb-0">
          <h2>{section.title}</h2>
          {section.questions.map((q) => (
            <div key={q.question}>
              <h3>{q.question}</h3>
              <p>
                {q.answer}
                {q.link && (
                  <>
                    {' '}
                    <Link href={q.link.href}>{q.link.label}</Link>
                  </>
                )}
              </p>
            </div>
          ))}
        </section>
      ))}

      <p>
        Still have a question? <Link href="/contact">Contact us</Link>.
      </p>
    </GuidePage>
  );
}
