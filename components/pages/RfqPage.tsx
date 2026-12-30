import { getDict, type Locale } from '@/lib/i18n';
import { PageHero } from '@/components/site/PageHero';
import { RfqClient } from '@/components/site/RfqClient';

export function RfqPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <>
      <PageHero
        locale={locale}
        kicker={d.rfq.kicker}
        title={d.rfq.title}
        excerpt={d.labels.rfqIntro}
        image="/assets/images/atmosphere/division_saffron_speciality_v2.webp"
        crumbs={[{ name: d.nav.rfq }]}
        size="compact"
      />
      <section className="section section-paper" style={{ paddingTop: 52 }}>
        <div className="container"><RfqClient locale={locale} /></div>
      </section>
    </>
  );
}
