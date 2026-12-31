import type { Metadata } from 'next';
import { FAQContent } from '@/components/pages/FAQContent';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers on ordering, shipping, returns, warranty and care for SHEIKH BRAND pieces.',
};

export default function FAQPage() {
  return <FAQContent />;
}
