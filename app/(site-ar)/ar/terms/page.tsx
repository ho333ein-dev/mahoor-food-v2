import { LegalPage } from '@/components/pages/LegalPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/terms', title: 'شروط الاستخدام', description: 'شروط استخدام موقع ماهور فود.' }); }
export default function Page() { return <LegalPage locale="ar" kind="terms" />; }
