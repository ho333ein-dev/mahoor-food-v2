import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import type { PageContent } from '@/lib/types';
import { PageHero } from '@/components/site/PageHero';
import { CatalogueViewer } from '@/components/site/CatalogueViewer';

export function CataloguesPage({ locale, page }: { locale: Locale; page: PageContent }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const title = locale === 'ar' ? page.titleAr : page.title;
  const excerpt = locale === 'ar' ? page.excerptAr : page.excerpt;
  return (
    <>
      <PageHero locale={locale} kicker={d.catalogues.kicker} title={title} excerpt={excerpt} image={page.heroImage || '/assets/images/atmosphere/division_saffron_speciality_v2.webp'} crumbs={[{ name: d.nav.catalogues }]} />
      <section className="section section-dark" style={{ paddingTop: 54 }}>
        <div className="container">
          <CatalogueViewer locale={locale} />
        </div>
      </section>
      <section className="section section-paper">
        <div className="container">
          <div className="docs-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 0 }}>
            <div className="doc-cell"><span className="dn">01</span><h4>{locale === 'ar' ? 'تصفّح داخل الموقع' : 'Read it in place'}</h4><p>{locale === 'ar' ? 'استخدم الكتاب التفاعلي مباشرة دون مغادرة الموقع، ثم انتقل إلى صفحة المنتج للمواصفات وطلب السعر.' : 'Use the interactive flipbook without leaving the site, then move to the product page for specifications and a quotation.'}</p></div>
            <div className="doc-cell"><span className="dn">02</span><h4>{locale === 'ar' ? 'ابحث عن منتج' : 'Find a product'}</h4><p>{locale === 'ar' ? 'كل منتج في الكتالوج له صفحة مستقلة مع ألبوم صور ومواصفات وزر إضافة إلى قائمة الطلب.' : 'Every product in the catalogue has its own page with a photo album, specifications and an add-to-RFQ action.'}</p></div>
            <div className="doc-cell"><span className="dn">03</span><h4>{locale === 'ar' ? 'اطلب عرض سعر' : 'Request a quotation'}</h4><p>{locale === 'ar' ? 'اجمع عدة منتجات في طلب واحد، وأخبرنا بالكمية والتعبئة وبلد المقصد.' : 'Collect several products into one request with quantities, packing preferences and destination country.'}</p></div>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 34 }}>
            <Link href={L('/catalog')} className="btn btn-ink">{d.actions.exploreCatalog} <ArrowUpRight size={14} /></Link>
            <Link href={L('/rfq')} className="btn btn-outline">{d.actions.requestQuote} <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
