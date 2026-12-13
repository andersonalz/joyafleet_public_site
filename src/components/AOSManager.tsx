"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function AOSManager() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const measured = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
        if (!measured.has(target)) {
          measured.add(target);
          // The first observation supplies layout without a synchronous geometry read.
          if (boundingClientRect.top < (rootBounds?.bottom ?? window.innerHeight)) {
            observer.unobserve(target);
            continue;
          }
        }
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
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
