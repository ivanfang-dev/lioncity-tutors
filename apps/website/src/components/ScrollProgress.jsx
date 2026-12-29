'use client';
import { useEffect, useRef } from 'react';

// How quickly the bar catches up with the scroll position, per second.
const CATCH_UP = 3.8;

export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let shown = 0;
    let last = 0;
    let frame = 0;

    const tick = (now) => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const range = scrollHeight - clientHeight;
      const target = range > 0 ? Math.min(1, Math.max(0, scrollTop / range)) : 0;
      const elapsed = last ? (now - last) / 1000 : 1 / 60;
      last = now;
      shown += (target - shown) * (1 - Math.exp(-CATCH_UP * elapsed));
      const settled = reduced.matches || Math.abs(target - shown) < 0.001;
      if (settled) shown = target;
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown})`;
      frame = settled ? 0 : requestAnimationFrame(tick);
      if (settled) last = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, []);

  return (
    // Solid blue: orange is reserved for actions (DESIGN.md, The Rationed Orange Rule).
    <div
      ref={barRef}
      className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}
