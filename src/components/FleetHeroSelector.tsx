"use client";

import { productUi } from '../content/product-ui';
import { useContext, useState } from 'react';
import { LinkLocale } from './LinkLocale';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Plane } from 'lucide-react';

const heroTabs = [
  { id: 'profile', label: 'Aircraft Profile', desc: 'Aircraft identity, type, registration, home-base and operational information in one structured profile.' },
  { id: 'availability', label: 'Availability Context', desc: 'Aircraft status, planned flights and scheduled maintenance context for operational planning.' },
  { id: 'schedule', label: 'Flight Schedule', desc: 'Planned flying activity connected to relevant aircraft information and availability context.' },
  { id: 'maintenance', label: 'Maintenance Activity', desc: 'Scheduled maintenance, AOG periods, work orders and supporting records connected to the aircraft.' },
  { id: 'ops', label: 'Operational Planning', desc: 'Aircraft and maintenance context available during scheduling and operational coordination.' },
];

export function FleetHeroSelector() {
  const locale = useContext(LinkLocale);
  const ui = (value: string) => productUi(value, locale);
  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const activeTab = heroTabs[activeHeroTab];

  return (
    <MotionConfig reducedMotion="user">
      <div className="lg:col-span-5 relative w-full h-[420px] sm:h-[460px] bg-gradient-to-b from-[#071B33] to-[#0A2240] text-white rounded-2xl border border-[#1267E5]/30 shadow-xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between">
        <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
        <div className="flex justify-between items-start border-b border-white/10 pb-3.5 relative z-10"><div><span className="text-[10px] font-mono tracking-widest text-[#39BFF8] block uppercase font-semibold">{ui("FLEET PIPELINE")}</span><span className="text-xs font-bold text-white font-mono tracking-tight uppercase">{ui("Connected Fleet Planning")}</span></div><div className="w-7 h-7 rounded-lg bg-[#1267E5]/20 flex items-center justify-center border border-[#1267E5]/30"><Plane size={14} aria-hidden="true" className="text-[#39BFF8]" /></div></div>
        <div className="my-4 flex-1 flex flex-col justify-center space-y-2 relative z-10">
          {heroTabs.map((tab, idx) => {
            const isActive = idx === activeHeroTab;
            return <button key={tab.id} type="button" onClick={() => setActiveHeroTab(idx)} aria-pressed={isActive} aria-controls="hero-content-panel" className={`w-full text-start p-2.5 rounded-xl border text-xs flex items-center justify-between group cursor-pointer transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#39BFF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none ${isActive ? 'bg-[#1267E5] text-white border-[#39BFF8]/40 shadow-lg shadow-[#1267E5]/30 scale-[1.01]' : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white'}`}><div className="flex items-center gap-3"><span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono border ${isActive ? 'bg-white/20 text-white border-white/30 font-bold' : 'bg-white/5 text-[#39BFF8] border-white/10'}`}>0{idx + 1}</span><span className="font-semibold">{ui(tab.label)}</span></div><span className={`text-[10px] font-mono transition-transform duration-200 ${isActive ? 'text-[#39BFF8] font-bold translate-x-0' : 'text-gray-400 group-hover:translate-x-0.5 motion-reduce:transition-none'}`}>{isActive ? ui("SELECTED") : ui("VIEW")}</span></button>;
          })}
        </div>
        <div id="hero-content-panel" aria-live="polite" className="bg-[#040E1A]/80 backdrop-blur-md p-3.5 rounded-xl border border-[#1267E5]/30 text-start relative z-10"><AnimatePresence mode="wait"><motion.div key={activeHeroTab} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}><span className="text-[10px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-1 font-semibold">{ui("STAGE 0")}{activeHeroTab + 1} • {ui(activeTab.label).toUpperCase()}</span><p className="text-[11px] sm:text-xs text-gray-200 leading-relaxed font-medium">{ui(activeTab.desc)}</p></motion.div></AnimatePresence></div>
      </div>
    </MotionConfig>
  );
}
