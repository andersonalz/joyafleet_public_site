"use client";

import { visualField, visualMember } from '../content/visual-binding';
import { useContext, useRef, useState } from 'react';
import Link from './RouterLink';
import { LinkLocale } from './LinkLocale';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { Plane, Compass, RotateCcw, Truck, ArrowRight, ChevronRight, Check, Radio, ShieldCheck } from 'lucide-react';

type SolutionId = 'business' | 'charter' | 'scheduled' | 'cargo';

interface WorkflowLink { name: string; path: string; tag: string; }
interface SolutionDetails {
  id: SolutionId; title: string; badge: string; summary: string; operationalNeeds: string[];
  workflows: WorkflowLink[]; boundary: string; ctaLabel: string; ctaPath: string;
  telemetryMetrics: { label: string; value: string }[];
}
interface SolutionTab { id: SolutionId; label: string; desc: string; }

const icons = { business: Plane, charter: Compass, scheduled: RotateCcw, cargo: Truck };

import { solutionText } from '../content/solutions';
import type { ContentSection } from '../content/site-contract';

export function SolutionSelector({ solutions, solutionsData, section }: { solutions: readonly SolutionTab[]; solutionsData: Record<SolutionId, SolutionDetails>; section?: ContentSection }) {
  const text = (key: string) => solutionText(section, 'selector', key);
  const rtl = useContext(LinkLocale) === 'fa';
  const [activeSolution, setActiveSolution] = useState<SolutionId>('business');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const step = (event.key === 'ArrowRight') === rtl ? -1 : 1;
      nextIndex = (index + step + solutions.length) % solutions.length;
    }
    else if (event.key === 'Home') { event.preventDefault(); nextIndex = 0; }
    else if (event.key === 'End') { event.preventDefault(); nextIndex = 0; }
    if (nextIndex !== -1) { const next = solutions[nextIndex]; setActiveSolution(next.id); tabRefs.current[nextIndex]?.focus(); }
  };

  return <MotionConfig reducedMotion="user"><section id="selector" className="py-20 sm:py-28 relative isolate"><div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
    <div role="tablist" aria-label={rtl ? 'مدل‌های بهره‌برداری' : 'Operating Model Solutions'} className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 p-2 bg-white/90 backdrop-blur-md rounded-2xl border border-gray-200/80 shadow-md">
      {solutions.map((sol, index) => { const Icon = icons[sol.id]; const isActive = activeSolution === sol.id; return <button key={sol.id} id={`tab-${sol.id}`} ref={(el) => { tabRefs.current[index] = el; }} type="button" role="tab" tabIndex={isActive ? 0 : -1} aria-selected={isActive} aria-controls={`panel-${sol.id}`} onClick={() => setActiveSolution(sol.id)} onKeyDown={(event) => handleKeyDown(event, index)} className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 rounded-xl font-bold text-start transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] ${isActive ? 'bg-gradient-to-b from-[#071B33] to-[#040E1A] text-white shadow-md border border-[#1267E5]/40' : 'bg-white/60 text-gray-700 hover:text-gray-950 hover:bg-white/90 border border-gray-200/50'}`}>
        <div className={`p-2 rounded-lg shrink-0 ${isActive ? 'bg-[#1267E5] text-white shadow-sm' : 'bg-gray-100 text-gray-600'}`}><Icon size={18} aria-hidden="true" /></div><div><span {...visualMember(sol, "label")} className="block text-xs sm:text-sm font-bold tracking-tight">{sol.label}</span><span {...visualMember(sol, "desc")} className={`text-[10px] font-mono block ${isActive ? 'text-[#39BFF8]' : 'text-gray-500'}`}>{sol.desc}</span></div>
      </button>; })}
    </div>
    <AnimatePresence mode="wait">{solutions.map((sol) => { if (sol.id !== activeSolution) return null; const content = solutionsData[sol.id]; const Icon = icons[sol.id]; return <motion.div key={sol.id} id={`panel-${sol.id}`} role="tabpanel" aria-labelledby={`tab-${sol.id}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
      <div className="lg:col-span-7 bg-white/90 backdrop-blur-md p-6 sm:p-10 lg:p-12 rounded-3xl border border-gray-200/80 shadow-xl flex flex-col justify-between relative overflow-hidden"><div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient from-[#1267E5]/10 to-transparent pointer-events-none rounded-full blur-3xl" /><div><div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-200/80"><div className="flex items-center gap-3"><div className="p-3 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl text-[#1267E5]"><Icon size={24} aria-hidden="true" /></div><div><span {...visualMember(content, "badge")} className="text-[10px] font-bold uppercase tracking-wider text-[#1267E5] font-mono block">{content.badge}</span><h2 {...visualMember(content, "title")} className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight">{content.title}</h2></div></div><span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px]"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /><span {...visualField("selector", 'label')}>{text('label')}</span></span></div><p {...visualMember(content, "summary")} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 font-normal">{content.summary}</p><div className="grid grid-cols-3 gap-3 mb-8 bg-gray-50/90 p-4 rounded-2xl border border-gray-200/80 font-mono text-xs">{content.telemetryMetrics.map((met, idx) => <div key={idx} className="text-start"><span {...visualMember(met, "label")} className="text-[10px] text-gray-500 uppercase block">{met.label}</span><span {...visualMember(met, "value")} className="font-bold text-gray-900 sm:text-sm">{met.value}</span></div>)}</div><div className="mb-8"><h3 {...visualField("selector", 'subheading')} className="text-xs font-bold uppercase tracking-wider text-gray-500 font-mono mb-4 flex items-center gap-2"><Check size={14} className="text-[#1267E5]" />{text('subheading')}</h3><div className="space-y-3">{content.operationalNeeds.map((need, idx) => <div key={idx} className="border-s-4 border-[#1267E5] bg-white/80 backdrop-blur-md p-3.5 rounded-e-xl border-y border-e border-gray-200/80 shadow-xs flex items-center gap-3 text-sm text-gray-800"><span className="w-1.5 h-1.5 rounded-full bg-[#1267E5] shrink-0" /><span {...visualMember(content, "operationalNeeds." + idx)} className="font-semibold text-gray-900">{need}</span></div>)}</div></div></div><div className="pt-6 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-4"><Link to={content.ctaPath} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#EE1C25] hover:bg-[#D4151D] text-white font-bold px-8 py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-[#EE1C25]/25 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EE1C25]"><span {...visualMember(content, "ctaLabel")}>{content.ctaLabel}</span><ArrowRight size={16} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></Link><Link to="/contact?intent=demo" className="text-xs font-bold text-gray-600 hover:text-[#EE1C25] font-mono uppercase tracking-wider flex items-center gap-1"><span {...visualField("selector", 'label2')}>{text('label2')}</span><ChevronRight size={12} className="rtl:rotate-180" /></Link></div></div>
      <div className="lg:col-span-5 bg-gradient-to-b from-[#071B33] to-[#040E1A] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-[#1267E5]/30 shadow-2xl relative overflow-hidden"><div className="absolute top-0 right-0 w-48 h-48 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none rounded-full" /><div><div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10"><div className="flex items-center gap-2"><Radio size={16} className="text-[#39BFF8]" /><h3 {...visualField("selector", 'subheading2')} className="text-xs font-bold uppercase tracking-wider text-[#39BFF8] font-mono">{text('subheading2')}</h3></div><span {...visualField("selector", 'label3')} className="text-[10px] font-mono text-gray-400">{text('label3')}</span></div><div className="space-y-3 mb-8">{content.workflows.map((wf) => <Link key={wf.path} to={wf.path} className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#1267E5]/50 text-gray-200 hover:text-white transition-all group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39BFF8]"><div className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-[#39BFF8]" /><span {...visualMember(wf, "name")} className="text-xs sm:text-sm font-semibold">{wf.name}</span></div><div className="flex items-center gap-2"><span {...visualMember(wf, "tag")} className="text-[10px] font-mono text-gray-400 px-2 py-0.5 rounded bg-white/5 border border-white/10 hidden sm:inline-block">{wf.tag}</span><ArrowRight size={14} className="rtl:rotate-180 text-[#39BFF8] group-hover:translate-x-0.5 transition-all" aria-hidden="true" /></div></Link>)}</div></div><div className="pt-6 border-t border-white/10"><div className="flex items-center gap-2 mb-2"><ShieldCheck size={14} className="text-[#39BFF8]" /><h4 {...visualField("selector", 'text')} className="text-[11px] font-bold uppercase tracking-wider text-gray-300 font-mono">{text('text')}</h4></div><p {...visualMember(content, "boundary")} className="text-xs text-gray-300 leading-relaxed font-normal bg-white/5 p-3.5 rounded-xl border border-white/10">{content.boundary}</p></div></div>
    </motion.div>; })}</AnimatePresence>
  </div></section></MotionConfig>;
}
