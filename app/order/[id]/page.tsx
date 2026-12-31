import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getOrderById } from '@/lib/data';
import { OrderConfirmation } from '@/components/order/OrderConfirmation';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const order = getOrderById(params.id);
  return {
    title: order ? `Order ${order.orderNumber}` : 'Order',
    description: 'Your SHEIKH BRAND order confirmation and WhatsApp details.',
  };
}

export default function OrderConfirmationPage({ params }: { params: { id: string } }) {
  const order = getOrderById(params.id);
  if (!order) notFound();
  return <OrderConfirmation order={order} />;
}
