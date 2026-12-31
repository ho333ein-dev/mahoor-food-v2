import { ContentPage } from '@/components/pages/ContentPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/services', title: 'Export services', description: 'Sourcing, consolidation, documentation and cold-chain coordination for Iranian food exports.' }); }
export default function Page() { const page = getPage('services'); if (!page) notFound(); return <ContentPage locale="en" page={page} />; }
