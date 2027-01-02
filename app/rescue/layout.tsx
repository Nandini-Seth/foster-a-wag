import { privateMetadata } from '@/lib/seo';

export const metadata = privateMetadata('Manage Pet Posts');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
