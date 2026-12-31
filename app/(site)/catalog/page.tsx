import { CatalogPage } from '@/components/pages/CatalogPage';
import { getProducts } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { getDict } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const d = getDict('en');
  return buildMetadata({ locale: 'en', path: '/catalog', title: 'Complete product catalogue', description: 'Explore Mahoor Food’s five Iranian food export divisions and add products to a request for quotation.' });
}
export default function Catalog() { return <CatalogPage locale="en" products={getProducts()} />; }
