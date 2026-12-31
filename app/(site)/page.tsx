import { HomePage } from '@/components/site/HomePage';
import { getFeaturedProducts, getInsights } from '@/lib/public-data';
import { organizationJsonLd, buildMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/site/SiteChrome';
import { getDict } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const d = getDict('en');
  return buildMetadata({ locale: 'en', path: '/', title: `${d.home.title1} ${d.home.title2} — Mahoor Food`, description: d.home.lede });
}

export default function Home() {
  return <><JsonLd data={organizationJsonLd('en')} /><HomePage locale="en" products={getFeaturedProducts(8)} insights={getInsights().slice(0, 3)} /></>;
}
