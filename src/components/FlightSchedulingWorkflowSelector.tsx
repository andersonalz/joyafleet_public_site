"use client";

import { visualField, visualMember } from '../content/visual-binding';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Link from './RouterLink';
import type { ContentSection } from '../content/site-contract';
import { SCHEDULING_WORKFLOW_COPY, workflowText } from '../content/workflow-copy';

export function FlightSchedulingWorkflowSelector({ stages, section }: { stages: { title: string; text: string }[]; section?: ContentSection }) {
  const text = (key: string) => workflowText(section, SCHEDULING_WORKFLOW_COPY, key);
  const [active, setActive] = useState(0); const stage = stages[active];
  return <section id="workflow" className="bg-[#071B33] py-20 text-white sm:py-28"><div className="mx-auto w-full max-w-7xl px-5 sm:px-8"><div className="mx-auto mb-16 max-w-3xl text-center"><h2 {...visualField("workflow", 'heading')} className="text-3xl font-bold sm:text-5xl">{text('heading')}</h2><p {...visualField("workflow", 'body')} className="mt-5 text-base text-gray-300 sm:text-lg">{text('body')}</p></div><div className="grid grid-cols-1 gap-5 md:grid-cols-5">{stages.map((item,index)=><button key={index} type="button" onClick={()=>setActive(index)} aria-pressed={index===active} className={`rounded-xl border p-5 text-start transition-colors ${index===active?'border-[#39BFF8] bg-[#0A2240]':'border-[#1267E5]/30 bg-[#0A2240]/85'}`}><span className="font-mono text-xs text-[#39BFF8]">0{index+1}</span><h3 {...visualMember(item, "title")} className="mt-2 text-sm font-bold">{item.title}</h3></button>)}</div><div className="mx-auto my-12 max-w-2xl rounded-xl border border-[#1267E5]/40 bg-[#0A2240] p-8 text-center"><AnimatePresence mode="wait"><motion.div key={active} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.3}}><h3 {...visualMember(stage, "title")} className="text-xl font-bold">{stage.title}</h3><p {...visualMember(stage, "text")} className="mt-3 text-sm text-gray-300">{stage.text}</p></motion.div></AnimatePresence></div><div className="text-center"><Link {...visualField("workflow", 'dispatchLink')} to="/products/operations-dispatch" className="inline-flex items-center gap-2 text-sm font-bold text-[#39BFF8]">{text('dispatchLink')} <ArrowRight size={16} className="rtl:rotate-180" /></Link></div></div></section>;
}
