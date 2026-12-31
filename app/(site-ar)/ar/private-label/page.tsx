import { ContentPage } from '@/components/pages/ContentPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/private-label', title: 'العلامة الخاصة و OEM', description: 'ابنِ مجموعة غذاء إيراني بعلامتك الخاصة حول سوقك وعبوتك وتصميمك.' }); }
export default function Page() { const page = getPage('private-label'); if (!page) notFound(); return <ContentPage locale="ar" page={page} />; }
