"use client";

import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';

export interface ExecutionStage {
  number: string;
  title: string;
  text: string;
}

interface DispatchExecutionSelectorProps {
  stages: ExecutionStage[];
}

export function DispatchExecutionSelector({ stages }: DispatchExecutionSelectorProps) {
  const [activeExecutionIndex, setActiveExecutionIndex] = useState(0);
  const activeStage = stages[activeExecutionIndex];

  return (
    <MotionConfig reducedMotion="user">
      <div className="hidden md:block relative mb-12" data-aos="fade-up" data-aos-duration="750">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#1267E5]/30 -translate-y-1/2 z-0" />

        <div className="grid grid-cols-5 gap-4 relative z-10">
          {stages.map((stage, idx) => {
            const isActive = idx === activeExecutionIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveExecutionIndex(idx)}
                className="flex flex-col items-center text-center group cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-[#39BFF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none p-1"
                aria-label={`View stage: ${stage.title}`}
                aria-pressed={isActive}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs border transition-all mb-4 ${
                  isActive
                    ? 'bg-[#1267E5] text-white border-[#39BFF8] shadow-lg shadow-[#1267E5]/40 ring-2 ring-[#39BFF8]/40'
                    : 'bg-[#071B33] text-gray-400 border-[#1267E5]/30 group-hover:border-[#39BFF8]/60'
                }`}>
                  0{idx + 1}
                </div>
                <h3 className={`text-xs font-bold tracking-tight mb-2 transition-colors ${
                  isActive ? 'text-[#39BFF8]' : 'text-gray-400 group-hover:text-gray-200'
                }`}>
                  {stage.title}
                </h3>
              </button>
            );
          })}
        </div>
      </div>

      <div className="hidden md:block bg-[#0A2240] border border-[#1267E5]/40 rounded-xl p-8 max-w-2xl mx-auto mb-12 shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeExecutionIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-white mb-3">
              {activeStage.title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {activeStage.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
