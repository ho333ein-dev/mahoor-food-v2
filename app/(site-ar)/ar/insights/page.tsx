import { InsightsPage } from '@/components/pages/InsightsPage';
import { getInsights } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/insights', title: 'مقالات الغذاء والتصدير', description: 'ملاحظات ميدانية حول المصدر والمواصفات والشراء الدولي.' }); }
export default function Page() { return <InsightsPage locale="ar" insights={getInsights()} />; }
