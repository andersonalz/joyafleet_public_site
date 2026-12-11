"use client";

import { useEffect } from 'react';
import { AOSManager } from './AOSManager';

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return null;
}

export function SiteShellRuntime() {
  return <><ScrollToTop /><AOSManager /></>;
}
