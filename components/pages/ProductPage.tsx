import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/types';
import { divisionBySlug } from '@/data/divisions';
import { ProductGallery } from '@/components/site/ProductGallery';
import { AddToRfq } from '@/components/site/AddToRfq';
import { ProductCard } from '@/components/site/ProductCard';
import { Reveal } from '@/components/site/Reveal';
import { PrintButton } from '@/components/site/PrintButton';
import { JsonLd } from '@/components/site/SiteChrome';
import { SITE_URL, breadcrumbJsonLd } from '@/lib/seo';

export function ProductPage({ locale, product, related }: { locale: Locale; product: Product; related: Product[] }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const div = divisionBySlug(product.divisionSlug);
  const name = locale === 'ar' ? product.nameAr || product.name : product.name;
  const family = locale === 'ar' ? product.familyAr || product.family : product.family;
  const short = locale === 'ar' ? product.shortAr || product.short : product.short;
  const body = locale === 'ar' ? (product.bodyAr.length ? product.bodyAr : [product.shortAr]) : product.body;
  const characteristics = product.characteristics;
  const forms = locale === 'ar' ? (product.formsAr.length ? product.formsAr : product.forms) : product.forms;
  const applications = locale === 'ar' ? (product.applicationsAr.length ? product.applicationsAr : product.applications) : product.applications;
  const packaging = locale === 'ar' ? product.packagingAr || product.packaging : product.packaging;
  const origin = locale === 'ar' ? product.originAr || product.origin : product.origin;
  const storage = locale === 'ar' ? product.storageAr || product.storage : product.storage;
  const shelfLife = locale === 'ar' ? product.shelfLife || 'تُؤكَّد في ورقة المواصفات لكل دفعة.' : product.shelfLife;
  const processing = locale === 'ar' ? 'تُؤكَّد خطوات المعالجة في ورقة المواصفات الخاصة بالمنتج.' : product.processing;
  const quality = locale === 'ar' ? 'تُشارَك ورقة المواصفات ووثائق المنشأ والصحة المتاحة مع كل عرض سعر.' : product.quality;
  const divisionName = locale === 'ar' ? div?.nameAr || '' : div?.name || '';
  const image = product.images[0] || '/assets/images/atmosphere/hero_desktop_v2.webp';

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: short,
    image: product.images.map((im) => `${SITE_URL}${im}`),
    category: divisionName,
    brand: { '@type': 'Brand', name: 'Mahoor Food' },
    countryOfOrigin: { '@type': 'Country', name: 'Iran' },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Division', value: divisionName },
      { '@type': 'PropertyValue', name: 'Family', value: family },
      { '@type': 'PropertyValue', name: 'Origin', value: origin },
    ],
  };

  return (
    <>
      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbJsonLd([
        { name: d.nav.home, url: L('/') },
        { name: d.nav.catalog, url: L('/catalog') },
        { name: divisionName, url: L(`/catalog/${product.divisionSlug}`) },
        { name, url: L(`/product/${product.slug}`) },
      ])} />
      <section className="section-paper" style={{ paddingTop: 34 }}>
        <div className="container">
          <nav className="breadcrumb breadcrumb-dark" aria-label={locale === 'ar' ? 'مسار التنقل' : 'Breadcrumb'} style={{ marginBottom: 0 }}>
            <Link href={L('/')}>{d.nav.home}</Link>
            <ChevronRight size={11} className={locale === 'ar' ? 'flip-x' : ''} />
            <Link href={L('/catalog')}>{d.nav.catalog}</Link>
            <ChevronRight size={11} className={locale === 'ar' ? 'flip-x' : ''} />
            <Link href={L(`/catalog/${product.divisionSlug}`)}>{divisionName}</Link>
            <ChevronRight size={11} className={locale === 'ar' ? 'flip-x' : ''} />
            <span aria-current="page" style={{ color: 'var(--text)' }}>{name}</span>
          </nav>
          <div className="product-top">
            <ProductGallery images={product.images} name={name} />
            <div className="product-info">
              <span className="kicker">{divisionName} — {family}</span>
              <h1 className="product-title">{name}</h1>
              <p className="product-short">{short}</p>
              <div className="product-actions">
                <AddToRfq locale={locale} slug={product.slug} name={name} image={image} divisionSlug={product.divisionSlug} divisionName={divisionName} className="btn btn-ink" />
                <Link href={L('/rfq')} className="btn btn-outline">{d.actions.requestQuote} <ArrowUpRight size={14} /></Link>
                <PrintButton label={locale === 'ar' ? 'طباعة ورقة المنتج' : 'Print spec sheet'} />
              </div>
              <div className="product-facts">
                <div className="product-fact"><span className="k">{d.labels.division}</span><span className="v">{divisionName}</span></div>
                <div className="product-fact"><span className="k">{d.labels.family}</span><span className="v">{family}</span></div>
                <div className="product-fact"><span className="k">{d.labels.origin}</span><span className="v">{origin}</span></div>
                <div className="product-fact"><span className="k">{d.labels.packaging}</span><span className="v">{packaging}</span></div>
              </div>
              <p className="product-note">
                {locale === 'ar'
                  ? 'المواصفات الكاملة والكميات والأسعار تُؤكَّد لكل طلب. أضف المنتج إلى قائمة الطلب أو أرسل استفساراً مباشراً.'
                  : 'Full specifications, quantities and pricing are confirmed for each request. Add this product to your RFQ list or send a direct enquiry.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container product-story">
          <div>
            <span className="kicker">{d.labels.overview}</span>
            <h2 style={{ marginTop: 16 }}>{locale === 'ar' ? 'عن هذا المنتج' : 'About this product'}</h2>
            {body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div>
            <span className="kicker">{d.labels.characteristics}</span>
            <h2 style={{ marginTop: 16 }}>{locale === 'ar' ? 'ما يميّزه' : 'What defines it'}</h2>
            <ul className="check-list">{characteristics.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section section-paper" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="product-specs">
            <div className="spec-cell"><div className="k">{d.labels.forms}</div><h4>{locale === 'ar' ? 'الأصناف والأشكال' : 'Varieties & forms'}</h4><ul>{forms.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div className="spec-cell"><div className="k">{d.labels.processing}</div><h4>{locale === 'ar' ? 'المعالجة' : 'Processing'}</h4><p>{processing}</p></div>
            <div className="spec-cell"><div className="k">{d.labels.applications}</div><h4>{locale === 'ar' ? 'الاستخدامات' : 'Applications'}</h4><ul>{applications.map((a) => <li key={a}>{a}</li>)}</ul></div>
            <div className="spec-cell"><div className="k">{d.labels.packaging}</div><h4>{locale === 'ar' ? 'التعبئة' : 'Packaging'}</h4><p>{packaging}</p></div>
            <div className="spec-cell"><div className="k">{d.labels.storage}</div><h4>{locale === 'ar' ? 'التخزين' : 'Storage'}</h4><p>{storage}</p></div>
            <div className="spec-cell"><div className="k">{d.labels.shelfLife}</div><h4>{locale === 'ar' ? 'مدة الصلاحية' : 'Shelf life'}</h4><p>{shelfLife}</p></div>
            <div className="spec-cell"><div className="k">{d.labels.quality}</div><h4>{locale === 'ar' ? 'وثائق الجودة' : 'Quality documents'}</h4><p>{quality}</p></div>
            <div className="spec-cell"><div className="k">{d.labels.origin}</div><h4>{locale === 'ar' ? 'المنشأ' : 'Origin'}</h4><p>{origin}</p></div>
            <div className="spec-cell"><div className="k">{d.labels.division}</div><h4>{locale === 'ar' ? 'القسم' : 'Division'}</h4><p><Link href={L(`/catalog/${product.divisionSlug}`)} className="text-link" style={{ marginTop: 4 }}>{divisionName} <ArrowUpRight size={12} /></Link></p></div>
          </div>
          <p className="product-note">{locale === 'ar' ? 'لا نعرض أرقاماً غير مؤكدة: تُشارَك المواصفات التفصيلية والوثائق المتاحة لكل دفعة عند طلب عرض السعر.' : 'We do not publish unconfirmed figures: the detailed specification and available documents for each lot are shared with your quotation.'}</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-ivory">
          <div className="container">
            <div className="section-head">
              <div className="title-wrap"><span className="kicker">{d.labels.related}</span><h2 className="display">{locale === 'ar' ? 'من القسم نفسه.' : 'From the same division.'}</h2></div>
              <Link href={L(`/catalog/${product.divisionSlug}`)} className="text-link">{d.actions.viewDivision} <ArrowUpRight size={13} /></Link>
            </div>
            <div className="catalog-grid related-grid">
              {related.map((p, i) => <Reveal key={p.slug} delay={i * 60}><ProductCard product={p} locale={locale} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div><span className="kicker">{d.home.rfqKicker}</span><h2 className="display">{locale === 'ar' ? 'هل هذا المنتج مناسب لسوقك؟' : 'Is this line right for your market?'}</h2><p style={{ marginTop: 24 }}>{d.home.rfqBody}</p></div>
          <div className="cta-side"><Link href={L('/rfq')} className="btn btn-gold">{d.actions.requestQuote} <ArrowUpRight size={15} /></Link><a className="mail-link" href="mailto:info@mahoorfood.com">info@mahoorfood.com</a></div>
        </div>
      </section>
    </>
  );
}
