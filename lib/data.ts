import fs from 'fs';
import path from 'path';
import type { Category, Order, Product, ProductSpec, OrderStatus } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json');

export const MEDIA_DIR = path.join(DATA_DIR, 'media');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJson<T>(file: string, fallback: T): T {
  try {
    if (!fs.existsSync(file)) return fallback;
    const raw = fs.readFileSync(file, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(file: string, data: unknown) {
  ensureDataDir();
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

/* ------------------------------- Products --------------------------------- */

export function getProducts(): Product[] {
  return readJson<Product[]>(PRODUCTS_FILE, []);
}

export function saveProducts(products: Product[]) {
  writeJson(PRODUCTS_FILE, products);
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}

export function upsertProduct(product: Product): Product {
  const products = getProducts();
  const idx = products.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    products[idx] = product;
  } else {
    products.unshift(product);
  }
  saveProducts(products);
  return product;
}

export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  saveProducts(next);
  return true;
}

/* ------------------------------- Categories ------------------------------ */

const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'cat-watches',
    name: 'Watches',
    slug: 'watches',
    description:
      'Precision-crafted timepieces forged from the finest materials — the heart of the SHEIKH BRAND legacy.',
  },
  {
    id: 'cat-accessories',
    name: 'Premium Accessories',
    slug: 'premium-accessories',
    description:
      'Finishing touches that complete the statement — leather, gold and craftsmanship in every detail.',
  },
];

export function getCategories(): Category[] {
  ensureDataDir();
  const stored = readJson<Category[]>(CATEGORIES_FILE, []);
  if (stored.length === 0) {
    writeJson(CATEGORIES_FILE, DEFAULT_CATEGORIES);
    return DEFAULT_CATEGORIES;
  }
  return stored;
}

export function saveCategories(categories: Category[]) {
  writeJson(CATEGORIES_FILE, categories);
}

export function upsertCategory(category: Category): Category {
  const categories = getCategories();
  const idx = categories.findIndex((c) => c.id === category.id);
  if (idx >= 0) categories[idx] = category;
  else categories.push(category);
  saveCategories(categories);
  return category;
}

export function deleteCategory(id: string): boolean {
  const categories = getCategories();
  const next = categories.filter((c) => c.id !== id);
  if (next.length === categories.length) return false;
  saveCategories(next);
  return true;
}

/* -------------------------------- Orders --------------------------------- */

export function getOrders(): Order[] {
  return readJson<Order[]>(ORDERS_FILE, []);
}

export function getOrderById(id: string): Order | undefined {
  return getOrders().find((o) => o.id === id);
}

export function saveOrder(order: Order): Order {
  const orders = getOrders();
  orders.unshift(order);
  writeJson(ORDERS_FILE, orders);
  return order;
}

export function updateOrder(
  id: string,
  patch: Partial<Pick<Order, 'status' | 'whatsappSent'>>
): Order | undefined {
  const orders = getOrders();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx < 0) return undefined;
  orders[idx] = { ...orders[idx], ...patch };
  writeJson(ORDERS_FILE, orders);
  return orders[idx];
}

export function setOrderStatus(id: string, status: OrderStatus): Order | undefined {
  return updateOrder(id, { status });
}

export function generateOrderNumber(): string {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `SB-${n}`;
}

/* ------------------------------- Helpers --------------------------------- */

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function makeSpec(label: string, value: string): ProductSpec {
  return { label, value };
}
