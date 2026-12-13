"use client";

import { useEffect, useState } from 'react';
import type { visualField } from '../content/visual-binding';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, X } from 'lucide-react';

interface PlatformProductVisualProps {
  binding?: ReturnType<typeof visualField>;
  id: string;
  title: string;
  alt: string;
  imageUrl: string;
  width?: number;
  height?: number;
}

export function PlatformProductVisual({ binding, id, title, alt, imageUrl, width, height }: PlatformProductVisualProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isExpanded) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsExpanded(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isExpanded]);

  const isLocalImage = imageUrl.startsWith('/');
  const imageDimensions = { width: width ?? 1200, height: height ?? 750 };

  const previewImage = isLocalImage
    ? <Image {...binding} id={id} src={imageUrl} alt={alt} {...imageDimensions} sizes="(max-width: 1024px) calc(100vw - 4rem), 50vw" className="w-full h-auto object-cover aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.02]" />
    : <img {...binding} id={id} src={imageUrl} alt={alt} {...imageDimensions} className="w-full h-auto object-cover aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.02]" referrerPolicy="no-referrer" />;

  const expandedImage = isLocalImage
    ? <Image src={imageUrl} alt={alt} {...imageDimensions} sizes="92vw" className="max-h-[82vh] w-full rounded-xl object-contain" />
    : <img src={imageUrl} alt={alt} {...imageDimensions} className="max-h-[82vh] w-full rounded-xl object-contain" referrerPolicy="no-referrer" />;

  return <><button {...binding} data-visual-kind={binding ? "image" : undefined} type="button" onClick={() => setIsExpanded(true)} className="group relative block w-full overflow-hidden rounded-xl border border-gray-200 shadow-xs cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2" aria-label={`Enlarge ${title}`}>{previewImage}<span className="absolute inset-0 flex items-center justify-center bg-[#071E3D]/0 transition-colors duration-300 group-hover:bg-[#071E3D]/30"><span className="flex items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-[#10233F] opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 size={15} aria-hidden="true" /> Enlarge image</span></span></button><AnimatePresence>{isExpanded && <motion.div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#071B33]/85 p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={`Enlarged ${title}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsExpanded(false)}><motion.div className="relative flex max-h-full w-full max-w-6xl flex-col rounded-2xl bg-white p-3 shadow-2xl" initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }} onClick={(event) => event.stopPropagation()}><button type="button" onClick={() => setIsExpanded(false)} className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#071B33]/90 text-white shadow-lg transition-colors hover:bg-[#1267E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2" aria-label="Close enlarged image" autoFocus><X size={20} aria-hidden="true" /></button>{expandedImage}</motion.div></motion.div>}</AnimatePresence></>;
}
