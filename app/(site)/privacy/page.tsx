import { LegalPage } from '@/components/pages/LegalPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/privacy', title: 'Privacy policy', description: 'How Mahoor Food handles enquiry data.' }); }
export default function Page() { return <LegalPage locale="en" kind="privacy" />; }
