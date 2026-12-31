export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string; // category slug
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  colors: ProductColor[];
  specs: ProductSpec[];
  featured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isExclusive: boolean;
  rating: number;
  reviewCount: number;
  stock: number;
  has3D: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface CartItem {
  productId: string;
  lineId: string; // unique line id
  name: string;
  price: number;
  image: string;
  color: string;
  quantity: number;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
}

export interface ShippingInfo {
  address: string;
  city: string;
  postalCode: string;
  country: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  customer: CustomerInfo;
  shipping: ShippingInfo;
  paymentMethod: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  whatsappMessage: string;
  whatsappSent: boolean;
  createdAt: string;
}
