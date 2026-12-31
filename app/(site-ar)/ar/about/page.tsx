import { AboutPage } from '@/components/pages/AboutPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/about', title: 'عن ماهور فود', description: 'تعرّف على بيت التجارة والتصدير الإيراني وراء مجموعة ماهور فود.' }); }
export default function ArabicAbout() { const page = getPage('about'); if (!page) notFound(); return <AboutPage locale="ar" page={page} />; }
