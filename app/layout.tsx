import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'CityScout Toronto',
    template: '%s | CityScout Toronto'
  },
  description: 'Discover Toronto events, save favourites, subscribe to weekly newsletters, and manage featured listings with a production-ready Next.js app.',
  openGraph: {
    title: 'CityScout Toronto',
    description: 'Discover Toronto events, save favourites, and browse curated weekly picks.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
