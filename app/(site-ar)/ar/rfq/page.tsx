import { RfqPage } from '@/components/pages/RfqPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/rfq', title: 'طلب عرض سعر', description: 'اجمع المنتجات وأرسل طلب عرض سعر إلى ماهور فود.' }); }
export default function Page() { return <RfqPage locale="ar" />; }
