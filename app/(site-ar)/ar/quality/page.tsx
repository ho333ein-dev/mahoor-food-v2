import { ContentPage } from '@/components/pages/ContentPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/quality', title: 'الجودة والوثائق', description: 'كيف تتحقق ماهور فود من المواصفات وتشارك الوثائق وتبني سلسلة من الأدلة.' }); }
export default function Page() { const page = getPage('quality'); if (!page) notFound(); return <ContentPage locale="ar" page={page} />; }
