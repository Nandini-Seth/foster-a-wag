import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'List Rescue Animals Needing Foster Homes',
  description:
    'Register your Canadian rescue organization for free, post animals that need foster homes, and review applications from foster families.',
  path: '/register/rescue',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Get Started', path: '/register' },
          { name: 'Register Your Rescue', path: '/register/rescue' },
        ]}
      />
      {children}
    </>
  );
}
