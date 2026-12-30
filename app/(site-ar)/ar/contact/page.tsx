import { ContactPage } from '@/components/pages/ContactPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'ar', path: '/contact', title: 'اتصل بنا', description: 'تواصل مع مكتب التصدير في ماهور فود.' }); }
export default function Page() { return <ContactPage locale="ar" />; }
