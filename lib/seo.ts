import type { Metadata } from 'next';
import type { Locale } from './i18n';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
export const SITE_NAME = 'Mahoor Food';
export const DEFAULT_OG = '/assets/images/atmosphere/hero_desktop_v2.webp';

type MetaInput = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
};

export function buildMetadata({ locale, path, title, description, image, type = 'website', noIndex }: MetaInput): Metadata {
  const enPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const arPath = enPath === '/' ? '/ar' : `/ar${enPath}`;
  const canonicalPath = locale === 'ar' ? arPath : enPath;
  const url = `${SITE_URL}${canonicalPath}`;
  const ogImage = `${SITE_URL}${image || DEFAULT_OG}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'en': `${SITE_URL}${enPath}`,
        'ar': `${SITE_URL}${arPath}`,
        'x-default': `${SITE_URL}${enPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_SA'],
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function organizationJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: locale === 'ar' ? 'ماهور فود' : 'Mahoor Food',
    alternateName: 'Mahoor Food',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/images/atmosphere/hero_desktop_v2.webp`,
    email: 'info@mahoorfood.com',
    telephone: '+98-913-739-3628',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Imam Ali Boulevard, Monzariyeh',
      addressLocality: 'Shahrekord',
      addressRegion: 'Chaharmahal & Bakhtiari',
      addressCountry: 'IR',
    },
    sameAs: ['https://www.linkedin.com/in/mahoor-food'],
    knowsLanguage: ['en', 'ar', 'ru', 'tr'],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}
