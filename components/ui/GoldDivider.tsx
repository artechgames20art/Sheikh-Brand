'use client';

import { motion } from 'framer-motion';

interface GoldDividerProps {
  className?: string;
  width?: number;
}

/** Animated gold rule with a central diamond — the brand's signature ornament. */
export function GoldDivider({ className = '', width = 120 }: GoldDividerProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent"
        style={{ width: `${width * 2}px` }}
      />
      <motion.span
        initial={{ scale: 0, rotate: -45, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        className="mx-4 h-2 w-2 rotate-45 bg-gold-500 shadow-gold"
      />
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeInOut', delay: 0.15 }}
        className="h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent"
        style={{ width: `${width * 2}px` }}
      />
    </div>
  );
}
