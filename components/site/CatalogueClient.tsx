'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Eye, Search, SlidersHorizontal, X } from 'lucide-react';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { AddToRfq } from './AddToRfq';

export type CatalogItem = {
  slug: string;
  name: string;
  family: string;
  divisionSlug: string;
  divisionName: string;
  short: string;
  image: string;
  imageAlt: string;
  imageCount: number;
  origin: string;
  packaging: string;
  characteristics: string[];
};

type Props = {
  locale: Locale;
  items: CatalogItem[];
  divisions: { slug: string; name: string }[];
  initialDivision?: string;
  showDivisionFilter?: boolean;
};

export function CatalogueClient({ locale, items, divisions, initialDivision = 'all', showDivisionFilter = true }: Props) {
  const d = getDict(locale);
  const [query, setQuery] = useState('');
  const [division, setDivision] = useState(initialDivision);
  const [family, setFamily] = useState('all');
  const [sort, setSort] = useState('curated');
  const [quick, setQuick] = useState<CatalogItem | null>(null);
  useEffect(() => {
    if (!quick) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setQuick(null); };
    window.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = ''; };
  }, [quick]);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const families = useMemo(() => {
    const pool = division === 'all' ? items : items.filter((i) => i.divisionSlug === division);
    return Array.from(new Set(pool.map((i) => i.family))).sort();
  }, [items, division]);

  const filtered = useMemo(() => {
    let out = items.filter((item) => {
      if (division !== 'all' && item.divisionSlug !== division) return false;
      if (family !== 'all' && item.family !== family) return false;
      if (deferredQuery) {
        const hay = `${item.name} ${item.family} ${item.divisionName} ${item.short}`.toLowerCase();
        if (!hay.includes(deferredQuery)) return false;
      }
      return true;
    });
    if (sort === 'name') out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [items, division, family, sort, deferredQuery]);

  const reset = () => {
    setQuery('');
    setFamily('all');
    setSort('curated');
    if (showDivisionFilter) setDivision('all');
  };

  const activeDivisionName = divisions.find((x) => x.slug === division)?.name;

  return (
    <div>
      <div className="catalog-tools">
        <div className="catalog-tool search">
          <label htmlFor="catalog-search">{d.labels.search}</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Search size={16} aria-hidden="true" style={{ color: 'var(--gold-2)', flexShrink: 0 }} />
            <input id="catalog-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={locale === 'ar' ? 'ابحث بالاسم أو العائلة…' : 'Search by name, family or use…'} />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search" style={{ border: 0, background: 'transparent', padding: 0 }}><X size={15} /></button>}
          </div>
        </div>
        <div className="catalog-tool">
          <label htmlFor="catalog-family">{d.labels.filterFamily}</label>
          <select id="catalog-family" value={family} onChange={(e) => setFamily(e.target.value)}>
            <option value="all">{d.labels.allFamilies}</option>
            {families.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <div className="catalog-tool">
          <label htmlFor="catalog-sort">{d.labels.sort}</label>
          <select id="catalog-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="curated">{d.labels.sortCurated}</option>
            <option value="name">{d.labels.sortName}</option>
          </select>
        </div>
        <div className="catalog-tool" style={{ justifyContent: 'center' }}>
          <span className="mono" style={{ color: 'var(--muted)', fontSize: 9.5 }}><SlidersHorizontal size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />{filtered.length} {d.labels.results}</span>
          <button type="button" onClick={reset} style={{ border: 0, background: 'transparent', padding: 0, textAlign: 'left', fontSize: 12, color: 'var(--gold-2)', textDecoration: 'underline', textUnderlineOffset: 3 }}>{d.labels.resetFilters}</button>
        </div>
      </div>

      {showDivisionFilter && (
        <div className="filter-chips" style={{ marginTop: 22 }}>
          <button type="button" className={`filter-chip${division === 'all' ? ' is-active' : ''}`} onClick={() => { setDivision('all'); setFamily('all'); }}>{d.labels.allDivisions}</button>
          {divisions.map((div) => (
            <button type="button" key={div.slug} className={`filter-chip${division === div.slug ? ' is-active' : ''}`} onClick={() => { setDivision(div.slug); setFamily('all'); }}>{div.name}</button>
          ))}
        </div>
      )}

      <div className="catalog-count">
        <span>{activeDivisionName ? `${activeDivisionName} — ` : ''}{filtered.length} {d.labels.products}</span>
        <span>{locale === 'ar' ? 'ماهور فود · تشكيلة التصدير' : 'Mahoor Food · export range'}</span>
      </div>

      {filtered.length === 0 ? (
        <div className="catalog-empty"><p>{d.labels.noResults}</p><button type="button" className="btn btn-outline" onClick={reset}>{d.labels.resetFilters}</button></div>
      ) : (
        <div className="catalog-grid">
          {filtered.map((item, i) => (
            <article className="pcard" key={item.slug}>
              <Link href={localePath(locale, `/product/${item.slug}`)} className="pcard-media" aria-label={`${d.actions.viewProduct}: ${item.name}`}>
                <Image src={item.image} alt={`${item.name} — ${item.family}`} fill sizes="(max-width: 760px) 50vw, (max-width: 1200px) 33vw, 25vw" quality={85} priority={i < 4} />
                {item.imageAlt && <Image src={item.imageAlt} alt="" aria-hidden="true" fill sizes="(max-width: 760px) 50vw, (max-width: 1200px) 33vw, 25vw" quality={80} className="pcard-img-alt" />}
                <span className="pcard-tag">{item.divisionName}</span>
                <span className="pcard-gallery">{String(item.imageCount).padStart(2, '0')} {locale === 'ar' ? 'صور' : 'photos'}</span>
              </Link>
              <button type="button" className="pcard-qv" onClick={() => setQuick(item)} aria-label={`${locale === 'ar' ? 'عرض سريع' : 'Quick view'}: ${item.name}`}><Eye size={14} /></button>
              <div className="pcard-body">
                <div className="pcard-meta"><span>{item.family}</span><span>{String(i + 1).padStart(2, '0')}</span></div>
                <h3 className="pcard-title"><Link href={localePath(locale, `/product/${item.slug}`)}>{item.name}</Link></h3>
                <p className="pcard-short">{item.short}</p>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginTop: 14 }}>
                  <AddToRfq locale={locale} slug={item.slug} name={item.name} image={item.image} divisionSlug={item.divisionSlug} divisionName={item.divisionName} className="btn btn-outline btn-sm" />
                  <button type="button" className="qv-link" onClick={() => setQuick(item)}>{locale === 'ar' ? 'نظرة سريعة' : 'Quick view'}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {quick && (
        <div className="qv-overlay" role="dialog" aria-modal="true" aria-label={quick.name} onClick={() => setQuick(null)}>
          <div className="qv-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="qv-close" onClick={() => setQuick(null)} aria-label={d.labels.close}><X size={18} /></button>
            <div className="qv-media"><Image src={quick.image} alt={`${quick.name} — ${quick.family}`} fill sizes="(max-width: 760px) 100vw, 420px" /></div>
            <div className="qv-body">
              <span className="kicker">{quick.divisionName} — {quick.family}</span>
              <h2>{quick.name}</h2>
              <p className="qv-short">{quick.short}</p>
              <div className="qv-facts">
                <div className="qv-fact"><div className="k">{d.labels.origin}</div><div className="v">{quick.origin}</div></div>
                <div className="qv-fact"><div className="k">{d.labels.packaging}</div><div className="v">{quick.packaging}</div></div>
                {quick.characteristics.slice(0, 2).map((c) => <div className="qv-fact" key={c}><div className="k">{d.labels.characteristics}</div><div className="v">{c}</div></div>)}
              </div>
              <div className="qv-actions">
                <AddToRfq locale={locale} slug={quick.slug} name={quick.name} image={quick.image} divisionSlug={quick.divisionSlug} divisionName={quick.divisionName} className="btn btn-ink btn-sm" />
                <Link href={localePath(locale, `/product/${quick.slug}`)} className="btn btn-outline btn-sm">{d.actions.viewProduct} <ArrowUpRight size={13} /></Link>
              </div>
              <Link href={localePath(locale, `/product/${quick.slug}`)} className="qv-detail-link">{locale === 'ar' ? 'عرض الصور والمواصفات الكاملة' : 'See the full album and specification'}</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
