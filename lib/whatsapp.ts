import type { Order } from './types';
import { formatPrice } from './format';

export const WA_NUMBER: string | undefined = process.env.WA_NUMBER;
export const WA_WEBHOOK_URL: string | undefined = process.env.WA_WEBHOOK_URL;

export function buildOrderMessage(order: Order): string {
  const lines = [
    '🏅 *SHEIKH BRAND — NEW ORDER*',
    `📋 Order ${order.orderNumber}`,
    `👤 ${order.customer.fullName} (${order.customer.phone})`,
    '',
    '🛒 *Items:*',
  ];
  for (const item of order.items) {
    lines.push(
      `• ${item.name} — ${item.color || 'Standard'} × ${item.quantity} — ${formatPrice(
        item.price * item.quantity
      )}`
    );
  }
  lines.push(
    '',
    `📍 ${order.shipping.address}, ${order.shipping.city}, ${order.shipping.postalCode}, ${order.shipping.country}`,
    `💳 Payment: ${order.paymentMethod}`,
    `💰 Total: ${formatPrice(order.total)} (incl. shipping)`,
    '',
    'Our concierge will reach out shortly to confirm. Thank you for choosing SHEIKH BRAND.',
  );
  return lines.join('\n');
}

export function whatsappLink(message: string): string {
  if (!WA_NUMBER) return '';
  const cleanNumber = WA_NUMBER.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Sends the order to the configured WhatsApp webhook.
 * Configure WA_WEBHOOK_URL to point at your WhatsApp business integration
 * (e.g. a Twilio / Meta Cloud API wrapper). When unset, the order message is
 * persisted and surfaced on the confirmation page + admin dashboard instead.
 */
export async function dispatchOrderToWhatsApp(order: Order): Promise<boolean> {
  const message = buildOrderMessage(order);
  if (WA_WEBHOOK_URL) {
    try {
      const res = await fetch(WA_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: WA_NUMBER,
          text: message,
          order: order.orderNumber,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }
  return false;
}
