import { CatalogPage } from '@/components/pages/CatalogPage';
import { getProducts } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/catalog', title: 'كتالوج المنتجات الكامل', description: 'استكشف أقسام ماهور فود الخمسة وأضف المنتجات إلى طلب عرض سعر.' }); }
export default function ArabicCatalog() { return <CatalogPage locale="ar" products={getProducts()} />; }
