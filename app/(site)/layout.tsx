import { SiteChrome } from '@/components/site/SiteChrome';

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <div dir="ltr" lang="en">
      <SiteChrome locale="en">{children}</SiteChrome>
    </div>
  );
}
