'use client';

import { create } from 'zustand';
import type { Product } from '@/lib/types';

interface WishlistState {
  ids: string[];
  toggle: (product: Product) => void;
  has: (id: string) => boolean;
  count: () => number;
}

const STORAGE_KEY = 'sb-wishlist';

function load(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export const useWishlist = create<WishlistState>((set, get) => ({
  ids: load(),
  toggle: (product) => {
    const has = get().ids.includes(product.id);
    const ids = has
      ? get().ids.filter((id) => id !== product.id)
      : [product.id, ...get().ids];
    set({ ids });
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    }
  },
  has: (id) => get().ids.includes(id),
  count: () => get().ids.length,
}));
