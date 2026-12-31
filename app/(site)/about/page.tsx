import { AboutPage } from '@/components/pages/AboutPage';
import { getPage } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/about', title: 'About Mahoor Food', description: 'Meet the Iranian food trading and export house behind the Mahoor Food range.' }); }
export default function About() { const page = getPage('about'); if (!page) notFound(); return <AboutPage locale="en" page={page} />; }
