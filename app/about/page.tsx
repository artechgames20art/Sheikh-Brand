import type { Metadata } from 'next';
import { AboutContent } from '@/components/pages/AboutContent';

export const metadata: Metadata = {
  title: 'About Sheikh Brand',
  description:
    'Discover the legacy of SHEIKH BRAND — four decades of precision craftsmanship, founded in Lahore and crafted for the world.',
};

export default function AboutPage() {
  return <AboutContent />;
}
