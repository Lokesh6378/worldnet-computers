import { useEffect } from 'react';

/** Moves every [data-parallax] layer a little as its section scrolls past.
 *  Desktop only (≥1024px) and never with reduced motion. Transform-only, rAF-throttled. */
export function useParallax(routeKey) {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    let els = [];
    let raf = 0;
    let active = false;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const fromCenter = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(-fromCenter * Number(el.dataset.parallax || 0.1)).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    const enable = () => {
      els = [...document.querySelectorAll('[data-parallax]')];
      if (mq.matches && !active) {
        active = true;
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();
      } else if (!mq.matches) {
        disable();
      }
    };
    const disable = () => {
      active = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf); raf = 0;
      els.forEach((el) => { el.style.transform = ''; });
    };

    enable();
    mq.addEventListener ? mq.addEventListener('change', enable) : mq.addListener(enable);
    return () => {
      disable();
      mq.removeEventListener ? mq.removeEventListener('change', enable) : mq.removeListener(enable);
    };
  }, [routeKey]);
}
