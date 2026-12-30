import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Mahoor Food — Admin',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
