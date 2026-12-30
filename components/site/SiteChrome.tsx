import { getDict, type Locale } from '@/lib/i18n';
import { Header } from './Header';
import { Footer } from './Footer';
import { RfqProvider } from './RfqProvider';

export function SiteChrome({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const dict = getDict(locale);
  return (
    <RfqProvider>
      <div className="topbar">
        <div className="topbar-inner container">
          <span>{dict.utility}</span>
          <span className="hide-sm">
            {locale === 'ar' ? 'مكتب التصدير · إنجليزي · عربي · روسي · تركي' : 'Export desk · English · Arabic · Russian · Turkish'}
          </span>
        </div>
      </div>
      <Header locale={locale} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </RfqProvider>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
