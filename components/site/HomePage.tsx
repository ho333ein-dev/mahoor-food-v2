import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, FileText, ListPlus, MoveUpRight, Search } from 'lucide-react';
import { DIVISIONS, type Division } from '@/data/divisions';
import type { Insight, Product } from '@/lib/types';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

function Seal() {
  return (
    <div className="hero-seal" aria-hidden="true">
      <svg viewBox="0 0 140 140">
        <defs><path id="circlePath" d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0" /></defs>
        <text fill="currentColor" fontSize="8.7" letterSpacing="2.1" fontFamily="JetBrains Mono"><textPath href="#circlePath">MAHOOR FOOD · IRAN · ORIGIN · </textPath></text>
      </svg>
      <span className="seal-core">م</span>
    </div>
  );
}

function DivisionRow({ division, locale, index }: { division: Division; locale: Locale; index: number }) {
  const dict = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  return (
    <Reveal>
      <article className="division-row">
        <Link href={L(`/catalog/${division.slug}`)} className="division-figure">
          <Image src={division.image} alt={locale === 'ar' ? division.nameAr : division.name} fill sizes="(max-width: 760px) 100vw, 50vw" />
          <span className="fig-index">{division.index} / 05</span>
        </Link>
        <div className="division-copy">
          <div className="big-no">{division.index}</div>
          <h3><Link href={L(`/catalog/${division.slug}`)}>{locale === 'ar' ? division.nameAr : division.name}</Link></h3>
          <p className="tagline">{locale === 'ar' ? division.taglineAr : division.tagline}</p>
          <p className="intro">{locale === 'ar' ? division.introAr : division.intro}</p>
          <div className="chips">
            {(locale === 'ar' ? division.familiesAr : division.families).map((f) => <span className="chip" key={f}>{f}</span>)}
          </div>
          <Link href={L(`/catalog/${division.slug}`)} className="text-link">{dict.actions.viewDivision} <ArrowUpRight size={13} /></Link>
        </div>
      </article>
    </Reveal>
  );
}

export function HomePage({ locale, products, insights }: { locale: Locale; products: Product[]; insights: Insight[] }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const featured = products.filter((p) => p.featured).slice(0, 7);
  const homeInsights = insights.slice(0, 3);
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg"><picture><source media="(max-width: 760px)" srcSet="/assets/images/atmosphere/hero_mobile_v2.webp" /><Image src="/assets/images/atmosphere/hero_desktop_v2.webp" alt="Iranian fish, saffron and orchard produce curated for export" fill priority sizes="100vw" /></picture></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-eyebrow">{d.home.eyebrow}</div>
            <h1 className="hero-title" id="hero-title"><span className="line"><span>{d.home.title1}</span></span><span className="line"><span><em>{d.home.title2}</em></span></span></h1>
            <p className="hero-lede">{d.home.lede}</p>
            <div className="hero-ctas"><Link className="btn btn-gold" href={L('/catalog')}>{d.actions.exploreCatalog} <ArrowUpRight size={15} /></Link><Link className="btn btn-outline-light" href={L('/rfq')}>{d.actions.requestQuote} <ArrowUpRight size={15} /></Link></div>
          </div>
          <Seal />
        </div>
        <div className="hero-stats"><div className="container hero-stats-grid">{d.home.stats.map((s) => <div className="hero-stat" key={s.label}><span className="v">{s.value}</span><span className="l">{s.label}</span></div>)}</div></div>
        <a className="hero-scroll" href="#manifesto">{d.home.scroll}</a>
      </section>

      <section className="section section-paper" id="manifesto">
        <div className="container">
          <div className="manifesto-grid"><Reveal><div><span className="kicker">{d.home.manifestoKicker}</span><h2 className="display manifesto-title">{d.home.manifestoTitle}</h2></div></Reveal><Reveal delay={120}><div className="manifesto-copy">{d.home.manifestoBody.map((p) => <p key={p}>{p}</p>)}<Link href={L('/about')} className="text-link">{d.nav.about} <ArrowUpRight size={13} /></Link></div></Reveal></div>
          <Reveal delay={180}><div className="manifesto-media"><Link href={L('/catalog/fisheries-caviar')} className="m-tall"><Image src="/assets/images/atmosphere/division_fisheries_caviar_v2.webp" alt="Fisheries and caviar export range" fill sizes="70vw" /><figcaption>01 / Waters</figcaption></Link><Link href={L('/catalog/dried-fruits-nuts')} className="m-small"><Image src="/assets/images/atmosphere/division_dried_fruits_nuts_v2.webp" alt="Iranian dried fruit and nuts" fill sizes="30vw" /></Link><Link href={L('/catalog/saffron-speciality')} className="m-small"><Image src="/assets/images/atmosphere/division_saffron_speciality_v2.webp" alt="Qain saffron and specialities" fill sizes="30vw" /></Link></div></Reveal>
        </div>
      </section>


      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, k) => (
            <div className="marquee-group" key={k}>
              {['Caspian caviar','Qain saffron','Estahban figs','Akbari pistachios','Vannamei shrimp','Chaharmahal salmon','Pomegranate paste','Mamai almonds','Freeze-dried kiwi','Persian gaz'].map((w) => <span key={w}>{w}<i>✦</i></span>)}
            </div>
          ))}
        </div>
      </div>

      <section className="section section-dark" id="divisions"><div className="container"><div className="section-head"><div className="title-wrap"><span className="kicker">{d.home.divisionsKicker}</span><h2 className="display">{d.home.divisionsTitle}</h2></div><p>{d.home.divisionsLede}</p></div><div className="division-list">{DIVISIONS.map((division, i) => <DivisionRow key={division.slug} division={division} locale={locale} index={i} />)}</div></div></section>

      <section className="section section-ivory"><div className="container"><div className="section-head"><div className="title-wrap"><span className="kicker">{d.home.featuredKicker}</span><h2 className="display">{d.home.featuredTitle}</h2></div><Link href={L('/catalog')} className="text-link">{d.actions.viewAllProducts} <ArrowUpRight size={13} /></Link></div><div className="featured-grid">{featured.map((product, i) => <Reveal key={product.slug} delay={i * 50}><ProductCard product={product} locale={locale} priority={i < 2} /></Reveal>)}</div></div></section>

      <section className="section section-dark"><div className="container"><div className="pillars-wrap"><Reveal><div className="pillars-title"><span className="kicker">{d.home.standardKicker}</span><h2 className="display">{d.home.standardTitle}</h2><p className="lead">{d.home.standardBody}</p></div></Reveal><div className="pillars">{d.home.pillars.map((p, i) => <Reveal key={p.n} delay={i * 80}><div className="pillar"><span className="n">{p.n}</span><h3>{p.title}</h3><p>{p.body}</p></div></Reveal>)}</div></div></div></section>


      <section className="section section-paper" id="buyer-toolkit">
        <div className="container">
          <div className="section-head">
            <div className="title-wrap"><span className="kicker">{locale === 'ar' ? 'حقيبة المشتري' : 'Buyer toolkit'}</span><h2 className="display">{locale === 'ar' ? 'ما يحتاجه فريقك قبل أول بريد إلكتروني.' : 'What your team needs before the first email.'}</h2></div>
            <p>{locale === 'ar' ? 'أربع طرق عملية للانتقال من التصفح إلى عرض سعر مؤكد.' : 'Four practical routes from browsing to a confirmed quotation.'}</p>
          </div>
          <div className="toolkit-grid">
            {[
              { icon: Search, n: '01', title: locale === 'ar' ? 'ابحث ورشّح' : 'Search & filter', body: locale === 'ar' ? 'رشّح 63 منتجاً حسب القسم والعائلة أو ابحث باسم المنتج.' : 'Filter 63 products by division and family, or search by name and use.', href: L('/catalog'), cta: d.actions.exploreCatalog },
              { icon: ListPlus, n: '02', title: locale === 'ar' ? 'ابنِ قائمة طلب' : 'Build an RFQ list', body: locale === 'ar' ? 'أضف عدة منتجات، حدّد الكمية والتعبئة، وأرسلها في طلب واحد.' : 'Add several products, set quantities and packing, and send one consolidated request.', href: L('/rfq'), cta: d.actions.requestQuote },
              { icon: BookOpen, n: '03', title: locale === 'ar' ? 'تصفّح الكتالوجين' : 'Read the catalogues', body: locale === 'ar' ? 'الكتالوجان الرسميان داخل عارض تفاعلي مع قائمة المحتويات.' : 'Both official flipbooks inside a focused viewer with a table of contents.', href: L('/catalogues'), cta: d.nav.catalogues },
              { icon: FileText, n: '04', title: locale === 'ar' ? 'ورقة المواصفات' : 'Specification sheet', body: locale === 'ar' ? 'اطبع صفحة المنتج أو احفظها PDF لمشاركتها داخل فريق الشراء.' : 'Print or save any product page as a PDF to share with your buying team.', href: L('/quality'), cta: d.nav.quality },
            ].map((t) => (
              <Link href={t.href} className="tool-card" key={t.n}>
                <div className="tool-top"><span className="tool-icon"><t.icon size={20} /></span><span className="tool-n">{t.n}</span></div>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                <span className="text-link">{t.cta} <ArrowUpRight size={12} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="split"><div className="split-media"><Image src="/assets/images/atmosphere/oem_private_label_v2.webp" alt="Private label export programme" fill sizes="50vw" /><div className="split-badge"><span className="b1">MAHOOR</span><span className="b2">OEM</span><span className="b1">YOUR BRAND</span></div></div><div className="split-panel"><span className="kicker">{d.home.privateKicker}</span><h2 className="display">{d.home.privateTitle}</h2><p>{d.home.privateBody}</p><div className="steps">{d.home.privateSteps.map((s, i) => <div className="step" key={s}><span className="sn">0{i + 1}</span><span className="st">{s}</span></div>)}</div><Link href={L('/private-label')} className="text-link" style={{ marginTop: 30 }}>{d.actions.talkToTeam} <ArrowUpRight size={13} /></Link></div></section>

      <section className="section section-paper"><div className="container"><div className="section-head"><div className="title-wrap"><span className="kicker">{d.home.cataloguesKicker}</span><h2 className="display">{d.home.cataloguesTitle}</h2></div><p>{d.home.cataloguesBody}</p></div><div className="cat-grid"><Link href={L('/catalogues')} className="cat-card"><Image src="/assets/images/catalogues/fisheries-cover.png" alt="Mahoor Food Fisheries and Caviar catalogue" fill sizes="50vw" /><div className="cat-card-inner"><div className="cat-card-top"><span className="cat-vol">Vol. 01</span><span className="mono" style={{ color: 'var(--gold-light)' }}>Fisheries</span></div><div><h3>{locale === 'ar' ? 'الثروة البحرية والكافيار' : 'Fisheries & Caviar'}</h3><p>{locale === 'ar' ? 'سالمون، قزلآلا، سي باس، روبيان، كافيار وحفش.' : 'Salmon, trout, seabass, shrimp, caviar and sturgeon.'}</p><span className="cat-open">{d.actions.openCatalogue} <MoveUpRight size={14} /></span></div></div></Link><Link href={L('/catalogues')} className="cat-card"><Image src="/assets/images/catalogues/dried-fruits-cover.png" alt="Mahoor Food Dried Fruits and Agricultural Products catalogue" fill sizes="50vw" /><div className="cat-card-inner"><div className="cat-card-top"><span className="cat-vol">Vol. 02</span><span className="mono" style={{ color: 'var(--gold-light)' }}>Orchards</span></div><div><h3>{locale === 'ar' ? 'الفواكه المجففة والزعفران' : 'Dried Fruits & Saffron'}</h3><p>{locale === 'ar' ? 'زعفران، زركش، فستق، تين، مشمش وفواكه مجففة.' : 'Saffron, barberry, pistachios, figs, apricots and freeze-dried fruit.'}</p><span className="cat-open">{d.actions.openCatalogue} <MoveUpRight size={14} /></span></div></div></Link></div></div></section>

      <section className="section section-ivory"><div className="container"><div className="section-head"><div className="title-wrap"><span className="kicker">{d.home.insightsKicker}</span><h2 className="display">{d.home.insightsTitle}</h2></div><Link href={L('/insights')} className="text-link">{d.nav.insights} <ArrowUpRight size={13} /></Link></div><div className="insight-grid">{homeInsights.map((insight, i) => <Reveal key={insight.slug} delay={i * 80}><article className="icard"><Link className="icard-media" href={L(`/insights/${insight.slug}`)}><Image src={insight.cover} alt={locale === 'ar' ? insight.titleAr : insight.title} width={800} height={600} /></Link><div className="icard-meta"><span>{insight.category}</span><span>{insight.readTime}</span></div><h3><Link href={L(`/insights/${insight.slug}`)}>{locale === 'ar' ? insight.titleAr : insight.title}</Link></h3><p>{locale === 'ar' ? insight.excerptAr : insight.excerpt}</p><Link href={L(`/insights/${insight.slug}`)} className="text-link">{d.actions.readArticle} <ArrowUpRight size={13} /></Link></article></Reveal>)}</div></div></section>

      <section className="cta-band"><div className="container cta-band-inner"><div><span className="kicker">{d.home.rfqKicker}</span><h2 className="display">{d.home.rfqTitle}</h2><p style={{ marginTop: 24 }}>{d.home.rfqBody}</p></div><div className="cta-side"><Link href={L('/rfq')} className="btn btn-gold">{d.actions.requestQuote} <ArrowUpRight size={15} /></Link><a className="mail-link" href="mailto:info@mahoorfood.com">info@mahoorfood.com</a></div></div></section>
    </>
  );
}
