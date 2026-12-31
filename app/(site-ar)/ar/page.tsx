import { HomePage } from '@/components/site/HomePage';
import { getFeaturedProducts, getInsights } from '@/lib/public-data';
import { organizationJsonLd, buildMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/site/SiteChrome';
import { getDict } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const d = getDict('ar');
  return buildMetadata({ locale: 'ar', path: '/', title: `${d.home.title1} ${d.home.title2} — ماهور فود`, description: d.home.lede });
}

export default function ArabicHome() {
  return <><JsonLd data={organizationJsonLd('ar')} /><HomePage locale="ar" products={getFeaturedProducts(8)} insights={getInsights().slice(0, 3)} /></>;
}
