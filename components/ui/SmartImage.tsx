'use client';

import Image from 'next/image';
import { cn } from '@/lib/cn';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/** Uses next/image for static assets, plain <img> for runtime /media uploads. */
export function SmartImage({ src, alt, className, sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw', priority }: SmartImageProps) {
  const isMedia = src.startsWith('/media/');
  if (isMedia) {
    return <img src={src} alt={alt} className={className} loading="lazy" />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn('object-cover', className)}
    />
  );
}
