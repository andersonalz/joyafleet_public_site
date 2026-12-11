"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function AOSManager() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;

        const duration = Number(target.dataset.aosDuration);
        const delay = Number(target.dataset.aosDelay);
        if (Number.isFinite(duration) && duration > 0) {
          target.style.setProperty('--reveal-duration', `${duration}ms`);
        }
        if (Number.isFinite(delay) && delay > 0) {
          target.style.setProperty('--reveal-delay', `${delay}ms`);
        }

        target.dataset.revealed = '';
        observer.unobserve(target);
      }
    });

    for (const element of document.querySelectorAll('[data-aos]:not([data-revealed])')) {
      // Keep initially visible content stable while the page hydrates.
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
