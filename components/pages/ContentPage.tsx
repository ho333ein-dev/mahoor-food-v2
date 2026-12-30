import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import type { PageContent } from '@/lib/types';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';

const sectionData: Record<string, { image: string; title: string; kicker: string }> = {
  services: { image: '/assets/images/atmosphere/division_fisheries_caviar_v2.webp', title: 'One desk from enquiry to loading.', kicker: 'Export services' },
  'private-label': { image: '/assets/images/atmosphere/oem_private_label_v2.webp', title: 'Your brand, our origin.', kicker: 'Private label / OEM' },
  quality: { image: '/assets/images/atmosphere/division_dried_fruits_nuts_v2.webp', title: 'Quality is a chain of evidence.', kicker: 'Quality & documentation' },
  catalogues: { image: '/assets/images/atmosphere/division_saffron_speciality_v2.webp', title: 'Two catalogues. One origin.', kicker: 'Catalogue library' },
};

export function ContentPage({ locale, page }: { locale: Locale; page: PageContent }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const title = locale === 'ar' ? page.titleAr : page.title;
  const excerpt = locale === 'ar' ? page.excerptAr : page.excerpt;
  const body = locale === 'ar' ? page.bodyAr : page.body;
  const meta = sectionData[page.slug];
  return (
    <>
      <PageHero locale={locale} kicker={meta?.kicker || d.nav.services} title={title} excerpt={excerpt} image={page.heroImage || meta?.image || '/assets/images/atmosphere/hero_desktop_v2.webp'} crumbs={[{ name: title }]} />
      <section className="section section-paper">
        <div className="container prose-layout">
          <aside className="prose-aside">
            <span className="label">{locale === 'ar' ? 'ما الذي نقدمه' : 'The proposition'}</span>
            <div style={{ marginTop: 20 }}>
              <div className="display" style={{ fontSize: 74, color: 'var(--gold-2)', lineHeight: .8 }}>{page.slug === 'services' ? '01' : page.slug === 'private-label' ? '02' : page.slug === 'quality' ? '03' : '04'}</div>
              <p className="muted" style={{ marginTop: 20, fontSize: 14, lineHeight: 1.75 }}>{locale === 'ar' ? 'معلومات عملية للمستوردين والموزعين وأصحاب العلامات الخاصة.' : 'Practical information for importers, distributors and private-label brands.'}</p>
            </div>
            <div style={{ marginTop: 30 }}><Link href={L('/rfq')} className="text-link">{d.actions.requestQuote} <ArrowUpRight size={13} /></Link></div>
          </aside>
          <div className="prose-body">
            {body.map((p, i) => <Reveal key={i} delay={i * 60}><p>{p}</p></Reveal>)}
            <blockquote className="pull-quote">{page.slug === 'quality' ? (locale === 'ar' ? '«الجودة ليست شعاراً؛ إنها سلسلة من الأدلة.»' : '“Quality is not a slogan; it is a chain of evidence.”') : page.slug === 'private-label' ? (locale === 'ar' ? '«علامتك، ومصدرنا.»' : '“Your brand, our origin.”') : (locale === 'ar' ? '«كل عرض سعر يبدأ بمواصفة واضحة.»' : '“Every quotation begins with a clear specification.”')}</blockquote>
          </div>
        </div>
      </section>
      {page.slug === 'services' && <ServiceDetails locale={locale} />}
      {page.slug === 'private-label' && <PrivateDetails locale={locale} />}
      {page.slug === 'quality' && <QualityDetails locale={locale} />}
      {page.slug === 'catalogues' && <CatalogueDetails locale={locale} />}
      <section className="cta-band"><div className="container cta-band-inner"><div><span className="kicker">{d.home.rfqKicker}</span><h2 className="display">{d.home.rfqTitle}</h2><p style={{ marginTop: 24 }}>{d.home.rfqBody}</p></div><div className="cta-side"><Link href={L('/rfq')} className="btn btn-gold">{d.actions.requestQuote} <ArrowUpRight size={15} /></Link><a className="mail-link" href="mailto:info@mahoorfood.com">info@mahoorfood.com</a></div></div></section>
    </>
  );
}

function ServiceDetails({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const cells = locale === 'ar' ? [
    ['01', 'التوريد والتجميع', 'نطابق كل خط مع منتج أو شريك تعبئة قادر على تحقيق المواصفة ثم نجمع الخطوط للفحص والتحميل.'],
    ['02', 'الوثائق', 'الفاتورة التجارية وقائمة التعبئة وشهادة المنشأ ووثائق الصحة والاختبار حيث تتوفر.'],
    ['03', 'سلسلة التبريد', 'المنتجات المجمّدة والمبرّدة تُحجز بمعدات تبريد ومناولة مضبوطة الحرارة.'],
    ['04', 'الدعم اللغوي', 'فريق التصدير يغطي الإنجليزية والعربية والروسية والتركية.'],
  ] : [
    ['01', 'Sourcing & consolidation', 'Match each line to a producer or packing partner, then consolidate for inspection, labelling and loading.'],
    ['02', 'Documentation', 'Commercial invoice, packing list, certificate of origin and health/test documents where available.'],
    ['03', 'Cold chain', 'Frozen and chilled lines are booked with reefer equipment and temperature-controlled handling.'],
    ['04', 'Multilingual support', 'The export desk covers English, Arabic, Russian and Turkish.'],
  ];
  return <section className="section section-dark"><div className="container"><div className="docs-grid">{cells.map(([n, h, p]) => <div className="doc-cell" key={n}><span className="dn">{n}</span><h4>{h}</h4><p>{p}</p></div>)}</div></div></section>;
}

function PrivateDetails({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const steps = d.home.privateSteps;
  return <section className="section section-sand"><div className="container"><div className="section-head"><div className="title-wrap"><span className="kicker">{d.privateLabel.kicker}</span><h2 className="display">{d.privateLabel.stepsTitle}</h2></div><p>{d.privateLabel.briefTitle}: {locale === 'ar' ? 'المنتج والدرجة، شكل العبوة ووزن التعبئة، تصميم الملصق، السوق، وكمية الطلب.' : 'Product and grade, pack format and fill weight, label artwork, destination market, and order quantity.'}</p></div><div className="pillars" style={{ gridTemplateColumns: 'repeat(4, 1fr)', background: 'var(--line)', border: '1px solid var(--line)' }}>{steps.map((s, i) => <div className="pillar" style={{ background: 'var(--sand)', minHeight: 230 }} key={s}><span className="n">0{i + 1}</span><h3>{s}</h3><p>{locale === 'ar' ? 'تُؤكَّد الخطوة في عرض السعر وورقة المواصفات قبل الانتقال إلى الخطوة التالية.' : 'Confirmed in the quotation and specification sheet before the next step.'}</p></div>)}</div></div></section>;
}

function QualityDetails({ locale }: { locale: Locale }) {
  const cells = locale === 'ar' ? [
    ['المنتجات البحرية', 'المصدر، سلسلة التبريد، التقطيع والتزجيج.'],
    ['الفواكه والمكسرات', 'الرطوبة والفرز وضبط الشوائب والصلاحية.'],
    ['الزعفران', 'شكل الخيوط وقراءات اللون المخبرية.'],
    ['المؤن والعصائر', 'الوصفة والعملية ووزن التعبئة والملصق.'],
  ] : [
    ['Seafood', 'Origin, cold chain, cut and glaze.'],
    ['Dried fruit & nuts', 'Moisture, sorting, foreign-matter control and shelf life.'],
    ['Saffron', 'Stigma presentation and laboratory colour readings.'],
    ['Pantry & juices', 'Recipe, process, fill weight and labelling.'],
  ];
  return <section className="section section-ivory"><div className="container"><div className="info-grid">{cells.map(([k, v]) => <div className="info-cell" key={k}><div className="k">{k}</div><div className="v">{v}</div></div>)}</div></div></section>;
}

function CatalogueDetails({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return <section className="section section-sand"><div className="container"><div className="cat-grid"><a className="cat-card" href="https://mahoorfood.com/wp-content/uploads/flipbook/4/flipBook.html" target="_blank" rel="noopener noreferrer"><img src="/assets/images/catalogues/fisheries-cover.png" alt={d.catalogues.fisheries} /><div className="cat-card-inner"><div className="cat-card-top"><span className="cat-vol">Vol. 01</span></div><div><h3>{d.catalogues.fisheries}</h3><p>{locale === 'ar' ? 'الكتالوج الرسمي للأسماك والكافيار والروبيان والحفش.' : 'The official catalogue for fish, shrimp, caviar and sturgeon.'}</p><span className="cat-open">{d.actions.openCatalogue} <ArrowUpRight size={14} /></span></div></div></a><a className="cat-card" href="https://mahoorfood.com/wp-content/uploads/flipbook/6/flipBook.html" target="_blank" rel="noopener noreferrer"><img src="/assets/images/catalogues/dried-fruits-cover.png" alt={d.catalogues.dried} /><div className="cat-card-inner"><div className="cat-card-top"><span className="cat-vol">Vol. 02</span></div><div><h3>{d.catalogues.dried}</h3><p>{locale === 'ar' ? 'الكتالوج الرسمي للزعفران والزركش والفستق والتين والمشمش.' : 'The official catalogue for saffron, barberry, pistachios, figs and apricots.'}</p><span className="cat-open">{d.actions.openCatalogue} <ArrowUpRight size={14} /></span></div></div></a></div></div></section>;
}
