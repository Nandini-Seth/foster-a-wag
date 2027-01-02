import { privateMetadata } from '@/lib/seo';

export const metadata = privateMetadata('Foster Families');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
