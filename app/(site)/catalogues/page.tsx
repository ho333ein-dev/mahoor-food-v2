import { CataloguesPage } from '@/components/pages/CataloguesPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/catalogues', title: 'Catalogue library', description: 'Read both official Mahoor Food catalogues inside a premium interactive viewer.' }); }
export default function Page() { const page = getPage('catalogues'); if (!page) notFound(); return <CataloguesPage locale="en" page={page} />; }
