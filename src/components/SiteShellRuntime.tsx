"use client";

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { VideoBackground } from './VideoBackground';
import { AOSManager } from './AOSManager';
import { ScrollRevealManager } from './ScrollRevealManager';

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return null;
}

function DynamicBackground() {
  const platformVideoUrl = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4';
  const backgroundRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background) return;

    let animationFrame: number | null = null;
    let observedHero: HTMLElement | null = null;
    const resizeObserver = new ResizeObserver(() => scheduleUpdate());

    const updateRevealBoundary = () => {
      animationFrame = null;
      const hero = document.getElementById('hero');

      if (hero !== observedHero) {
        if (observedHero) resizeObserver.unobserve(observedHero);
        observedHero = hero;
        if (observedHero) resizeObserver.observe(observedHero);
      }

      const revealTop = hero ? Math.max(0, hero.getBoundingClientRect().bottom) : 0;
      background.style.setProperty('--video-reveal-top', `${revealTop}px`);
    };

    const scheduleUpdate = () => {
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(updateRevealBoundary);
    };

    const contentObserver = new MutationObserver(scheduleUpdate);
    const main = document.getElementById('main-content');
    contentObserver.observe(main ?? document.body, { childList: true, subtree: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      if (observedHero) resizeObserver.unobserve(observedHero);
      resizeObserver.disconnect();
      contentObserver.disconnect();
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('scroll', scheduleUpdate);
    };
  }, [pathname]);

  return (
    <div ref={backgroundRef} aria-hidden="true" className="fixed inset-0 z-0 h-full w-full overflow-hidden pointer-events-none [clip-path:inset(var(--video-reveal-top,0px)_0_0)]">
      <VideoBackground src={platformVideoUrl} />
      <div aria-hidden="true" className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-white/70 via-white/55 via-40% to-[#b6d6f8]/60 backdrop-blur-[2px]" />
    </div>
  );
}

export function SiteShellRuntime() {
  return <><ScrollToTop /><AOSManager /><ScrollRevealManager /><DynamicBackground /></>;
}
