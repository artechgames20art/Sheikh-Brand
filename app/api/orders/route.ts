import { NextRequest, NextResponse } from 'next/server';
import { generateOrderNumber, getOrders, getProductById, saveOrder, updateOrder } from '@/lib/data';
import { ADMIN_COOKIE, verifyAdminToken } from '@/lib/auth';
import { buildOrderMessage, dispatchOrderToWhatsApp } from '@/lib/whatsapp';
import type { CartItem, CustomerInfo, Order, ShippingInfo } from '@/lib/types';

export const dynamic = 'force-dynamic';

const SHIPPING_THRESHOLD = 15000;
const SHIPPING_FEE = 800;

interface OrderLineInput {
  productId: string;
  color: string;
  quantity: number;
}

export async function GET(request: NextRequest) {
  if (!verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ orders: getOrders() });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      items: OrderLineInput[];
      customer: CustomerInfo;
      shipping: ShippingInfo;
      paymentMethod: string;
    };

    const { items, customer, shipping, paymentMethod } = body;
    if (!items?.length || !customer?.fullName || !customer?.email || !customer?.phone || !shipping?.address) {
      return NextResponse.json({ error: 'Missing order details' }, { status: 400 });
    }

    // validate and re-price server-side from the catalogue
    const cartItems: CartItem[] = [];
    for (const line of items) {
      const product = getProductById(line.productId);
      if (!product) {
        return NextResponse.json({ error: `Unknown product: ${line.productId}` }, { status: 400 });
      }
      const quantity = Math.max(1, Math.min(99, Math.floor(line.quantity)));
      cartItems.push({
        lineId: `${product.id}-${Math.random().toString(36).slice(2, 8)}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0] || '',
        color: line.color || '',
        quantity,
      });
    }

    const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shippingCost = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
    const total = subtotal + shippingCost;

    const order: Order = {
      id: `o-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      orderNumber: generateOrderNumber(),
      items: cartItems,
      customer,
      shipping,
      paymentMethod,
      subtotal,
      shippingCost,
      total,
      status: 'pending',
      whatsappMessage: '',
      whatsappSent: false,
      createdAt: new Date().toISOString(),
    };
    order.whatsappMessage = buildOrderMessage(order);

    // dispatch to WhatsApp webhook when configured (fire and forget)
    dispatchOrderToWhatsApp(order)
      .then((sent) => {
        if (sent) {
          updateOrder(order.id, { whatsappSent: true });
        }
      })
      .catch(() => {});

    saveOrder(order);
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 400 });
  }
}
