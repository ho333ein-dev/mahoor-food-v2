import { LegalPage } from '@/components/pages/LegalPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/terms', title: 'Terms of use', description: 'Terms for using the Mahoor Food website.' }); }
export default function Page() { return <LegalPage locale="en" kind="terms" />; }
