'use client';
import { useEffect, useRef } from 'react';
import { DURATION, EASE_STANDARD } from '@/lib/motion';

// Slides its content up 16px the first time it scrolls into view. No fade, so it can never hide content.
export default function RiseIn({ children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      entry.target.animate(
        { transform: ['translateY(16px)', 'none'] },
        { duration: DURATION.base * 1000, easing: `cubic-bezier(${EASE_STANDARD})` }
      );
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} {...props}>{children}</div>;
}
