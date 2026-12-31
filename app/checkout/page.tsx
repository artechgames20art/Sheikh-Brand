import type { Metadata } from 'next';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Complete your SHEIKH BRAND order securely with complimentary worldwide shipping.',
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
