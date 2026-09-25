"use client";

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from './RouterLink';

const integrationCategories = {
  aviation: { title: "Aviation Integrations", items: [{ name: "Skyputer", status: "CONFIGURABLE ADD-ON", desc: "Available as a configurable add-on subject to supported requirements and an agreed implementation scope." }, { name: "CAO IRI", status: "CONFIGURABLE ADD-ON", desc: "Available as a configurable add-on subject to configured requirements and an agreed implementation scope." }] },
  comms: { title: "Communication Channels", items: [{ name: "SMS", status: "CONFIGURABLE CHANNEL", desc: "Available as a configurable communication channel through an approved and configured provider." }, { name: "Email", status: "CONFIGURABLE CHANNEL", desc: "Available as a configurable communication channel through an approved and configured service." }] },
  custom: { title: "Scoped Custom Integrations", items: [{ name: "Weather Systems", status: "CUSTOM INTEGRATION", desc: "Weather-service connections require provider selection, API assessment and an agreed integration scope." }, { name: "Accounting Systems", status: "CUSTOM INTEGRATION", desc: "Accounting-system connections require source-system assessment, available APIs and an agreed implementation scope." }] }
} as const;

export function HomeIntegrationSelector() {
  const [activeIntegrationCategory, setActiveIntegrationCategory] = useState<keyof typeof integrationCategories>('aviation');
  return (
    <>
      {/* SECTION 10: INTEGRATIONS */}
      <section id="integrations" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">CONNECTED TO YOUR OPERATIONAL ECOSYSTEM</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233F] tracking-tight mb-6">Configured integrations. Scoped connections.</h2>
            <p className="text-lg text-[#52667F] leading-relaxed">
              Review configurable add-ons, configurable communication channels and separately assessed custom integrations.
            </p>
          </div>

          {/* Integration categories navigation */}
          <div data-aos="fade-up" data-aos-duration="400" className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              type="button"
              aria-pressed={activeIntegrationCategory === 'aviation'}
              aria-controls="integration-options-panel"
              onClick={() => setActiveIntegrationCategory('aviation')}
              className={`px-5 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                activeIntegrationCategory === 'aviation'
                  ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-sm'
                  : 'bg-white/80 backdrop-blur-md text-[#52667F] border-[#DCE8F5] hover:text-[#10233F] hover:border-[#1267E5]/30'
              }`}
            >
              Aviation Integrations
            </button>
            <button
              type="button"
              aria-pressed={activeIntegrationCategory === 'comms'}
              aria-controls="integration-options-panel"
              onClick={() => setActiveIntegrationCategory('comms')}
              className={`px-5 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                activeIntegrationCategory === 'comms'
                  ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-sm'
                  : 'bg-white/80 backdrop-blur-md text-[#52667F] border-[#DCE8F5] hover:text-[#10233F] hover:border-[#1267E5]/30'
              }`}
            >
              Communication Channels
            </button>
            <button
              type="button"
              aria-pressed={activeIntegrationCategory === 'custom'}
              aria-controls="integration-options-panel"
              onClick={() => setActiveIntegrationCategory('custom')}
              className={`px-5 py-2.5 rounded-lg border text-xs font-bold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                activeIntegrationCategory === 'custom'
                  ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-sm'
                  : 'bg-white/80 backdrop-blur-md text-[#52667F] border-[#DCE8F5] hover:text-[#10233F] hover:border-[#1267E5]/30'
              }`}
            >
              Scoped Custom Integrations
            </button>
          </div>

          {/* Selected integrations card */}
          <div id="integration-options-panel" className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/20 p-8 sm:p-12 max-w-4xl mx-auto shadow-xl flex flex-col sm:flex-row justify-between items-start gap-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#1267E5] uppercase tracking-widest block font-mono">Operational Sync</span>
              <h3 className="text-2xl font-bold text-[#10233F] tracking-tight">{integrationCategories[activeIntegrationCategory].title}</h3>
              <p className="text-[#52667F] text-xs sm:text-sm max-w-md leading-relaxed">
                Review available add-ons, configurable communication channels and connections that require separate technical assessment.
              </p>
              <div className="pt-4">
                <Link to="/products/integrations" className="text-xs font-bold text-[#1267E5] hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]">
                  Explore Integrations <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="w-full sm:w-1/2 bg-[#F5F9FE]/80 backdrop-blur-xs rounded-xl border border-[#DCE8F5] p-6">
              <span className="text-[10px] font-bold text-[#52667F] uppercase tracking-widest block mb-4 font-mono">Integration Options</span>
              <div className="space-y-4">
                {integrationCategories[activeIntegrationCategory].items.map((item) => (
                  <div key={item.name} className="border-b border-[#DCE8F5] last:border-0 pb-3 last:pb-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-[#10233F]">{item.name}</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-[#EEF7FF] text-[#1267E5] border border-[#DCE8F5] rounded font-mono uppercase">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#52667F] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-12 text-xs text-[#52667F] max-w-md mx-auto leading-relaxed">
            Additional integrations require documented requirements, available APIs and an agreed implementation scope.
          </div>
        </div>
      </section>

    </>

  );
}
