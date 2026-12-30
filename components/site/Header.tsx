'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { DIVISIONS } from '@/data/divisions';
import { useRfq } from './RfqProvider';

export function Header({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { count } = useRfq();
  const isHome = pathname === '/' || pathname === '/ar';
  const L = (p: string) => localePath(locale, p);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const otherHref =
    locale === 'ar'
      ? pathname.replace(/^\/ar/, '') || '/'
      : `/ar${pathname === '/' ? '' : pathname}`;

  const links = [
    { href: '/catalog', label: dict.nav.catalog },
    { href: '/catalog', label: dict.nav.divisions, dropdown: true },
    { href: '/services', label: dict.nav.services },
    { href: '/private-label', label: dict.nav.privateLabel },
    { href: '/quality', label: dict.nav.quality },
    { href: '/catalogues', label: dict.nav.catalogues },
    { href: '/insights', label: dict.nav.insights },
    { href: '/about', label: dict.nav.about },
    { href: '/contact', label: dict.nav.contact },
  ];

  const active = (href: string) => pathname === L(href) || pathname.startsWith(`${L(href)}/`);

  return (
    <>
      <header className={`site-header${isHome ? ' is-over' : ''}${stuck ? ' is-stuck' : ''}`}>
        <div className="container header-inner">
          <Link href={L('/')} className="brand" aria-label={`${dict.brand} — ${dict.nav.home}`}>
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name">{locale === 'ar' ? 'ماهور فود' : 'MAHOOR'}</span>
              <span className="brand-sub">{locale === 'ar' ? 'تصدير الغذاء الإيراني' : 'FOOD · IRAN'}</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary'}>
            {links.map((link) =>
              link.dropdown ? (
                <div className="nav-item" key={link.label}>
                  <Link href={L('/catalog')} className={`nav-link${pathname.includes('/catalog') ? ' is-active' : ''}`}>
                    {link.label} <ChevronDown size={12} style={{ display: 'inline', verticalAlign: '-1px' }} />
                  </Link>
                  <div className="nav-dropdown" role="menu">
                    {DIVISIONS.map((d) => (
                      <Link key={d.slug} href={L(`/catalog/${d.slug}`)} className="drop-link" role="menuitem">
                        <span className="n">{d.index}</span>
                        <span className="t">
                          {locale === 'ar' ? d.nameAr : d.name}
                          <span className="s">{locale === 'ar' ? d.taglineAr : d.tagline}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={link.label} href={L(link.href)} className={`nav-link${active(link.href) ? ' is-active' : ''}`}>
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="header-actions">
            <Link href={otherHref} className="lang-switch" hrefLang={locale === 'ar' ? 'en' : 'ar'} aria-label={dict.switchTo}>
              {dict.switchTo}
            </Link>
            <Link href={L('/rfq')} className="rfq-btn" aria-label={`${dict.actions.requestQuote} (${count})`}>
              <span className="label">{dict.nav.rfq}</span>
              <span className="rfq-count" aria-hidden="true">{count}</span>
            </Link>
            <button type="button" className="menu-toggle" onClick={() => setOpen(true)} aria-label={dict.labels.menu} aria-expanded={open}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-top">
          <Link href={L('/')} className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name">{locale === 'ar' ? 'ماهور فود' : 'MAHOOR'}</span>
              <span className="brand-sub">{locale === 'ar' ? 'تصدير الغذاء الإيراني' : 'FOOD · IRAN'}</span>
            </span>
          </Link>
          <button type="button" className="mobile-close" onClick={() => setOpen(false)} aria-label={dict.labels.close}>
            <X size={22} />
          </button>
        </div>
        <nav className="mobile-nav" aria-label={dict.labels.menu}>
          {[
            { href: '/', label: dict.nav.home },
            { href: '/catalog', label: dict.nav.catalog },
            { href: '/services', label: dict.nav.services },
            { href: '/private-label', label: dict.nav.privateLabel },
            { href: '/quality', label: dict.nav.quality },
            { href: '/catalogues', label: dict.nav.catalogues },
            { href: '/insights', label: dict.nav.insights },
            { href: '/about', label: dict.nav.about },
            { href: '/contact', label: dict.nav.contact },
            { href: '/rfq', label: dict.nav.rfq },
          ].map((l, i) => (
            <Link key={l.href + l.label} href={L(l.href)} onClick={() => setOpen(false)}>
              {l.label}
              <span>{String(i + 1).padStart(2, '0')}</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          {DIVISIONS.map((d) => (
            <Link key={d.slug} href={L(`/catalog/${d.slug}`)} className="chip" onClick={() => setOpen(false)}>
              {locale === 'ar' ? d.nameAr : d.name}
            </Link>
          ))}
          <a href="mailto:info@mahoorfood.com" className="chip"><ArrowUpRight size={11} /> info@mahoorfood.com</a>
        </div>
      </div>
    </>
  );
}
