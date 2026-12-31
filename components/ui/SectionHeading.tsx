'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center text-center max-w-2xl',
        align === 'left' && 'items-start text-left',
        className
      )}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-gold-500" />
          <span className="text-[11px] font-sans font-medium uppercase tracking-ultra text-gold-600">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-gold-500" />
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.08 }}
        className={cn(
          'font-serif text-4xl leading-[1.1] sm:text-5xl md:text-[3.2rem]',
          light ? 'text-ivory-50' : 'text-charcoal-800'
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className={cn(
            'mt-5 font-sans text-sm leading-relaxed md:text-base',
            light ? 'text-ivory-200/80' : 'text-charcoal-500'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
