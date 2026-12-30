import { LegalPage } from '@/components/pages/LegalPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/privacy', title: 'سياسة الخصوصية', description: 'كيف تتعامل ماهور فود مع بيانات الاستفسارات.' }); }
export default function Page() { return <LegalPage locale="ar" kind="privacy" />; }
