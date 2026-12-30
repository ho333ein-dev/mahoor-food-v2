import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/types';
import { DIVISIONS, type Division } from '@/data/divisions';
import { PageHero } from '@/components/site/PageHero';
import { CatalogueClient } from '@/components/site/CatalogueClient';
import { toCatalogItems } from './CatalogPage';

export function DivisionPage({ locale, division, products }: { locale: Locale; division: Division; products: Product[] }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const items = toCatalogItems(products, locale);
  const divisions = DIVISIONS.map((x) => ({ slug: x.slug, name: locale === 'ar' ? x.nameAr : x.name }));
  const idx = DIVISIONS.findIndex((x) => x.slug === division.slug);
  const prev = DIVISIONS[(idx - 1 + DIVISIONS.length) % DIVISIONS.length];
  const next = DIVISIONS[(idx + 1) % DIVISIONS.length];
  return (
    <>
      <PageHero
        locale={locale}
        kicker={`${division.index} / 05 — ${locale === 'ar' ? 'قسم المنتجات' : 'Product division'}`}
        title={locale === 'ar' ? division.nameAr : division.name}
        excerpt={locale === 'ar' ? division.introAr : division.intro}
        image={division.image}
        crumbs={[{ name: d.nav.catalog, href: L('/catalog') }, { name: locale === 'ar' ? division.nameAr : division.name }]}
      />
      <section className="section section-ivory" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="division-meta" style={{ display: 'flex', flexWrap: 'wrap', gap: 30, justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <span className="kicker">{locale === 'ar' ? division.taglineAr : division.tagline}</span>
              <div className="chips" style={{ marginTop: 18 }}>
                {(locale === 'ar' ? division.familiesAr : division.families).map((f) => <span className="chip" style={{ borderColor: 'var(--line)', color: 'var(--text)' }} key={f}>{f}</span>)}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 34 }}>
              <div><div className="mono" style={{ color: 'var(--gold-2)' }}>{locale === 'ar' ? 'منتجات' : 'Products'}</div><div className="display" style={{ fontSize: 46, lineHeight: 1, marginTop: 6 }}>{products.length}</div></div>
              <div><div className="mono" style={{ color: 'var(--gold-2)' }}>{locale === 'ar' ? 'العائلات' : 'Families'}</div><div className="display" style={{ fontSize: 46, lineHeight: 1, marginTop: 6 }}>{division.families.length}</div></div>
              <div><div className="mono" style={{ color: 'var(--gold-2)' }}>{locale === 'ar' ? 'المنشأ' : 'Origin'}</div><div className="display" style={{ fontSize: 46, lineHeight: 1, marginTop: 6 }}>{locale === 'ar' ? 'إيران' : 'Iran'}</div></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-paper" style={{ paddingTop: 36 }}>
        <div className="container">
          <CatalogueClient locale={locale} items={items} divisions={divisions} initialDivision={division.slug} showDivisionFilter={false} />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginTop: 50, paddingTop: 22, borderTop: '1px solid var(--line)' }}>
            <Link href={L(`/catalog/${prev.slug}`)} className="text-link"><ArrowLeft size={13} /> {locale === 'ar' ? prev.nameAr : prev.name}</Link>
            <Link href={L('/catalog')} className="text-link">{locale === 'ar' ? 'كل الأقسام' : 'All divisions'} <ArrowUpRight size={13} /></Link>
            <Link href={L(`/catalog/${next.slug}`)} className="text-link">{locale === 'ar' ? next.nameAr : next.name} <ArrowRight size={13} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
