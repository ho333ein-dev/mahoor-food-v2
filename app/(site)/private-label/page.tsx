import { ContentPage } from '@/components/pages/ContentPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/private-label', title: 'Private label & OEM', description: 'Build a private-label Iranian food range around your market, pack and artwork.' }); }
export default function Page() { const page = getPage('private-label'); if (!page) notFound(); return <ContentPage locale="en" page={page} />; }
