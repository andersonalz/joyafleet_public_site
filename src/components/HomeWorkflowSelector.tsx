"use client";

import { bundledScreenshot } from '../content/screenshots';
import { visualField } from '../content/visual-binding';
import { HOME_WORKFLOW_IMAGES, homeText } from '../content/home';
import type { ContentSection } from '../content/site-contract';

import { useContext, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, BarChart3, Calendar, Check, FileText, Radio, Users } from 'lucide-react';
import { LinkLocale } from './LinkLocale';
import Link from './RouterLink';

const workflowImageSizes = '(min-width: 1440px) 694px, (min-width: 1024px) calc(58.33vw - 146px), (min-width: 640px) calc(100vw - 164px), calc(100vw - 108px)';

const workflowStages = ['plan','coordinate','dispatch','execute','report'] as const;

export function HomeWorkflowSelector({ section }: { section?: ContentSection }) {
  const locale = useContext(LinkLocale);
  const image = (key: keyof typeof HOME_WORKFLOW_IMAGES) => bundledScreenshot(section?.images[key] ?? HOME_WORKFLOW_IMAGES[key], locale, !section?.images[key] || section.images[key].alt === HOME_WORKFLOW_IMAGES[key].alt);
  const text = (key: string) => homeText(section, 'workflow', key);
  const [activeWorkflowStage, setActiveWorkflowStage] = useState<typeof workflowStages[number]>('report');
  return (
    <section id="workflow" className="py-24 sm:py-32 relative isolate overflow-hidden w-full">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
          <span {...visualField("workflow", 'label')} className="text-xs font-bold tracking-widest text-[#0B549F] uppercase mb-4 block font-mono">{text('label')}</span>
          <h2 {...visualField("workflow", 'heading')} className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-6 tracking-tight">{text('heading')}</h2>
          <p {...visualField("workflow", 'body')} className="text-lg text-[#425873] leading-relaxed mb-6">
            {text('body')}
          </p>
        </div>

        {/* Interactive Steps Selection */}
        <div data-aos="fade-up" data-aos-duration="400" className="flex flex-wrap justify-center gap-2 mb-12">
          {workflowStages.map((stage, idx) => (
            <button key={stage}
              {...visualField("workflow", 'tab_' + stage)}
              type="button"
              aria-pressed={activeWorkflowStage === stage}
              aria-controls="workflow-stage-content"
              onClick={() => setActiveWorkflowStage(stage)}
              className={`px-6 py-3 rounded-lg border text-center flex items-center gap-2 font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                activeWorkflowStage === stage
                  ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-md'
                  : 'bg-white/80 backdrop-blur-md text-[#425873] border-[#DCE8F5] hover:text-[#10233F] hover:bg-white'
              }`}
            >
              <span className="w-5 h-5 rounded-md flex items-center justify-center border text-[10px] font-bold border-current" aria-hidden="true">
                {idx + 1}
              </span>
              {text('tab_' + stage)}
            </button>
          ))}
        </div>

        {/* Visual & Details Container */}
        <div id="workflow-stage-content" className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/20 overflow-hidden shadow-xl lg:grid lg:grid-cols-12 min-h-[560px]">
          {/* Visual Panel / Mock Interface */}
          <div className="lg:col-span-7 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[#002D70] bg-[#071B33]/90 text-gray-200 flex flex-col justify-between relative font-mono text-xs">
              
            <div {...visualField("workflow", 'text')} className="absolute top-4 right-4 bg-[#002D70]/80 border border-[#1267E5]/30 text-[10px] px-3 py-1 rounded-full text-[#39BFF8] tracking-wider font-mono">
              {text('text')}
            </div>

            <div>
              <div className="flex items-center justify-between border-b border-[#002D70] pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#39BFF8]" aria-hidden="true" />
                  <span className="font-bold tracking-wide text-white"><span {...visualField('workflow', 'label2')}>{text('label2')}</span>{activeWorkflowStage.toUpperCase()}</span>
                </div>
                <span {...visualField("workflow", 'label3')} className="text-[#AFC0D2] hidden sm:inline">{text('label3')}</span>
              </div>

                {activeWorkflowStage === 'plan' && (
                  <div
                    key="plan"
                    className="home-workflow-enter space-y-4"
                  >
                    <h4 {...visualField("workflow", 'cardTitle')} className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Calendar size={14} className="text-[#39BFF8]" aria-hidden="true" />{text('cardTitle')}
                    </h4>
                    <p {...visualField("workflow", 'body2')} className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                      {text('body2')}
                    </p>
                    <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                      <Image {...visualField('workflow', 'scheduling')}
                        src={image('scheduling').src}
                        alt={image('scheduling').alt}
                        width={image('scheduling').width}
                        height={image('scheduling').height}
                        sizes={workflowImageSizes}
                        className="w-full h-auto object-cover max-h-[400px]"
                      />
                    </div>
                  </div>
                )}

                {activeWorkflowStage === 'coordinate' && (
                  <div
                    key="coordinate"
                    className="home-workflow-enter space-y-4"
                  >
                    <h4 {...visualField("workflow", 'cardTitle2')} className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Users size={14} className="text-[#39BFF8]" aria-hidden="true" />{text('cardTitle2')}
                    </h4>
                    <p {...visualField("workflow", 'body3')} className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                      {text('body3')}
                    </p>
                    <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                      <Image {...visualField('workflow', 'operations')}
                        src={image('operations').src}
                        alt={image('operations').alt}
                        width={image('operations').width}
                        height={image('operations').height}
                        sizes={workflowImageSizes}
                        className="w-full h-auto object-cover max-h-[400px]"
                      />
                    </div>
                  </div>
                )}

                {activeWorkflowStage === 'dispatch' && (
                  <div
                    key="dispatch"
                    className="home-workflow-enter space-y-4"
                  >
                    <h4 {...visualField("workflow", 'cardTitle3')} className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                      <FileText size={14} className="text-[#39BFF8]" aria-hidden="true" />{text('cardTitle3')}
                    </h4>
                    <p {...visualField("workflow", 'body4')} className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                      {text('body4')}
                    </p>
                    <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                      <Image {...visualField('workflow', 'dispatch')}
                        src={image('dispatch').src}
                        alt={image('dispatch').alt}
                        width={image('dispatch').width}
                        height={image('dispatch').height}
                        sizes={workflowImageSizes}
                        className="w-full h-auto object-cover max-h-[400px]"
                      />
                    </div>
                  </div>
                )}

                {activeWorkflowStage === 'execute' && (
                  <div
                    key="execute"
                    className="home-workflow-enter space-y-4"
                  >
                    <h4 {...visualField("workflow", 'cardTitle4')} className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Radio size={14} className="text-[#EE1C25]" aria-hidden="true" />{text('cardTitle4')}
                    </h4>
                    <p {...visualField("workflow", 'body5')} className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                      {text('body5')}
                    </p>
                    <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                      <Image {...visualField('workflow', 'flightWatch')}
                        src={image('flightWatch').src}
                        alt={image('flightWatch').alt}
                        width={image('flightWatch').width}
                        height={image('flightWatch').height}
                        sizes={workflowImageSizes}
                        className="w-full h-auto object-cover max-h-[400px]"
                      />
                    </div>
                  </div>
                )}

                {activeWorkflowStage === 'report' && (
                  <div
                    key="report"
                    className="home-workflow-enter space-y-4"
                  >
                    <h4 {...visualField("workflow", 'cardTitle5')} className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                      <BarChart3 size={14} className="text-[#39BFF8]" aria-hidden="true" />{text('cardTitle5')}
                    </h4>
                    <p {...visualField("workflow", 'body6')} className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                      {text('body6')}
                    </p>
                    <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                      <img {...visualField('workflow', 'reporting')}
                        src={image('reporting').src}
                        srcSet={image('reporting').src === HOME_WORKFLOW_IMAGES.reporting.src ? "/images/reports-interface-384.webp 384w, /images/reports-interface-640.webp 640w, /images/reports-interface-768.webp 768w, /images/reports-interface-1200.webp 1200w, /images/reports-interface-1920.webp 1920w" : undefined}
                        loading="lazy"
                        decoding="async"
                        alt={image('reporting').alt}
                        width={image('reporting').width}
                        height={image('reporting').height}
                        sizes={workflowImageSizes}
                        className="w-full h-auto object-cover max-h-[400px]"
                      />
                    </div>
                  </div>
                )}

            </div>

            <div className="mt-8 pt-4 border-t border-[#002D70] text-[#AFC0D2] flex justify-between items-center text-[10px]">
              <span {...visualField("workflow", 'screenshotTitle')}>{text('screenshotTitle')}</span>
              <span {...visualField("workflow", 'screenshotDescription')}>{text('screenshotDescription')}</span>
            </div>
          </div>

          {/* Content Details Panel */}
          <div className="lg:col-span-5 p-10 sm:p-14 flex flex-col justify-between bg-white/90 backdrop-blur-md">
            <div>
              <span {...visualField("workflow", 'label4')} className="text-sm font-bold text-[#0B549F] uppercase tracking-widest block mb-3 font-mono">{text('label4')}</span>

                {activeWorkflowStage === 'plan' && (
                  <div key="plan-details" className="home-workflow-enter">
                    <h3 {...visualField("workflow", 'subheading')} className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">{text('subheading')}</h3>
                    <p {...visualField("workflow", 'body7')} className="text-[#425873] text-base sm:text-lg leading-relaxed mb-8">
                      {text('body7')}
                    </p>
                    <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                      <li {...visualField("workflow", 'listItem')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem')}</li>
                      <li {...visualField("workflow", 'listItem2')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem2')}</li>
                      <li {...visualField("workflow", 'listItem3')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem3')}</li>
                    </ul>
                  </div>
                )}

                {activeWorkflowStage === 'coordinate' && (
                  <div key="coordinate-details" className="home-workflow-enter">
                    <h3 {...visualField("workflow", 'subheading2')} className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">{text('subheading2')}</h3>
                    <p {...visualField("workflow", 'body8')} className="text-[#425873] text-base sm:text-lg leading-relaxed mb-8">
                      {text('body8')}
                    </p>
                    <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                      <li {...visualField("workflow", 'listItem4')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem4')}</li>
                      <li {...visualField("workflow", 'listItem5')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem5')}</li>
                      <li {...visualField("workflow", 'listItem6')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem6')}</li>
                    </ul>
                  </div>
                )}

                {activeWorkflowStage === 'dispatch' && (
                  <div key="dispatch-details" className="home-workflow-enter">
                    <h3 {...visualField("workflow", 'subheading3')} className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">{text('subheading3')}</h3>
                    <p {...visualField("workflow", 'body9')} className="text-[#425873] text-base sm:text-lg leading-relaxed mb-8">
                      {text('body9')}
                    </p>
                    <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                      <li {...visualField("workflow", 'listItem7')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem7')}</li>
                      <li {...visualField("workflow", 'listItem8')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem8')}</li>
                      <li {...visualField("workflow", 'listItem9')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem9')}</li>
                    </ul>
                  </div>
                )}

                {activeWorkflowStage === 'execute' && (
                  <div key="execute-details" className="home-workflow-enter">
                    <h3 {...visualField("workflow", 'subheading4')} className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">{text('subheading4')}</h3>
                    <p {...visualField("workflow", 'body10')} className="text-[#425873] text-base sm:text-lg leading-relaxed mb-8">
                      {text('body10')}
                    </p>
                    <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                      <li {...visualField("workflow", 'listItem10')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem10')}</li>
                      <li {...visualField("workflow", 'listItem11')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem11')}</li>
                      <li {...visualField("workflow", 'listItem12')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem12')}</li>
                    </ul>
                  </div>
                )}

                {activeWorkflowStage === 'report' && (
                  <div key="report-details" className="home-workflow-enter">
                    <h3 {...visualField("workflow", 'subheading5')} className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">{text('subheading5')}</h3>
                    <p {...visualField("workflow", 'body11')} className="text-[#425873] text-base sm:text-lg leading-relaxed mb-8">
                      {text('body11')}
                    </p>
                    <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                      <li {...visualField("workflow", 'listItem13')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem13')}</li>
                      <li {...visualField("workflow", 'listItem14')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem14')}</li>
                      <li {...visualField("workflow", 'listItem15')} className="flex items-center gap-2.5"><Check size={16} className="text-[#0B549F] shrink-0" aria-hidden="true" />{text('listItem15')}</li>
                    </ul>
                  </div>
                )}

            </div>

            <div className="border-t border-[#DCE8F5] pt-8 mt-8">
              <Link {...visualField("workflow", 'link')} to="/products" className="text-base font-bold text-[#0B549F] hover:text-[#1F8BFF] inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]">
                {text('link')}<ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>


  );
}
