import type { Metadata } from 'next';
import './globals.css';

import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/jost/600.css';

import { Navbar } from '@/components/Layout/Navbar';
import { Footer } from '@/components/Layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { SmoothScroll } from '@/components/Layout/SmoothScroll';
import { Suspense } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://sheikhbrand.com'),
  title: {
    default: 'SHEIKH BRAND — Elevate Your Style',
    template: '%s · SHEIKH BRAND',
  },
  description:
    'SHEIKH BRAND — a legacy of precision craftsmanship. Discover luxury timepieces and premium accessories crafted from the finest materials. Complimentary worldwide shipping.',
  keywords: [
    'SHEIKH BRAND',
    'luxury watches',
    'premium accessories',
    'champagne gold watch',
    'luxury e-commerce',
    'Pakistan luxury brand',
  ],
  openGraph: {
    title: 'SHEIKH BRAND — Elevate Your Style',
    description: 'Discover luxury. Define your identity. A legacy of precision craftsmanship since 1985.',
    type: 'website',
    siteName: 'SHEIKH BRAND',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ivory-50">
        <SmoothScroll />
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
