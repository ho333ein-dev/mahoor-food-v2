export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { getProducts, getInsights } from '@/lib/public-data';
import { DIVISIONS } from '@/data/divisions';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ['/', '/about', '/catalog', '/services', '/private-label', '/quality', '/catalogues', '/insights', '/contact', '/rfq', '/privacy', '/terms'];
  const entries: MetadataRoute.Sitemap = [];
  for (const path of staticPaths) {
    const arPath = path === '/' ? '/ar' : `/ar${path}`;
    entries.push({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency: 'weekly', priority: path === '/' ? 1 : 0.8, alternates: { languages: { en: `${SITE_URL}${path}`, ar: `${SITE_URL}${arPath}` } } });
    entries.push({ url: `${SITE_URL}${arPath}`, lastModified: now, changeFrequency: 'weekly', priority: path === '/' ? 0.9 : 0.7, alternates: { languages: { en: `${SITE_URL}${path}`, ar: `${SITE_URL}${arPath}` } } });
  }
  for (const d of DIVISIONS) {
    entries.push({ url: `${SITE_URL}/catalog/${d.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.8, alternates: { languages: { en: `${SITE_URL}/catalog/${d.slug}`, ar: `${SITE_URL}/ar/catalog/${d.slug}` } } });
    entries.push({ url: `${SITE_URL}/ar/catalog/${d.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.7, alternates: { languages: { en: `${SITE_URL}/catalog/${d.slug}`, ar: `${SITE_URL}/ar/catalog/${d.slug}` } } });
  }
  for (const p of getProducts()) {
    entries.push({ url: `${SITE_URL}/product/${p.slug}`, lastModified: now, changeFrequency: 'monthly', priority: p.featured ? 0.8 : 0.7, alternates: { languages: { en: `${SITE_URL}/product/${p.slug}`, ar: `${SITE_URL}/ar/product/${p.slug}` } } });
    entries.push({ url: `${SITE_URL}/ar/product/${p.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.6, alternates: { languages: { en: `${SITE_URL}/product/${p.slug}`, ar: `${SITE_URL}/ar/product/${p.slug}` } } });
  }
  for (const n of getInsights()) {
    const date = new Date(n.date);
    entries.push({ url: `${SITE_URL}/insights/${n.slug}`, lastModified: date, changeFrequency: 'monthly', priority: 0.6, alternates: { languages: { en: `${SITE_URL}/insights/${n.slug}`, ar: `${SITE_URL}/ar/insights/${n.slug}` } } });
    entries.push({ url: `${SITE_URL}/ar/insights/${n.slug}`, lastModified: date, changeFrequency: 'monthly', priority: 0.5, alternates: { languages: { en: `${SITE_URL}/insights/${n.slug}`, ar: `${SITE_URL}/ar/insights/${n.slug}` } } });
  }
  return entries;
}

