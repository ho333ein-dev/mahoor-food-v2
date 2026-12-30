import { RfqPage } from '@/components/pages/RfqPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/rfq', title: 'Request for quotation', description: 'Collect products and send a specification-led request for quotation to Mahoor Food.' }); }
export default function Page() { return <RfqPage locale="en" />; }
