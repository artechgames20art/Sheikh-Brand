'use client';

import { cn } from '@/lib/cn';

interface MarqueeProps {
  items: string[];
  className?: string;
  icon?: React.ReactNode;
  speed?: number;
}

export function Marquee({ items, className, icon, speed = 38 }: MarqueeProps) {
  const content = (
    <div className="flex shrink-0 items-center gap-12 pr-12 animate-marquee">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-12 whitespace-nowrap">
          <span className="font-serif text-xl md:text-2xl text-charcoal-700/80">{item}</span>
          {icon}
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn('relative flex overflow-hidden', className)}>
      <div style={{ animationDuration: `${speed}s` }} className="flex">
        {content}
        {content}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-current to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-current to-transparent" />
    </div>
  );
}
