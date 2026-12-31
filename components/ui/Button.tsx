'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'outline' | 'dark' | 'ghost' | 'gold-line';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden font-sans font-medium tracking-wide2 uppercase transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

const sizes: Record<Size, string> = {
  sm: 'text-[11px] px-5 py-2.5 rounded-full',
  md: 'text-xs px-8 py-3.5 rounded-full',
  lg: 'text-sm px-12 py-4.5 rounded-full',
};

const variants: Record<Variant, string> = {
  primary:
    'text-ivory-50 bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 hover:shadow-gold hover:-translate-y-0.5',
  outline:
    'text-charcoal-800 border border-gold-500/70 bg-white/40 backdrop-blur hover:bg-gold-500 hover:text-ivory-50 hover:shadow-gold',
  dark: 'text-ivory-50 bg-charcoal-800 hover:bg-charcoal-900 hover:-translate-y-0.5',
  ghost: 'text-charcoal-700 hover:text-gold-600',
  'gold-line':
    'text-gold-700 border border-gold-500/60 hover:bg-gold-500 hover:text-ivory-50',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => (
    <button ref={ref} className={cn(base, sizes[size], variants[variant], className)} {...props}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[1.2s] group-hover:translate-x-full"
        />
      )}
    </button>
  )
);
Button.displayName = 'Button';
