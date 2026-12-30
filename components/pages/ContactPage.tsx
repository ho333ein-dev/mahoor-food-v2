import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { PageHero } from '@/components/site/PageHero';
import { ContactForm } from '@/components/site/ContactForm';

export function ContactPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  return (
    <>
      <PageHero locale={locale} kicker={d.contact.kicker} title={d.contact.title} excerpt={d.labels.contactIntro} image="/assets/images/atmosphere/hero_desktop_v2.webp" crumbs={[{ name: d.nav.contact }]} />
      <section className="section section-paper">
        <div className="container contact-layout">
          <div>
            <span className="kicker">{d.contact.detailsTitle}</span>
            <div className="contact-details" style={{ marginTop: 18 }}>
              <div className="contact-cell"><div className="k">{d.contact.addressLabel}</div><div className="v">{d.contact.address}</div></div>
              <div className="contact-cell"><div className="k">{d.contact.phoneLabel}</div><div className="v"><a href="tel:+989137393628" dir="ltr">{d.contact.phone}</a></div></div>
              <div className="contact-cell"><div className="k">{d.contact.emailLabel}</div><div className="v"><a href="mailto:info@mahoorfood.com">info@mahoorfood.com</a></div></div>
            </div>
            <div style={{ marginTop: 32 }}><span className="kicker">{locale === 'ar' ? 'للأسئلة التجارية' : 'For commercial enquiries'}</span><p className="lead" style={{ marginTop: 14 }}>{locale === 'ar' ? 'أضف المنتجات إلى قائمة طلب عرض سعر لتحصل على رد مبني على المواصفات.' : 'Add products to your RFQ list for a specification-led reply.'}</p><Link href={L('/rfq')} className="text-link" style={{ marginTop: 20 }}>{d.actions.requestQuote} <ArrowUpRight size={13} /></Link></div>
          </div>
          <ContactForm locale={locale} />
        </div>
      </section>
    </>
  );
}
