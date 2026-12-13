/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { visualField, visualMember } from '../content/visual-binding';
import { Fragment, type ReactNode } from 'react';
import { SOLUTIONS_CONTENT, solutionText, SOLUTIONS_LIST, SOLUTIONS_DATA, OPERATIONAL_CAPABILITIES_MATRIX } from '../content/solutions';
import { editableCopy } from '../content/editable-copy';
import type { ContentDocument } from '../content/site-contract';
import Link from '../components/RouterLink';
import { HeroBackground } from '../components/HeroBackground';
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
  Sliders,
  FileCheck
} from 'lucide-react';
import { SolutionSelector } from '../components/SolutionSelector';
import { MotionReveal } from '../components/MotionReveal';

export default function Solutions({ document = SOLUTIONS_CONTENT }: { document?: ContentDocument }) {
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const text = (id: string, key: string) => solutionText(saved.get(id), id, key);
  const selector = saved.get('selector');
  const solutions = editableCopy(SOLUTIONS_LIST, 'tabs', selector);
  const details = editableCopy(SOLUTIONS_DATA, 'models', selector);
  const matrix = editableCopy(OPERATIONAL_CAPABILITIES_MATRIX, 'matrix', saved.get('capabilities'));
  const blocks: Record<string, ReactNode> = {
    /* HERO SECTION */

    'hero': (
      <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0">
          <HeroBackground />
          <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
            
            {/* Breadcrumb */}
            <MotionReveal
              variant="aboutBreadcrumb"
              data-aos="fade-down"
            >
              <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 mb-8 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
                <Link {...visualField('hero', 'link')} to="/" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
                <ChevronRight size={10} aria-hidden="true" className="rtl:rotate-180 text-blue-300" />
                <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
              </nav>
            </MotionReveal>

            {/* Hero Card */}
            <MotionReveal
              variant="hero"
              data-aos="fade-right"
              className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 lg:p-12 border border-white/80 shadow-2xl shadow-[#071E3D]/40 mb-8 text-gray-900"
            >
              <div className="max-w-3xl text-start">
                <span {...visualField('hero', 'label2')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                  <Sparkles size={12} aria-hidden="true" className="text-[#1267E5]" />{text('hero', 'label2')}
                </span>
                
                <h1 {...visualField('hero', 'heading')} className="text-4xl sm:text-6xl font-bold text-gray-900 tracking-tight leading-tight mb-4">
                  {text('hero', 'heading')}
                </h1>
                
                <p {...visualField('hero', 'body')} className="text-xl sm:text-2xl font-bold text-[#1267E5] mb-4">
                  {text('hero', 'body')}
                </p>
                
                <p {...visualField('hero', 'body2')} className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mb-8">
                  {text('hero', 'body2')}
                </p>
              </div>

              {/* Quick Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-gray-200/80">
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span {...visualField('hero', 'label3')} className="text-[10px] font-mono text-gray-500 uppercase block font-bold">{text('hero', 'label3')}</span>
                  <span {...visualField('hero', 'label4')} className="text-lg sm:text-xl font-bold text-gray-900 font-mono">{text('hero', 'label4')}</span>
                </div>
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span {...visualField('hero', 'label5')} className="text-[10px] font-mono text-gray-500 uppercase block font-bold">{text('hero', 'label5')}</span>
                  <span {...visualField('hero', 'label6')} className="text-lg sm:text-xl font-bold text-[#1267E5] font-mono">{text('hero', 'label6')}</span>
                </div>
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span {...visualField('hero', 'label7')} className="text-[10px] font-mono text-gray-500 uppercase block font-bold">{text('hero', 'label7')}</span>
                  <span {...visualField('hero', 'label8')} className="text-lg sm:text-xl font-bold text-gray-900 font-mono">{text('hero', 'label8')}</span>
                </div>
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span {...visualField('hero', 'label9')} className="text-[10px] font-mono text-gray-500 uppercase block font-bold">{text('hero', 'label9')}</span>
                  <span {...visualField('hero', 'label10')} className="text-lg sm:text-xl font-bold text-[#1267E5] font-mono">{text('hero', 'label10')}</span>
                </div>
              </div>
            </MotionReveal>

          </div>
      </section>
    ),

        selector: <SolutionSelector solutions={solutions} solutionsData={details} section={selector} />,
    /* MATRIX COMPARISON SECTION */

    'capabilities': (
      <section id="capabilities" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-14 text-start">
              <span {...visualField('capabilities', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Sliders size={12} className="text-[#1267E5]" />{text('capabilities', 'label')}
              </span>
              <h2 {...visualField('capabilities', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('capabilities', 'heading')}
              </h2>
              <p {...visualField('capabilities', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('capabilities', 'body')}
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#071B33] to-[#040E1A] text-white text-xs font-mono uppercase tracking-wider">
                      <th {...visualField('capabilities', 'column')} className="p-5 font-bold border-b border-white/10">{text('capabilities', 'column')}</th>
                      <th {...visualField('capabilities', 'column2')} className="p-5 font-bold border-b border-white/10">{text('capabilities', 'column2')}</th>
                      <th {...visualField('capabilities', 'column3')} className="p-5 font-bold border-b border-white/10">{text('capabilities', 'column3')}</th>
                      <th {...visualField('capabilities', 'column4')} className="p-5 font-bold border-b border-white/10">{text('capabilities', 'column4')}</th>
                      <th {...visualField('capabilities', 'column5')} className="p-5 font-bold border-b border-white/10">{text('capabilities', 'column5')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/80 text-xs sm:text-sm">
                    {matrix.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#1267E5]/5 transition-colors">
                        <td className="p-5 font-bold text-gray-950 font-mono text-xs flex items-center gap-2">
                          <FileCheck size={14} className="text-[#1267E5] shrink-0" />
                          <span {...visualMember(row, "capability")}>{row.capability}</span>
                        </td>
                        <td {...visualMember(row, "business")} className="p-5 text-gray-700 font-medium">{row.business}</td>
                        <td {...visualMember(row, "charter")} className="p-5 text-gray-700 font-medium">{row.charter}</td>
                        <td {...visualMember(row, "scheduled")} className="p-5 text-[#1267E5] font-bold">{row.scheduled}</td>
                        <td {...visualMember(row, "cargo")} className="p-5 text-gray-700 font-medium">{row.cargo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
      </section>
    ),

    'solutions-cta-section': (
      <section id="solutions-cta-section" className="py-20 sm:py-28 relative isolate overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="relative overflow-hidden rounded-3xl bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] p-8 sm:p-14 text-white border border-[#1267E5]/30 shadow-2xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="absolute top-0 right-0 w-96 h-96 bg-radial-gradient from-[#1267E5]/25 to-transparent pointer-events-none rounded-full blur-3xl" />

              <div className="max-w-2xl relative z-10">
                <span {...visualField('solutions-cta-section', 'label')} className="text-[10px] font-mono tracking-widest text-[#39BFF8] uppercase font-bold block mb-2">
                  {text('solutions-cta-section', 'label')}
                </span>
                <h2 {...visualField('solutions-cta-section', 'heading')} className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                  {text('solutions-cta-section', 'heading')}
                </h2>
                <p {...visualField('solutions-cta-section', 'body')} className="text-blue-100 text-base sm:text-lg leading-relaxed font-normal">
                  {text('solutions-cta-section', 'body')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto shrink-0">
                <Link
                  to="/contact?intent=demo"
                  className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-4 rounded-xl text-sm shadow-lg shadow-[#EE1C25]/25 flex items-center justify-center gap-2"
                >
                  <span {...visualField('solutions-cta-section', 'label2')}>{text('solutions-cta-section', 'label2')}</span>
                  <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                </Link>
                <Link
                  to="/contact?intent=customization"
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-center font-bold px-6 py-4 rounded-xl text-sm flex items-center justify-center"
                >
                  <span {...visualField('solutions-cta-section', 'label3')}>{text('solutions-cta-section', 'label3')}</span>
                </Link>
              </div>
            </div>
          </div>
      </section>
    ),

  };
  const order = new Set([...saved.keys(), ...SOLUTIONS_CONTENT.sections.map(({ id }) => id)]);
  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen text-gray-900 font-sans">
      {[...order].filter((id) => Object.hasOwn(blocks, id) && saved.get(id)?.visible !== false).map((id) => (
        <Fragment key={id}>{blocks[id]}</Fragment>
      ))}
    </div>
  );
}
