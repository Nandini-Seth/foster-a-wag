import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Foster A Wag — Connect Rescues with Foster Families',
  description: 'Find a foster home for your rescue animal, or discover a pet who needs your love.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-amber-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
