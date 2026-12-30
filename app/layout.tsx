import type { Metadata } from 'next';
import './globals.css';
import { SITE_NAME, SITE_URL, DEFAULT_OG } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — Iranian food export`, template: `%s — ${SITE_NAME}` },
  description: 'Premium Iranian food export for international importers, distributors, food service and private-label brands.',
  icons: { icon: '/assets/images/atmosphere/texture_paper_slate.webp' },
  openGraph: { siteName: SITE_NAME, type: 'website', images: [{ url: DEFAULT_OG }] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
