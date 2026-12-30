import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import type { Insight } from '@/lib/types';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';

export function InsightsPage({ locale, insights }: { locale: Locale; insights: Insight[] }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  return (
    <>
      <PageHero locale={locale} kicker={d.insights.kicker} title={d.insights.title} excerpt={locale === 'ar' ? 'مقالات قصيرة حول المصدر والمواصفات والشراء الدولي من مجموعة ماهور فود.' : 'Short notes on origin, specifications and international buying from the Mahoor Food range.'} image="/assets/images/atmosphere/division_saffron_speciality_v2.webp" crumbs={[{ name: d.nav.insights }]} />
      <section className="section section-paper"><div className="container"><div className="insight-grid">{insights.map((insight, i) => <Reveal key={insight.slug} delay={i * 60}><article className="icard"><Link className="icard-media" href={L(`/insights/${insight.slug}`)}><Image src={insight.cover} alt={locale === 'ar' ? insight.titleAr : insight.title} width={800} height={600} /></Link><div className="icard-meta"><span>{insight.category}</span><span>{insight.readTime}</span></div><h2 style={{ fontFamily: 'var(--serif)', fontWeight: 500, fontSize: 'clamp(26px, 2.5vw, 38px)', lineHeight: 1.1, marginTop: 10 }}><Link href={L(`/insights/${insight.slug}`)}>{locale === 'ar' ? insight.titleAr : insight.title}</Link></h2><p>{locale === 'ar' ? insight.excerptAr : insight.excerpt}</p><Link href={L(`/insights/${insight.slug}`)} className="text-link">{d.actions.readArticle} <ArrowUpRight size={13} /></Link></article></Reveal>)}</div></div></section>
    </>
  );
}

export function InsightPage({ locale, insight }: { locale: Locale; insight: Insight }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const title = locale === 'ar' ? insight.titleAr : insight.title;
  const body = locale === 'ar' ? insight.bodyAr : insight.body;
  return (
    <>
      <PageHero locale={locale} kicker={insight.category} title={title} excerpt={locale === 'ar' ? insight.excerptAr : insight.excerpt} image={insight.cover} crumbs={[{ name: d.nav.insights, href: L('/insights') }, { name: title }]} />
      <section className="section section-paper"><div className="container article-wrap"><div className="article-meta"><span>{insight.category}</span><span>{insight.readTime}</span><span>{insight.date}</span></div><div className="article-body">{body.map((p, i) => <p key={i}>{p}</p>)}</div><div style={{ marginTop: 40, paddingTop: 22, borderTop: '1px solid var(--line)' }}><Link href={L('/insights')} className="text-link">{d.nav.insights} <ArrowUpRight size={13} /></Link></div></div></section>
    </>
  );
}
