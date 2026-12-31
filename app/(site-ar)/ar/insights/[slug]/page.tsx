import { InsightPage } from '@/components/pages/InsightsPage';
import { getInsightBySlug, getInsights } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateStaticParams() { return getInsights().map((i) => ({ slug: i.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const insight = getInsightBySlug(slug); if (!insight) return {}; return buildMetadata({ locale: 'ar', path: '/insights/' + slug, title: '' + (insight.titleAr || insight.title), description: insight.excerptAr || insight.excerpt, image: insight.cover, type: 'article' }); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const insight = getInsightBySlug(slug); if (!insight) notFound(); return <InsightPage locale="ar" insight={insight} />; }
