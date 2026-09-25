"use client";

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Link from './RouterLink';

export function FlightSchedulingWorkflowSelector({ stages }: { stages: { title: string; text: string }[] }) {
  const [active, setActive] = useState(0); const stage = stages[active];
  return <section className="bg-[#071B33] py-20 text-white sm:py-28"><div className="mx-auto w-full max-w-7xl px-5 sm:px-8"><div className="mx-auto mb-16 max-w-3xl text-center"><h2 className="text-3xl font-bold sm:text-5xl">The schedule is the beginning of the operational workflow—not the end of it.</h2><p className="mt-5 text-base text-gray-300 sm:text-lg">Published schedules provide the foundation for trip preparation, aircraft coordination, crew planning, dispatch activities and operational flight records.</p></div><div className="grid grid-cols-1 gap-5 md:grid-cols-5">{stages.map((item,index)=><button key={item.title} type="button" onClick={()=>setActive(index)} aria-pressed={index===active} className={`rounded-xl border p-5 text-left transition-colors ${index===active?'border-[#39BFF8] bg-[#0A2240]':'border-[#1267E5]/30 bg-[#0A2240]/85'}`}><span className="font-mono text-xs text-[#39BFF8]">0{index+1}</span><h3 className="mt-2 text-sm font-bold">{item.title}</h3></button>)}</div><div className="mx-auto my-12 max-w-2xl rounded-xl border border-[#1267E5]/40 bg-[#0A2240] p-8 text-center"><AnimatePresence mode="wait"><motion.div key={stage.title} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.3}}><h3 className="text-xl font-bold">{stage.title}</h3><p className="mt-3 text-sm text-gray-300">{stage.text}</p></motion.div></AnimatePresence></div><div className="text-center"><Link to="/platform/operations-dispatch" className="inline-flex items-center gap-2 text-sm font-bold text-[#39BFF8]">Explore Operations & Dispatch <ArrowRight size={16} /></Link></div></div></section>;
}
