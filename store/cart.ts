'use client';

import { create } from 'zustand';
import type { CartItem, Product } from '@/lib/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  lastAdded: string | null;
  add: (product: Product, color?: string, quantity?: number) => void;
  remove: (lineId: string) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  totalItems: () => number;
  subtotal: () => number;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  lastAdded: null,

  add: (product, color, quantity = 1) => {
    const existing = get().items.find(
      (i) => i.productId === product.id && i.color === (color || '')
    );
    let items: CartItem[];
    if (existing) {
      items = get().items.map((i) =>
        i.lineId === existing.lineId
          ? { ...i, quantity: Math.min(i.quantity + quantity, 99) }
          : i
      );
    } else {
      const lineId = `${product.id}-${Math.random().toString(36).slice(2, 8)}`;
      items = [
        ...get().items,
        {
          lineId,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0] || '',
          color: color || '',
          quantity,
        },
      ];
    }
    set({ items, lastAdded: product.id, isOpen: true });
  },

  remove: (lineId) => set({ items: get().items.filter((i) => i.lineId !== lineId) }),

  setQuantity: (lineId, quantity) =>
    set({
      items: get()
        .items.map((i) =>
          i.lineId === lineId
            ? { ...i, quantity: Math.max(1, Math.min(99, quantity)) }
            : i
        )
        .filter((i) => i.quantity > 0),
    }),

  clear: () => set({ items: [] }),

  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set({ isOpen: !get().isOpen }),

  totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
  subtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
}));
