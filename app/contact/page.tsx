import type { Metadata } from 'next';
import { ContactContent } from '@/components/pages/ContactContent';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Reach the SHEIKH BRAND concierge — for orders, bespoke requests, servicing and care.',
};

export default function ContactPage() {
  return <ContactContent />;
}
