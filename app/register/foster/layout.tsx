import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Become a Foster Family for Dogs, Cats and Pets in Canada',
  description:
    'Create a free foster profile. Tell rescues about your home, when you are available and which animals you can care for, then apply to foster.',
  path: '/register/foster',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Get Started', path: '/register' },
          { name: 'Register as a Foster', path: '/register/foster' },
        ]}
      />
      {children}
    </>
  );
}
