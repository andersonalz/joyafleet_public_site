"use client";

import { useContext, useEffect, useState } from 'react';
import type { visualField } from '../content/visual-binding';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { LinkLocale } from './LinkLocale';
import { Maximize2, X } from 'lucide-react';

interface ProductVisualModalProps {
  binding?: ReturnType<typeof visualField>; id: string; title: string; alt: string; aspectClass: string; imageUrl: string; width?: number; height?: number; }

export function ProductVisualModal({ binding, id, title, alt, aspectClass, imageUrl, width = 1200, height = 750 }: ProductVisualModalProps) {
  const fa = useContext(LinkLocale) === 'fa';
  const [isExpanded, setIsExpanded] = useState(false);
  useEffect(() => { if (!isExpanded) return; const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsExpanded(false); }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, [isExpanded]);
  const isLocalImage = imageUrl.startsWith('/');
  const preview = isLocalImage ? <Image {...binding} id={id} src={imageUrl} alt={alt} width={width} height={height} sizes="(max-width: 1024px) calc(100vw - 4rem), 58vw" className={`block h-auto w-full object-cover rounded-[5px] ${aspectClass}`} /> : <img {...binding} id={id} src={imageUrl} alt={alt} width={width} height={height} referrerPolicy="no-referrer" className={`block w-full h-auto object-cover rounded-[5px] ${aspectClass}`} />;
  const expanded = isLocalImage ? <Image src={imageUrl} alt={alt} width={width} height={height} sizes="92vw" className="max-h-[84vh] w-full rounded-lg border border-white/55 bg-white p-[2px] object-contain shadow-2xl" /> : <img src={imageUrl} alt={alt} width={width} height={height} referrerPolicy="no-referrer" className="max-h-[84vh] w-full rounded-lg border border-white/55 bg-white p-[2px] object-contain shadow-2xl" />;
  return <><button {...binding} data-visual-kind={binding ? "image" : undefined} type="button" onClick={() => setIsExpanded(true)} className="group relative block w-full overflow-hidden rounded-lg border border-[#1267E5]/35 bg-white p-[2px] text-start shadow-[0_5px_18px_rgba(18,103,229,.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2" aria-label={fa ? `بزرگ‌نمایی ${title}` : `Enlarge ${title}`}>{preview}<span className="absolute inset-[2px] grid place-items-center rounded-[5px] bg-[#071E3D]/0 opacity-0 transition-all duration-200 group-hover:bg-[#071E3D]/35 group-hover:opacity-100 group-focus-visible:bg-[#071E3D]/35 group-focus-visible:opacity-100"><span className="inline-flex items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-[#071E3D] shadow-lg"><Maximize2 size={15} aria-hidden="true" /> {fa ? 'بزرگ‌نمایی تصویر' : 'Enlarge image'}</span></span></button>{typeof document !== 'undefined' && createPortal(<AnimatePresence>{isExpanded && <motion.div role="dialog" aria-modal="true" aria-label={fa ? `نمای بزرگ ${title}` : `Enlarged ${title}`} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071B33]/88 p-5 sm:p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsExpanded(false)}><motion.div className="relative w-full max-w-[min(92vw,1600px)]" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} onClick={(event) => event.stopPropagation()}><button type="button" onClick={() => setIsExpanded(false)} aria-label={fa ? 'بستن تصویر بزرگ' : 'Close enlarged image'} autoFocus className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#071B33]/90 text-white shadow-lg transition-colors hover:bg-[#1267E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2"><X size={20} aria-hidden="true" /></button>{expanded}</motion.div></motion.div>}</AnimatePresence>, document.body)}</>;
}
