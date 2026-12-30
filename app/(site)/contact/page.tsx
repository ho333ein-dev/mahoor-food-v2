import { ContactPage } from '@/components/pages/ContactPage';
import { buildMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return buildMetadata({ locale: 'en', path: '/contact', title: 'Contact us', description: 'Talk to the Mahoor Food export desk about products, specifications and quotations.' }); }
export default function Page() { return <ContactPage locale="en" />; }
