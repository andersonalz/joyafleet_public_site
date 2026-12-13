"use client";

import { visualField, visualMember } from '../content/visual-binding';
import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import type { ContentSection } from '../content/site-contract';
import { PLATFORM_WORKFLOW_COPY, workflowText } from '../content/workflow-copy';

export interface PlatformWorkflowStage { number: number; title: string; text: string; }

export function PlatformWorkflowSelector({ workflowStages, section }: {
  workflowStages: PlatformWorkflowStage[];
  section?: ContentSection;
}) {
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);
  const text = (key: string) => workflowText(section, PLATFORM_WORKFLOW_COPY, key);
  const stage = workflowStages[activeWorkflowIndex];
  const counter = text('stageCounter').replaceAll('{current}', String(stage.number).padStart(2, '0'))
    .replaceAll('{total}', String(workflowStages.length).padStart(2, '0'));
  return <MotionConfig reducedMotion="user">{/* SECTION 4 — CONNECTED OPERATIONAL FLOW */}
        <section id="workflow" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] rounded-3xl p-8 sm:p-14 lg:p-16 border border-[#1267E5]/30 shadow-2xl text-white relative overflow-hidden">
              <div className="max-w-3xl mb-14 text-start relative z-10">
                <span {...visualField("workflow", 'eyebrow')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/20 text-[#38BDF8] border border-[#38BDF8]/30 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                  {text('eyebrow')}
                </span>
                <h2 {...visualField("workflow", 'heading')} className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
                  {text('heading')}
                </h2>
                <p {...visualField("workflow", 'body')} className="text-base sm:text-lg text-blue-100/90 leading-relaxed">
                  {text('body')}
                </p>
              </div>

              {/* Desktop horizontal track */}
              <div className="hidden md:block relative mb-12 z-10">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 -translate-y-1/2 z-0" />

                <div className="grid grid-cols-6 gap-4 relative z-10">
                  {workflowStages.map((stage, sIdx) => {
                    const isActive = sIdx === activeWorkflowIndex;
                    return (
                      <button
                        key={stage.number}
                        type="button"
                        onClick={() => setActiveWorkflowIndex(sIdx)}
                        aria-pressed={isActive}
                        aria-label={`${text('selectStage')} ${stage.number}: ${stage.title}`}
                        className="flex flex-col items-center text-center group cursor-pointer focus-visible:ring-2 focus-visible:ring-[#39BFF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none rounded-xl p-1"
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border transition-all mb-4 ${
                          isActive
                            ? 'bg-[#39BFF8] text-[#071B33] border-[#39BFF8] shadow-lg shadow-[#39BFF8]/40 scale-110'
                            : 'bg-white/10 text-gray-300 border-white/20 group-hover:border-white/50'
                        }`}>
                          {stage.number}
                        </div>
                        <h3 {...visualMember(stage, "title")} className={`text-sm font-bold tracking-tight mb-2 transition-colors ${
                          isActive ? 'text-[#39BFF8]' : 'text-gray-300 group-hover:text-white'
                        }`}>
                          {stage.title}
                        </h3>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop active display frame */}
              <div className="hidden md:block bg-[#071B33]/90 border border-[#1267E5]/40 backdrop-blur-xl rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorkflowIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-center"
                  >
                    <span className="text-[10px] font-mono tracking-widest text-[#39BFF8] uppercase block mb-2 font-bold">
                      {counter}
                    </span>
                    <h3 {...visualMember(workflowStages[activeWorkflowIndex], "title")} className="text-2xl font-bold text-white mb-4">
                      {workflowStages[activeWorkflowIndex].title}
                    </h3>
                    <p {...visualMember(workflowStages[activeWorkflowIndex], "text")} className="text-base text-blue-100 leading-relaxed max-w-lg mx-auto">
                      {workflowStages[activeWorkflowIndex].text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile vertical flow timeline */}
              <div className="block md:hidden space-y-6 relative z-10">
                <div className="absolute top-0 left-5 w-[1px] h-full bg-white/20 z-0" />

                {workflowStages.map((stage) => (
                  <div key={stage.number} className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-[#1267E5] text-white border border-[#39BFF8]/40 shrink-0">
                      {stage.number}
                    </div>
                    <div className="flex-1 bg-[#071B33]/90 border border-[#1267E5]/40 rounded-2xl p-5 text-start">
                      <h3 {...visualMember(stage, "title")} className="text-base font-bold text-white mb-1">
                        {stage.title}
                      </h3>
                      <p {...visualMember(stage, "text")} className="text-xs text-blue-100 leading-relaxed">
                        {stage.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

</MotionConfig>;
}
