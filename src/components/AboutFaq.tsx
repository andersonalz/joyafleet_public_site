"use client";

import { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

export interface AboutFaqItem { question: string; answer: string; }

export function AboutFaq({ faqs }: { faqs: AboutFaqItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-28 relative isolate">
      <div className="px-5 sm:px-8 max-w-4xl mx-auto w-full">
        <div className="mb-14 text-left">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono"><Sparkles size={12} className="text-[#1267E5]" /> QUESTIONS & ANSWERS</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-4">Frequently Asked Questions</h2>
          <p className="text-base sm:text-lg text-gray-700">Clear answers about Joya Fleet origin, capabilities, deployment models and support.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return <div key={faq.question} className={`bg-white/90 backdrop-blur-md border transition-all rounded-2xl overflow-hidden ${isOpen ? 'border-[#1267E5] shadow-lg shadow-[#1267E5]/10' : 'border-gray-200/80 hover:border-[#1267E5]/40 shadow-xs'}`}>
              <button type="button" onClick={() => setOpenFaq(isOpen ? null : idx)} aria-expanded={isOpen} className="w-full text-left p-6 flex justify-between items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]">
                <h3 className="text-base sm:text-lg font-bold text-gray-950 pr-4">{faq.question}</h3>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${isOpen ? 'bg-[#1267E5] text-white rotate-180' : 'bg-gray-100 text-gray-600'}`}><ChevronDown size={16} /></div>
              </button>
              {isOpen && <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-gray-700 leading-relaxed border-t border-gray-100">{faq.answer}</div>}
            </div>;
          })}
        </div>
      </div>
    </section>
  );
}
