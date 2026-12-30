import { getDict, localePath, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/types';
import { DIVISIONS } from '@/data/divisions';
import { PageHero } from '@/components/site/PageHero';
import { CatalogueClient, type CatalogItem } from '@/components/site/CatalogueClient';

export function toCatalogItems(products: Product[], locale: Locale): CatalogItem[] {
  return products.map((p) => {
    const div = DIVISIONS.find((d) => d.slug === p.divisionSlug);
    return {
      slug: p.slug,
      name: locale === 'ar' ? p.nameAr || p.name : p.name,
      family: locale === 'ar' ? p.familyAr || p.family : p.family,
      divisionSlug: p.divisionSlug,
      divisionName: locale === 'ar' ? div?.nameAr || '' : div?.name || '',
      short: locale === 'ar' ? p.shortAr || p.short : p.short,
      image: p.images[0] || '/assets/images/atmosphere/hero_desktop_v2.webp',
      imageAlt: p.images[1] || '',
      imageCount: p.images.length,
      origin: locale === 'ar' ? p.originAr || p.origin : p.origin,
      packaging: locale === 'ar' ? p.packagingAr || p.packaging : p.packaging,
      characteristics: locale === 'ar' ? [] : p.characteristics,
    };
  });
}

export function CatalogPage({ locale, products }: { locale: Locale; products: Product[] }) {
  const d = getDict(locale);
  const items = toCatalogItems(products, locale);
  const divisions = DIVISIONS.map((div) => ({ slug: div.slug, name: locale === 'ar' ? div.nameAr : div.name }));
  return (
    <>
      <PageHero
        locale={locale}
        kicker={locale === 'ar' ? 'الكتالوج الكامل للتصدير' : 'The complete export catalogue'}
        title={locale === 'ar' ? 'ثلاثة وستون منتجاً. خمسة أقسام.' : 'Sixty-three products. Five divisions.'}
        excerpt={locale === 'ar' ? 'ابحث ورشّح وأضف المنتجات إلى قائمة طلب عرض سعر. كل منتج له صفحة مستقلة بمواصفاته وصوره.' : 'Search, filter and add products to a single request for quotation. Every product has its own page, photograph and specification-led content.'}
        image="/assets/images/atmosphere/division_dried_fruits_nuts_v2.webp"
        crumbs={[{ name: d.nav.catalog }]}
      />
      <section className="section section-paper">
        <div className="container">
          <CatalogueClient locale={locale} items={items} divisions={divisions} />
        </div>
      </section>
    </>
  );
}
