import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';

export type Crumb = { name: string; href?: string };

export function PageHero({
  locale,
  kicker,
  title,
  excerpt,
  image,
  crumbs,
  size = 'default',
}: {
  locale: Locale;
  kicker: string;
  title: string;
  excerpt?: string;
  image: string;
  crumbs: Crumb[];
  size?: 'default' | 'compact';
}) {
  const d = getDict(locale);
  return (
    <section className="page-hero" style={size === 'compact' ? { minHeight: 360 } : undefined}>
      <div className="page-hero-bg"><Image src={image} alt="" fill sizes="100vw" priority /></div>
      <div className="container page-hero-inner" style={size === 'compact' ? { paddingTop: 128, paddingBottom: 44 } : undefined}>
        <nav className="breadcrumb" aria-label={locale === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}>
          <Link href={localePath(locale, '/')}>{d.nav.home}</Link>
          {crumbs.map((c, i) => (
            <span key={c.name + i} style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
              <ChevronRight size={11} className={locale === 'ar' ? 'flip-x' : ''} aria-hidden="true" />
              {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            </span>
          ))}
        </nav>
        <span className="kicker">{kicker}</span>
        <h1 className="display">{title}</h1>
        {excerpt && <p className="hero-excerpt">{excerpt}</p>}
      </div>
    </section>
  );
}
