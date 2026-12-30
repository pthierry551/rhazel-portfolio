'use client';

import { useEffect } from 'react';

/**
 * Drives the page's motion. [data-reveal] elements get data-in the first time
 * they are seen, and [data-scroll] elements get --p, their progress from 0 to 1.
 * All the styling lives in globals.css, and nothing is hidden without scripting
 * or when the visitor prefers reduced motion.
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.in = '';
          seen.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => seen.observe(el));

    const tracked = [...document.querySelectorAll<HTMLElement>('[data-scroll]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = innerHeight;
      const rects = tracked.map((el) => el.getBoundingClientRect());
      tracked.forEach((el, i) => {
        const { top, height } = rects[i];
        // "draw" follows the reading position; "pass" spans the whole trip through the viewport.
        const p = el.dataset.scroll === 'draw' ? (vh * 0.72 - top) / height : (vh - top) / (vh + height);
        el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
      });
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);

  return null;
}
