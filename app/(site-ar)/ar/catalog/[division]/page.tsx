import { notFound } from 'next/navigation';
import { DivisionPage } from '@/components/pages/DivisionPage';
import { getProductsByDivision } from '@/lib/public-data';
import { divisionBySlug, DIVISIONS } from '@/data/divisions';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateStaticParams() { return DIVISIONS.map((d) => ({ division: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ division: string }> }) { const { division: slug } = await params; const d = divisionBySlug(slug); if (!d) return {}; return buildMetadata({ locale: 'ar', path: '/catalog/' + slug, title: d.nameAr, description: d.introAr, image: d.image }); }
export default async function Page({ params }: { params: Promise<{ division: string }> }) { const { division: slug } = await params; const division = divisionBySlug(slug); if (!division) notFound(); return <DivisionPage locale="ar" division={division} products={getProductsByDivision(slug)} />; }
