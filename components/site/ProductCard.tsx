import Image from 'next/image';
import Link from 'next/link';
import { getDict, localePath, type Locale } from '@/lib/i18n';
import { divisionBySlug } from '@/data/divisions';
import type { Product } from '@/lib/types';
import { AddToRfq } from './AddToRfq';

export function ProductCard({ product, locale, priority = false }: { product: Product; locale: Locale; priority?: boolean }) {
  const dict = getDict(locale);
  const div = divisionBySlug(product.divisionSlug);
  const name = locale === 'ar' ? product.nameAr || product.name : product.name;
  const short = locale === 'ar' ? product.shortAr || product.short : product.short;
  const family = locale === 'ar' ? product.familyAr || product.family : product.family;
  const image = product.images[0] || '/assets/images/atmosphere/hero_desktop_v2.webp';
  return (
    <article className="pcard">
      <Link href={localePath(locale, `/product/${product.slug}`)} className="pcard-media" aria-label={`${dict.actions.viewProduct}: ${name}`}>
        <Image src={image} alt={`${name} — ${family}`} fill sizes="(max-width: 760px) 50vw, (max-width: 1200px) 33vw, 25vw" quality={85} priority={priority} />
        {product.images[1] && <Image src={product.images[1]} alt="" aria-hidden="true" fill sizes="(max-width: 760px) 50vw, (max-width: 1200px) 33vw, 25vw" quality={80} className="pcard-img-alt" />}
        <span className="pcard-tag">{locale === 'ar' ? div?.nameAr : div?.name}</span>
        <span className="pcard-gallery">{String(product.images.length).padStart(2, '0')} {locale === 'ar' ? 'صور' : 'photos'}</span>
      </Link>
      <div className="pcard-body">
        <div className="pcard-meta">
          <span>{family}</span>
          <span>{product.source === 'catalogue' ? (locale === 'ar' ? 'دفعة كتالوج' : 'Catalogue lot') : (locale === 'ar' ? 'تشكيلة' : 'Range')}</span>
        </div>
        <h3 className="pcard-title"><Link href={localePath(locale, `/product/${product.slug}`)}>{name}</Link></h3>
        <p className="pcard-short">{short}</p>
        <AddToRfq locale={locale} slug={product.slug} name={name} image={image} divisionSlug={product.divisionSlug} divisionName={locale === 'ar' ? div?.nameAr || '' : div?.name || ''} className="btn btn-outline btn-sm" />
      </div>
    </article>
  );
}
