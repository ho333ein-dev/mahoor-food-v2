import Link from 'next/link';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { DIVISIONS } from '@/data/divisions';

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-mark" aria-hidden="true" />
              <span className="brand-text">
                <span className="brand-name">{locale === 'ar' ? 'ماهور فود' : 'MAHOOR'}</span>
                <span className="brand-sub">{locale === 'ar' ? 'تصدير الغذاء الإيراني' : 'FOOD · IRAN'}</span>
              </span>
            </div>
            <p>{dict.footer.blurb}</p>
          </div>
          <div className="footer-col">
            <h4>{dict.footer.explore}</h4>
            <ul>
              <li><Link href={L('/catalog')}>{dict.nav.catalog}</Link></li>
              {DIVISIONS.map((d) => (
                <li key={d.slug}><Link href={L(`/catalog/${d.slug}`)}>{locale === 'ar' ? d.nameAr : d.name}</Link></li>
              ))}
              <li><Link href={L('/catalogues')}>{dict.nav.catalogues}</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{dict.footer.company}</h4>
            <ul>
              <li><Link href={L('/about')}>{dict.nav.about}</Link></li>
              <li><Link href={L('/services')}>{dict.nav.services}</Link></li>
              <li><Link href={L('/private-label')}>{dict.nav.privateLabel}</Link></li>
              <li><Link href={L('/quality')}>{dict.nav.quality}</Link></li>
              <li><Link href={L('/insights')}>{dict.nav.insights}</Link></li>
            </ul>
          </div>
          <div className="footer-col footer-contact">
            <h4>{dict.footer.contact}</h4>
            <ul>
              <li><a href="mailto:info@mahoorfood.com">info@mahoorfood.com</a></li>
              <li><a href="tel:+989137393628" dir="ltr">+98 913 739 3628</a></li>
              <li>{locale === 'ar' ? 'شهركرد، تشهارمحال وبختياري، إيران' : 'Shahrekord, Chaharmahal & Bakhtiari, Iran'}</li>
              <li style={{ marginTop: 14 }}><Link href={L('/rfq')} className="text-link">{dict.nav.rfq}</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">MAHOOR</div>
      <div className="container">
        <div className="footer-bottom">
          <span>© {year} {dict.brand}. {dict.footer.rights}</span>
          <span style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
            <Link href={L('/privacy')}>{dict.nav.privacy}</Link>
            <Link href={L('/terms')}>{dict.nav.terms}</Link>
            <a href="https://www.linkedin.com/in/mahoor-food" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <Link href={locale === 'ar' ? '/' : '/ar'}>{dict.switchTo}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
