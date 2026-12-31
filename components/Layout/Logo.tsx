'use client';

import Link from 'next/link';
import { cn } from '@/lib/cn';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  light?: boolean;
}

/** SHEIKH BRAND identity — gold diamond monogram + serif wordmark. */
export function Logo({ className, showWordmark = true, light = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-3', className)}
      aria-label="SHEIKH BRAND home"
    >
      <span className="relative inline-flex h-11 w-11 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
          <defs>
            <linearGradient id="sb-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d8b677" />
              <stop offset="45%" stopColor="#c9a15e" />
              <stop offset="100%" stopColor="#8a6b32" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="13"
            fill="none"
            stroke="url(#sb-gold)"
            strokeWidth="2"
            className="transition-transform duration-700 group-hover:rotate-90"
          />
          <path
            d="M32 16 L48 32 L32 48 L16 32 Z"
            fill="none"
            stroke="url(#sb-gold)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="17"
            fontWeight="700"
            fill="url(#sb-gold)"
            letterSpacing="0.5"
          >
            SB
          </text>
          <circle cx="32" cy="32" r="2.4" fill="url(#sb-gold)" />
        </svg>
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-serif text-lg leading-none tracking-[0.32em] md:text-[1.15rem]',
              light ? 'text-ivory-50' : 'text-charcoal-800'
            )}
          >
            SHEIKH
          </span>
          <span
            className={cn(
              'font-sans text-[9px] font-medium uppercase tracking-ultra mt-1',
              light ? 'text-gold-300' : 'text-gold-700'
            )}
          >
            Brand
          </span>
        </span>
      )}
    </Link>
  );
}
