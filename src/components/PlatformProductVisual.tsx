"use client";

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import type { visualField } from '../content/visual-binding';
import type { Locale } from '../lib/locales';

interface PlatformProductVisualProps {
  binding?: ReturnType<typeof visualField>;
  id: string;
  title: string;
  alt: string;
  imageUrl: string;
  width?: number;
  height?: number;
  locale: Locale;
}

const labels = {
  en: { open: 'Enlarge image', close: 'Close enlarged image' },
  fa: { open: 'بزرگ‌نمایی تصویر', close: 'بستن تصویر بزرگ‌شده' },
};

export function PlatformProductVisual({ binding, id, title, alt, imageUrl, width, height, locale }: PlatformProductVisualProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const copy = labels[locale];
  const isLocalImage = imageUrl.startsWith('/');
  const imageDimensions = { width: width ?? 1200, height: height ?? 750 };
  const previewClass = 'w-full h-auto object-cover aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.02]';
  const expandedClass = 'max-h-[82vh] w-full rounded-xl object-contain';
  const imageLabel = copy.open + ' – ' + title;

  return (
    <>
      <button {...binding} data-visual-kind={binding ? 'image' : undefined} type="button" aria-haspopup="dialog"
        onClick={() => { dialog.current?.showModal(); setIsExpanded(true); }}
        className="group relative block w-full overflow-hidden rounded-xl border border-gray-200 shadow-xs cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2"
        aria-label={imageLabel}>
        {isLocalImage
          ? <Image {...binding} id={id} src={imageUrl} alt={alt} {...imageDimensions} sizes="(max-width: 1024px) calc(100vw - 4rem), 50vw" className={previewClass} />
          : <img {...binding} id={id} src={imageUrl} alt={alt} {...imageDimensions} className={previewClass} loading="lazy" decoding="async" referrerPolicy="no-referrer" />}
        <span className="absolute inset-0 flex items-center justify-center bg-[#071E3D]/0 transition-colors duration-300 group-hover:bg-[#071E3D]/30">
          <span className="flex items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-[#10233F] opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 size={15} aria-hidden="true" /> {copy.open}
          </span>
        </span>
      </button>
      <dialog ref={dialog} onClose={() => setIsExpanded(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        aria-label={imageLabel}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-6xl overflow-visible rounded-2xl bg-white shadow-2xl backdrop:bg-[#071B33]/85">
        <div className="relative p-3">
          <button type="button" onClick={() => dialog.current?.close()} aria-label={copy.close}
            className="absolute end-5 top-5 z-10 flex size-10 items-center justify-center rounded-full bg-[#071B33]/90 text-white shadow-lg transition-colors hover:bg-[#1267E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2">
            <X size={20} aria-hidden="true" />
          </button>
          {isExpanded && (isLocalImage
            ? <Image src={imageUrl} alt={alt} {...imageDimensions} sizes="92vw" className={expandedClass} />
            : <img src={imageUrl} alt={alt} {...imageDimensions} className={expandedClass} referrerPolicy="no-referrer" />)}
        </div>
      </dialog>
    </>
  );
}
