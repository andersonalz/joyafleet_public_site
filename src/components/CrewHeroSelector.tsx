"use client";

import { productUi } from '../content/product-ui';
import { useContext, useState } from 'react';
import { LinkLocale } from './LinkLocale';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

const heroTabs = [
  { id: 'schedule', label: 'Crew Schedule', desc: 'Crew schedules and planned activity across relevant operational periods.' },
  { id: 'duty', label: 'Duty Activity', desc: 'Duty, standby, training, simulator and positioning activity in one planning context.' },
  { id: 'qualification', label: 'Qualification Context', desc: 'Aircraft-type ratings, positions, endorsements and relevant validity information.' },
  { id: 'ftl', label: 'FTL Review', desc: 'FDP, duty, flight-time and required-rest information for operational review.' },
  { id: 'assignment', label: 'Operational Assignment', desc: 'Crew assignments connected to relevant schedules and operational trips.' },
];

export function CrewHeroSelector() {
  const locale = useContext(LinkLocale);
  const ui = (value: string) => productUi(value, locale);
  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const activeTab = heroTabs[activeHeroTab];

  return (
    <MotionConfig reducedMotion="user">
      <div data-aos="fade-left" data-aos-duration="850" data-aos-delay="150" className="lg:col-span-5 relative w-full min-h-[440px] bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] rounded-3xl border border-[#38BDF8]/30 shadow-2xl overflow-hidden p-8 flex flex-col justify-between">
        <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#39BFF8]/10 rounded-full blur-[70px] pointer-events-none" />
        <div className="flex justify-between items-start border-b border-white/10 pb-4 relative z-10">
          <div><span className="text-[10px] font-mono tracking-widest text-[#39BFF8] block uppercase font-semibold">{ui("CREW PLANNING CONTEXT")}</span><span className="text-xs font-bold text-white font-mono tracking-tight uppercase">{ui("Connected Crew Pipeline")}</span></div>
          <ShieldCheck size={16} aria-hidden="true" className="text-[#39BFF8]" />
        </div>
        <div className="my-6 flex-1 flex flex-col justify-center space-y-3 relative z-10">
          {heroTabs.map((tab, idx) => {
            const isActive = idx === activeHeroTab;
            return <button key={tab.id} type="button" onClick={() => setActiveHeroTab(idx)} className={`w-full text-start p-3 rounded-xl border transition-all text-xs flex items-center justify-between group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39BFF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071E3D] ${isActive ? 'bg-[#1267E5] text-white border-[#39BFF8] shadow-lg shadow-[#1267E5]/40 ring-1 ring-[#39BFF8]/50 scale-[1.02]' : 'bg-[#0A2E5C]/60 text-gray-300 border-[#38BDF8]/20 hover:border-[#38BDF8]/50 hover:text-white'}`} aria-pressed={isActive}>
              <div className="flex items-center gap-3"><span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono border ${isActive ? 'bg-white/20 text-white border-white/40 font-bold' : 'bg-[#1267E5]/20 text-[#39BFF8] border-[#1267E5]/30'}`}>0{idx + 1}</span><span className="font-semibold">{ui(tab.label)}</span></div>
              <span className={`text-[10px] font-mono transition-transform duration-200 ${isActive ? 'text-[#39BFF8] font-bold translate-x-0' : 'text-gray-400 group-hover:translate-x-0.5'}`}>{isActive ? ui("SELECTED") : ui("VIEW")}</span>
            </button>;
          })}
        </div>
        <div className="bg-[#0A2E5C]/80 text-white p-4 rounded-xl border border-[#38BDF8]/30 text-start relative z-10 shadow-lg">
          <AnimatePresence mode="wait"><motion.div key={activeHeroTab} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.2 }}><span className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-1 font-semibold">{ui("STAGE 0")}{activeHeroTab + 1} • {ui(activeTab.label).toUpperCase()}</span><p className="text-[11px] text-gray-200 leading-relaxed font-medium">{ui(activeTab.desc)}</p></motion.div></AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
