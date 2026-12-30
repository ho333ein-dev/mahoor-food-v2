'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { BookOpen, ExternalLink, Maximize2, RefreshCw } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { DIVISIONS } from '@/data/divisions';

type Volume = {
  id: string;
  vol: string;
  title: string;
  subtitle: string;
  url: string;
  cover: string;
  divisionSlug: string;
  contents: string[];
};

export function CatalogueViewer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const L = (p: string) => localePath(locale, p);

  const volumes: Volume[] = [
    {
      id: 'fisheries',
      vol: 'Vol. 01',
      title: d.catalogues.fisheries,
      subtitle: locale === 'ar' ? 'سالمون، قزلآلا، سي باس، روبيان، كافيار وحفش.' : 'Salmon, trout, seabass, shrimp, caviar and sturgeon.',
      url: 'https://mahoorfood.com/wp-content/uploads/flipbook/4/flipBook.html',
      cover: '/assets/images/catalogues/fisheries-cover.png',
      divisionSlug: 'fisheries-caviar',
      contents: locale === 'ar' ? ['سالمون', 'قزلآلا', 'سي باس', 'روبيان فانامي', 'كافيار بلوگا', 'كافيار تايغر (سيفروگا)', 'كافيار سيبيري', 'كافيار أوزونبرون', 'لحم الحفش'] : ['Salmon', 'Trout', 'Seabass', 'Vannamei shrimp', 'Beluga caviar', 'Tiger (Sevruga) caviar', 'Siberian caviar', 'Ozonbrun caviar', 'Sturgeon meat'],
    },
    {
      id: 'orchards',
      vol: 'Vol. 02',
      title: d.catalogues.dried,
      subtitle: locale === 'ar' ? 'زعفران، زركش، فستق، تين، مشمش وفواكه مجففة بالتجميد.' : 'Saffron, barberry, pistachios, figs, apricots and freeze-dried fruit.',
      url: 'https://mahoorfood.com/wp-content/uploads/flipbook/6/flipBook.html',
      cover: '/assets/images/catalogues/dried-fruits-cover.png',
      divisionSlug: 'dried-fruits-nuts',
      contents: locale === 'ar' ? ['زعفران قائنات (سوبر نگین، نگین، پوشال، دسته)', 'زعفران عضوي', 'زركش (پفکی، اناری)', 'فستق (أكبري، أحمدآقايي، كله‌قوچي، فندقي)', 'تين أستهبان (أسود، أصفر ثلاثي الفصول، كمثري)', 'مشمش مجفف', 'فواكه مجففة بالتجميد', 'الگز الفارسي'] : ['Qain saffron — Super Negin, Negin, Pushal, Bunch', 'Organic saffron', 'Barberry — Puffy and Shiny Red', 'Pistachios — Akbari, Ahmad Aghaei, Kole Kochi, Fandoghi', 'Estahban figs — Black, Three-season Yellow, Pear', 'Dried apricots', 'Freeze-dried fruit', 'Persian gaz'],
    },
  ];
  const v = volumes[active];

  return (
    <div>
      <div className="cat-tabs" role="tablist" aria-label="Catalogues">
        {volumes.map((item, i) => (
          <button
            type="button"
            role="tab"
            aria-selected={i === active}
            key={item.id}
            className={`cat-tab${i === active ? ' is-active' : ''}`}
            onClick={() => { setActive(i); setLoaded(false); }}
          >
            <span className="cat-tab-vol">{item.vol}</span>
            <span className="cat-tab-title">{item.title}</span>
          </button>
        ))}
      </div>

      <div className="cat-viewer">
        <aside className="cat-side">
          <div className="cat-side-cover">
            <Image src={v.cover} alt={v.title} width={640} height={860} />
            <span className="cat-side-badge">{v.vol}</span>
          </div>
          <div className="cat-side-copy">
            <span className="kicker">{locale === 'ar' ? 'الكتالوج الرسمي' : 'Official catalogue'}</span>
            <h2>{v.title}</h2>
            <p>{v.subtitle}</p>
            <div className="cat-contents">
              <div className="mono" style={{ color: 'var(--gold-2)', marginBottom: 8 }}>{locale === 'ar' ? 'داخل الكتالوج' : 'Inside this volume'}</div>
              {v.contents.map((c, i) => <div className="cat-content-row" key={c}><span>{String(i + 1).padStart(2, '0')}</span>{c}</div>)}
            </div>
            <div className="cat-side-actions">
              <Link href={L(`/catalog/${v.divisionSlug}`)} className="btn btn-ink btn-sm">{d.actions.viewDivision}</Link>
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm"><ExternalLink size={13} /> {locale === 'ar' ? 'فتح في نافذة جديدة' : 'Open in new tab'}</a>
            </div>
          </div>
        </aside>

        <div className="cat-stage">
          <div className="cat-stage-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><BookOpen size={14} /> {locale === 'ar' ? 'كتاب تفاعلي' : 'Interactive flipbook'} <span className="cat-live-dot" /></div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="cat-icon-btn" onClick={() => setLoaded(false)} aria-label={locale === 'ar' ? 'إعادة تحميل' : 'Reload'}><RefreshCw size={14} /></button>
              <button type="button" className="cat-icon-btn" onClick={() => frameRef.current?.requestFullscreen?.()} aria-label={locale === 'ar' ? 'ملء الشاشة' : 'Fullscreen'}><Maximize2 size={14} /></button>
            </div>
          </div>
          <div className="cat-frame" ref={frameRef}>
            {!loaded && <div className="cat-loader"><span className="cat-spinner" /><span>{locale === 'ar' ? 'جارٍ تحميل الكتالوج…' : 'Opening the catalogue…'}</span></div>}
            <iframe
              key={v.id + String(loaded)}
              src={v.url}
              title={v.title}
              className="cat-iframe"
              onLoad={() => setLoaded(true)}
              allowFullScreen
              loading="lazy"
            />
          </div>
          <div className="cat-stage-foot">
            <span>{locale === 'ar' ? 'الكتالوج الأصلي من موقع ماهور فود، معروض داخل إطار أنيق.' : 'The original Mahoor Food flipbook, presented inside a refined reading frame.'}</span>
            <a href={v.url} target="_blank" rel="noopener noreferrer">{locale === 'ar' ? 'رابط مباشر' : 'Direct link'} <ExternalLink size={11} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
