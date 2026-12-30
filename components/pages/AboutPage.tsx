import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import type { PageContent } from '@/lib/types';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';

export function AboutPage({ locale, page }: { locale: Locale; page: PageContent }) {
  const d = getDict(locale);
  const L = (p: string) => localePath(locale, p);
  const title = locale === 'ar' ? page.titleAr : page.title;
  const excerpt = locale === 'ar' ? page.excerptAr : page.excerpt;
  const body = locale === 'ar' ? page.bodyAr : page.body;
  return (
    <>
      <PageHero locale={locale} kicker={d.about.kicker} title={title} excerpt={excerpt} image={page.heroImage} crumbs={[{ name: d.nav.about }]} />
      <section className="section section-paper">
        <div className="container prose-layout">
          <aside className="prose-aside">
            <span className="label">{d.about.factsTitle}</span>
            <div className="info-grid" style={{ gridTemplateColumns: '1fr', marginTop: 18 }}>
              {d.about.facts.map((f) => <div className="info-cell" key={f.label}><div className="k">{f.label}</div><div className="v">{f.value}</div></div>)}
            </div>
            <div style={{ marginTop: 26 }}><Link href={L('/catalog')} className="text-link">{d.actions.exploreCatalog} <ArrowUpRight size={13} /></Link></div>
          </aside>
          <div className="prose-body">
            {body.map((p, i) => <p key={i}>{p}</p>)}
            <blockquote className="pull-quote">{locale === 'ar' ? '«القرب من المصدر هو المنتج.»' : '“Proximity to origin is the product.”'}</blockquote>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <div className="title-wrap"><span className="kicker">{d.about.kicker}</span><h2 className="display">{d.about.teamTitle}</h2></div>
            <p>{d.about.teamLede}</p>
          </div>
          <div className="pillars" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {d.about.team.map((m, i) => (
              <Reveal key={m.email} delay={i * 80}>
                <div className="pillar" style={{ minHeight: 300, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <span className="n">0{i + 1}</span>
                  <div>
                    <h3>{m.name}</h3>
                    <p style={{ marginBottom: 12 }}>{m.role}</p>
                    <a href={`mailto:${m.email}`} style={{ color: 'var(--gold-light)', fontSize: 13, wordBreak: 'break-all' }}>{m.email}</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div><span className="kicker">{d.home.rfqKicker}</span><h2 className="display">{d.home.rfqTitle}</h2><p style={{ marginTop: 24 }}>{d.home.rfqBody}</p></div>
          <div className="cta-side"><Link href={L('/contact')} className="btn btn-gold">{d.actions.talkToTeam} <ArrowUpRight size={15} /></Link><a className="mail-link" href="mailto:info@mahoorfood.com">info@mahoorfood.com</a></div>
        </div>
      </section>
    </>
  );
}
