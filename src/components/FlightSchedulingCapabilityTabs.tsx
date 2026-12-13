"use client";

import { useContext, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { visualImage, visualMember } from '../content/visual-binding';
import { ProductVisualModal } from './ProductVisualModal';
import { LinkLocale } from './LinkLocale';

interface Capability {
  title: string;
  description: string;
  points: string[];
  visual: { id: string; title: string; aspectRatio: '16:9' | '16:10'; alt: string; imageUrl?: string; width?: number; height?: number; };
}

export function FlightSchedulingCapabilityTabs({ capabilities }: { capabilities: Capability[] }) {
  const [active, setActive] = useState(0);
  const rtl = useContext(LinkLocale) === 'fa';
  const cap = capabilities[active];
  const select = (index: number) => setActive(index);

  return <div className="rounded-3xl border border-[#1267E5]/20 bg-white/65 p-4 shadow-[0_18px_45px_rgba(7,30,61,.08)] backdrop-blur-md sm:p-6 lg:p-8">
    <div role="tablist" aria-label={rtl ? 'قابلیت‌های برنامه‌ریزی پرواز' : 'Flight scheduling capabilities'} className="mb-7 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {capabilities.map((item, index) => <button key={index} {...visualMember(item, "title")} type="button" role="tab" aria-selected={index === active} onClick={() => select(index)} className={`min-w-max rounded-lg border px-4 py-2.5 text-start text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] ${index === active ? 'border-[#1267E5] bg-[#1267E5] text-white shadow-lg shadow-[#1267E5]/20' : 'border-[#1267E5]/15 bg-white/70 text-gray-600 hover:border-[#1267E5]/45 hover:text-[#1267E5]'}`}><span className="me-2 font-mono text-[10px] opacity-70">0{index + 1}</span>{item.title}</button>)}
    </div>
    <AnimatePresence mode="wait">
      <motion.div key={active} role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28 }} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[.16em] text-[#1267E5]">{rtl ? 'قابلیت برنامه‌ریزی' : 'Scheduling capability'} · 0{active + 1}</p>
          <h3 {...visualMember(cap, 'title')} className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{cap.title}</h3>
          <p {...visualMember(cap, 'description')} className="mt-4 text-base leading-relaxed text-gray-700 sm:text-lg">{cap.description}</p>
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">{cap.points.map((point, visualIndex) => <div key={visualIndex} {...visualMember(cap, "points." + visualIndex)} className="flex items-center gap-2.5 text-sm font-semibold text-gray-800"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#1267E5]/10"><Check size={13} className="text-[#1267E5]" aria-hidden="true" /></span>{point}</div>)}</div>
        </div>
        <div className="lg:col-span-7">{cap.visual.imageUrl && <ProductVisualModal binding={visualImage(cap.visual)} id={cap.visual.id} title={cap.visual.title} alt={cap.visual.alt} aspectClass={cap.visual.aspectRatio === '16:9' ? 'aspect-[16/9]' : 'aspect-[16/10]'} imageUrl={cap.visual.imageUrl} width={cap.visual.width} height={cap.visual.height} />}</div>
      </motion.div>
    </AnimatePresence>
    <div className="mt-7 flex items-center justify-between border-t border-[#1267E5]/15 pt-5">
      <button type="button" onClick={() => select((active - 1 + capabilities.length) % capabilities.length)} className="inline-flex items-center gap-2 rounded-lg border border-[#1267E5]/20 bg-white px-3 py-2 text-xs font-bold text-[#1267E5]"><ChevronLeft size={16} className="rtl:rotate-180" /> {rtl ? 'قبلی' : 'Previous'}</button>
      <span className="font-mono text-xs font-bold text-gray-500">{active + 1} / {capabilities.length}</span>
      <button type="button" onClick={() => select((active + 1) % capabilities.length)} className="inline-flex items-center gap-2 rounded-lg border border-[#1267E5] bg-[#1267E5] px-3 py-2 text-xs font-bold text-white">{rtl ? 'بعدی' : 'Next'} <ChevronRight size={16} className="rtl:rotate-180" /></button>
    </div>
  </div>;
}
