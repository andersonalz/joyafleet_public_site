"use client";

import { visualField } from '../content/visual-binding';
import { homeText } from '../content/home';
import type { ContentSection } from '../content/site-contract';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from './RouterLink';

type IntegrationCategory = 'aviation' | 'comms' | 'custom';

export function HomeIntegrationSelector({ section }: { section?: ContentSection }) {
  const text = (key: string) => homeText(section, 'integrations', key);
  const [activeIntegrationCategory, setActiveIntegrationCategory] = useState<IntegrationCategory>('aviation');
  return (
    <>
      {/* SECTION 10: INTEGRATIONS */}
      <section id="integrations" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span {...visualField("integrations", 'label')} className="text-xs font-bold tracking-widest text-[#0B549F] uppercase mb-4 block font-mono">{text('label')}</span>
            <h2 {...visualField("integrations", 'heading')} className="text-3xl sm:text-4xl font-bold text-[#10233F] tracking-tight mb-6">{text('heading')}</h2>
            <p {...visualField("integrations", 'body')} className="text-lg text-[#425873] leading-relaxed">
              {text('body')}
            </p>
          </div>

          {/* Integration categories navigation */}
          <div data-aos="fade-up" data-aos-duration="400" className="flex flex-wrap justify-center gap-2 mb-12">
            <button {...visualField("integrations", 'button')}
              type="button"
              aria-pressed={activeIntegrationCategory === 'aviation'}
              aria-controls="integration-options-panel"
              onClick={() => setActiveIntegrationCategory('aviation')}
              className={`px-5 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                activeIntegrationCategory === 'aviation'
                  ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-sm'
                  : 'bg-white/80 backdrop-blur-md text-[#425873] border-[#DCE8F5] hover:text-[#10233F] hover:border-[#1267E5]/30'
              }`}
            >
              {text('button')}
            </button>
            <button {...visualField("integrations", 'button2')}
              type="button"
              aria-pressed={activeIntegrationCategory === 'comms'}
              aria-controls="integration-options-panel"
              onClick={() => setActiveIntegrationCategory('comms')}
              className={`px-5 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                activeIntegrationCategory === 'comms'
                  ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-sm'
                  : 'bg-white/80 backdrop-blur-md text-[#425873] border-[#DCE8F5] hover:text-[#10233F] hover:border-[#1267E5]/30'
              }`}
            >
              {text('button2')}
            </button>
            <button {...visualField("integrations", 'button3')}
              type="button"
              aria-pressed={activeIntegrationCategory === 'custom'}
              aria-controls="integration-options-panel"
              onClick={() => setActiveIntegrationCategory('custom')}
              className={`px-5 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                activeIntegrationCategory === 'custom'
                  ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-sm'
                  : 'bg-white/80 backdrop-blur-md text-[#425873] border-[#DCE8F5] hover:text-[#10233F] hover:border-[#1267E5]/30'
              }`}
            >
              {text('button3')}
            </button>
          </div>

          {/* Selected integrations card */}
          <div id="integration-options-panel" className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/20 p-8 sm:p-12 max-w-4xl mx-auto shadow-xl flex flex-col sm:flex-row justify-between items-start gap-8">
            <div className="space-y-4">
              <span {...visualField("integrations", 'label2')} className="text-xs font-bold text-[#0B549F] uppercase tracking-widest block font-mono">{text('label2')}</span>
              <h3 {...visualField("integrations", activeIntegrationCategory + '_title')} className="text-2xl font-bold text-[#10233F] tracking-tight">{text(activeIntegrationCategory + '_title')}</h3>
              <p {...visualField("integrations", 'body2')} className="text-[#425873] text-xs sm:text-sm max-w-md leading-relaxed">
                {text('body2')}
              </p>
              <div className="pt-4">
                <Link {...visualField("integrations", 'link')} to="/products/integrations" className="text-xs font-bold text-[#0B549F] hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]">
                  {text('link')}<ArrowRight size={12} aria-hidden="true" className="rtl:rotate-180" />
                </Link>
              </div>
            </div>

            <div className="w-full sm:w-1/2 bg-[#F5F9FE]/80 backdrop-blur-xs rounded-xl border border-[#DCE8F5] p-6">
              <span {...visualField("integrations", 'label3')} className="text-[10px] font-bold text-[#425873] uppercase tracking-widest block mb-4 font-mono">{text('label3')}</span>
              <div className="space-y-4">
                {[1, 2].map((index) => (
                  <div key={index} className="border-b border-[#DCE8F5] last:border-0 pb-3 last:pb-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span {...visualField("integrations", activeIntegrationCategory + '_' + index + '_name')} className="text-xs font-bold text-[#10233F]">{text(activeIntegrationCategory + '_' + index + '_name')}</span>
                      <span {...visualField("integrations", activeIntegrationCategory + '_' + index + '_status')} className="text-[9px] font-bold px-2 py-0.5 bg-[#EEF7FF] text-[#0B549F] border border-[#DCE8F5] rounded font-mono uppercase">
                        {text(activeIntegrationCategory + '_' + index + '_status')}
                      </span>
                    </div>
                    <p {...visualField("integrations", activeIntegrationCategory + '_' + index + '_desc')} className="text-[11px] text-[#425873] leading-relaxed">{text(activeIntegrationCategory + '_' + index + '_desc')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div {...visualField("integrations", 'text')} className="text-center mt-12 text-xs text-[#425873] max-w-md mx-auto leading-relaxed">
            {text('text')}
          </div>
        </div>
      </section>

    </>

  );
}
