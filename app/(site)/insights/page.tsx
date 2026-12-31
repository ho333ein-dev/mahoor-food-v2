import { InsightsPage } from '@/components/pages/InsightsPage';
import { getInsights } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/insights', title: 'Food & export insights', description: 'Field notes on origin, specifications and international buying.' }); }
export default function Page() { return <InsightsPage locale="en" insights={getInsights()} />; }
