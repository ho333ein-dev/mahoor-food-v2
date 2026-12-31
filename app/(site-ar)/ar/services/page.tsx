import { ContentPage } from '@/components/pages/ContentPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/services', title: 'خدمات التصدير', description: 'التوريد والتجميع والوثائق وتنسيق سلسلة التبريد لصادرات الغذاء الإيراني.' }); }
export default function Page() { const page = getPage('services'); if (!page) notFound(); return <ContentPage locale="ar" page={page} />; }
