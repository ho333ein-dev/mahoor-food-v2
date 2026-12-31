import { ContentPage } from '@/components/pages/ContentPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/quality', title: 'Quality & documentation', description: 'How Mahoor Food verifies specifications, shares documents and builds a chain of evidence.' }); }
export default function Page() { const page = getPage('quality'); if (!page) notFound(); return <ContentPage locale="en" page={page} />; }
