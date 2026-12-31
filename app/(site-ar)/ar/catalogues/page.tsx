import { CataloguesPage } from '@/components/pages/CataloguesPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/catalogues', title: 'مكتبة الكتالوجات', description: 'اقرأ كتالوجي ماهور فود الرسميين داخل عارض تفاعلي أنيق.' }); }
export default function Page() { const page = getPage('catalogues'); if (!page) notFound(); return <CataloguesPage locale="ar" page={page} />; }
