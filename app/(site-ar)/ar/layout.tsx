import { SiteChrome } from '@/components/site/SiteChrome';
import { SetHtmlLang } from '@/components/site/SetHtmlLang';

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" lang="ar">
      <SetHtmlLang locale="ar" />
      <SiteChrome locale="ar">{children}</SiteChrome>
    </div>
  );
}
