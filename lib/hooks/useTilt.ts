'use client';

import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';

interface TiltHandlers {
  ref: React.RefObject<HTMLDivElement>;
  style: CSSProperties;
  onMouseMove: (e: MouseEvent<HTMLDivElement>) => void;
  onMouseLeave: () => void;
}

/** 3D card tilt that follows the pointer — premium interactive product cards. */
export function useTilt(max = 8): TiltHandlers {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
    transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
  });
  const raf = useRef(0);

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 2 * max;
      const rotateX = (0.5 - py) * 2 * max;
      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.02)`,
        transition: 'transform 0.2s ease-out',
      });
    });
  };

  const onMouseLeave = () => {
    cancelAnimationFrame(raf.current);
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
    });
  };

  return { ref, style, onMouseMove, onMouseLeave };
}
