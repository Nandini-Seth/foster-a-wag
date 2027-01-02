import { privateMetadata } from '@/lib/seo';

export const metadata = privateMetadata('Foster Application');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
