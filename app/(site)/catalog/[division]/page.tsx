import { notFound } from 'next/navigation';
import { DivisionPage } from '@/components/pages/DivisionPage';
import { getProducts, getProductsByDivision } from '@/lib/public-data';
import { divisionBySlug, DIVISIONS } from '@/data/divisions';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export async function generateStaticParams() { return DIVISIONS.map((d) => ({ division: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ division: string }> }) {
  const { division: slug } = await params; const d = divisionBySlug(slug); if (!d) return {};
  return buildMetadata({ locale: 'en', path: `/catalog/${slug}`, title: d.name, description: d.intro, image: d.image });
}
export default async function DivisionRoute({ params }: { params: Promise<{ division: string }> }) {
  const { division: slug } = await params; const division = divisionBySlug(slug); if (!division) notFound();
  return <DivisionPage locale="en" division={division} products={getProductsByDivision(slug)} />;
}
