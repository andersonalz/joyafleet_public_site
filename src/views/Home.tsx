import { visualField } from '../content/visual-binding';
import { Fragment, type ReactNode } from 'react';
import { HOME_CONTENT, homeText, sectionText } from '../content/home';
import type { ContentDocument } from '../content/site-contract';
import Link from '../components/RouterLink';
import { ArrowRight, BarChart3, Calendar, FileText, Layers, Settings, Users } from 'lucide-react';
import { AviationHero } from '../components/AviationHero';
import { HomeIntegrationSelector } from '../components/HomeIntegrationSelector';
import { HomeProductExperienceTabs } from '../components/HomeProductExperienceTabs';
import { HomeWorkflowSelector } from '../components/HomeWorkflowSelector';

export default function Home({ document = HOME_CONTENT, persianHero, preview = false }: {
  document?: ContentDocument;
  persianHero?: (typeof HOME_CONTENT.sections)[number];
  preview?: boolean;
}) {
  const sections = new Map(document.sections.map((section) => [section.id, section]));
  const text = (id: string, key: string) => homeText(sections.get(id), id, key);
  const cta = (field: string) => sectionText(sections.get('cta'), field, HOME_CONTENT.sections[HOME_CONTENT.sections.length - 1]);
  const blocks: Record<string, ReactNode> = {
/* SECTION 1: HERO SECTION */
      hero: <AviationHero section={sections.get('hero')} fallback={persianHero} rtl={!!persianHero} preview={preview} />,

/* SECTION 2: EXECUTIVE VALUE PROPOSITION */
    'executive-value': (
      <section id="executive-value" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span {...visualField('executive-value', 'label')} className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">{text('executive-value', 'label')}</span>
            <h2 {...visualField('executive-value', 'heading')} className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
              {text('executive-value', 'heading')}
            </h2>
            <p {...visualField('executive-value', 'body')} className="text-lg text-[#52667F] leading-relaxed">
              {text('executive-value', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="50"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-[#EEF7FF] rounded-xl flex items-center justify-center text-[#1267E5] mb-6 border border-[#DCE8F5]">
                  <Layers size={22} aria-hidden="true" />
                </div>
                <h3 {...visualField('executive-value', 'subheading')} className="text-xl font-bold text-[#10233F] mb-3">{text('executive-value', 'subheading')}</h3>
                <p {...visualField('executive-value', 'body2')} className="text-[#52667F] text-sm sm:text-base leading-relaxed">
                  {text('executive-value', 'body2')}
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="100"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-[#EEF7FF] rounded-xl flex items-center justify-center text-[#1267E5] mb-6 border border-[#DCE8F5]">
                  <Settings size={22} aria-hidden="true" />
                </div>
                <h3 {...visualField('executive-value', 'subheading2')} className="text-xl font-bold text-[#10233F] mb-3">{text('executive-value', 'subheading2')}</h3>
                <p {...visualField('executive-value', 'body3')} className="text-[#52667F] text-sm sm:text-base leading-relaxed">
                  {text('executive-value', 'body3')}
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="150"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-[#EEF7FF] rounded-xl flex items-center justify-center text-[#1267E5] mb-6 border border-[#DCE8F5]">
                  <BarChart3 size={22} aria-hidden="true" />
                </div>
                <h3 {...visualField('executive-value', 'subheading3')} className="text-xl font-bold text-[#10233F] mb-3">{text('executive-value', 'subheading3')}</h3>
                <p {...visualField('executive-value', 'body4')} className="text-[#52667F] text-sm sm:text-base leading-relaxed">
                  {text('executive-value', 'body4')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),

      workflow: <HomeWorkflowSelector section={sections.get('workflow')} />,

/* SECTION 4: PLATFORM OVERVIEW */
    'platform-overview': (
      <section id="platform-overview" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span {...visualField('platform-overview', 'label')} className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">{text('platform-overview', 'label')}</span>
            <h2 {...visualField('platform-overview', 'heading')} className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
              {text('platform-overview', 'heading')}
            </h2>
            <p {...visualField('platform-overview', 'body')} className="text-lg text-[#52667F] leading-relaxed">
              {text('platform-overview', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Module 1 */}
            <Link 
              to="/products/flight-scheduling"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="40"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-start block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white">
                <Calendar size={18} aria-hidden="true" />
              </div>
              <h3 {...visualField('platform-overview', 'subheading')} className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5]">{text('platform-overview', 'subheading')}</h3>
              <p {...visualField('platform-overview', 'body2')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('platform-overview', 'body2')}
              </p>
            </Link>

            {/* Module 2 */}
            <Link 
              to="/products/operations-dispatch"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="80"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-start block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white">
                <FileText size={18} aria-hidden="true" />
              </div>
              <h3 {...visualField('platform-overview', 'subheading2')} className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5]">{text('platform-overview', 'subheading2')}</h3>
              <p {...visualField('platform-overview', 'body3')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('platform-overview', 'body3')}
              </p>
            </Link>

            {/* Module 3 */}
            <Link 
              to="/products/crew-management-ftl"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="120"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-start block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white">
                <Users size={18} aria-hidden="true" />
              </div>
              <h3 {...visualField('platform-overview', 'subheading3')} className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5]">{text('platform-overview', 'subheading3')}</h3>
              <p {...visualField('platform-overview', 'body4')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('platform-overview', 'body4')}
              </p>
            </Link>

            {/* Module 4 */}
            <Link 
              to="/products/fleet-maintenance"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="160"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-start block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white">
                <Settings size={18} aria-hidden="true" />
              </div>
              <h3 {...visualField('platform-overview', 'subheading4')} className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5]">{text('platform-overview', 'subheading4')}</h3>
              <p {...visualField('platform-overview', 'body5')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('platform-overview', 'body5')}
              </p>
            </Link>

            {/* Module 5 */}
            <Link 
              to="/products/reporting-analytics"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="200"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-start block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white">
                <BarChart3 size={18} aria-hidden="true" />
              </div>
              <h3 {...visualField('platform-overview', 'subheading5')} className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5]">{text('platform-overview', 'subheading5')}</h3>
              <p {...visualField('platform-overview', 'body6')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('platform-overview', 'body6')}
              </p>
            </Link>

            {/* Module 6 */}
            <Link 
              to="/products/integrations"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="240"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-start block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white">
                <Layers size={18} aria-hidden="true" />
              </div>
              <h3 {...visualField('platform-overview', 'subheading6')} className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5]">{text('platform-overview', 'subheading6')}</h3>
              <p {...visualField('platform-overview', 'body7')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('platform-overview', 'body7')}
              </p>
            </Link>
          </div>
        </div>
      </section>
    ),

      'product-experience': <HomeProductExperienceTabs section={sections.get('product-experience')} />,

/* SECTION 6: PAPERLESS OPERATIONAL TRANSFORMATION */
    'paperless': (
      <section id="paperless" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-gradient-to-b from-[#071B33]/90 to-[#0D2E55]/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-[#1267E5]/30 shadow-2xl text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div data-aos="fade-right" data-aos-duration="450" className="lg:col-span-5">
                <span {...visualField('paperless', 'label')} className="text-xs font-bold tracking-widest text-[#39BFF8] uppercase mb-4 block font-mono">{text('paperless', 'label')}</span>
                <h2 {...visualField('paperless', 'heading')} className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight leading-[1.1] text-white">
                  {text('paperless', 'heading')}
                </h2>
                <p {...visualField('paperless', 'body')} className="text-[#D7E5F3] text-base sm:text-lg leading-relaxed mb-8">
                  {text('paperless', 'body')}
                </p>
                <div className="bg-[#002D70]/60 border border-[#1267E5]/40 p-6 rounded-xl mb-4 backdrop-blur-md">
                  <span {...visualField('paperless', 'label2')} className="text-[10px] font-mono font-bold tracking-wider text-[#39BFF8] block mb-2 uppercase">{text('paperless', 'label2')}</span>
                  <span {...visualField('paperless', 'label3')} className="text-sm font-semibold text-white">{text('paperless', 'label3')}</span>
                  <p {...visualField('paperless', 'body2')} className="text-xs text-[#AFC0D2] mt-2 leading-relaxed">
                    {text('paperless', 'body2')}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Benefit 1 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="50" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span {...visualField('paperless', 'label4')} className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">{text('paperless', 'label4')}</span>
                  <h3 {...visualField('paperless', 'subheading')} className="text-lg font-bold text-white mb-2">{text('paperless', 'subheading')}</h3>
                  <p {...visualField('paperless', 'body3')} className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    {text('paperless', 'body3')}
                  </p>
                </div>

                {/* Benefit 2 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="100" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span {...visualField('paperless', 'label5')} className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">{text('paperless', 'label5')}</span>
                  <h3 {...visualField('paperless', 'subheading2')} className="text-lg font-bold text-white mb-2">{text('paperless', 'subheading2')}</h3>
                  <p {...visualField('paperless', 'body4')} className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    {text('paperless', 'body4')}
                  </p>
                </div>

                {/* Benefit 3 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="150" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span {...visualField('paperless', 'label6')} className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">{text('paperless', 'label6')}</span>
                  <h3 {...visualField('paperless', 'subheading3')} className="text-lg font-bold text-white mb-2">{text('paperless', 'subheading3')}</h3>
                  <p {...visualField('paperless', 'body5')} className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    {text('paperless', 'body5')}
                  </p>
                </div>

                {/* Benefit 4 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="200" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span {...visualField('paperless', 'label7')} className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">{text('paperless', 'label7')}</span>
                  <h3 {...visualField('paperless', 'subheading4')} className="text-lg font-bold text-white mb-2">{text('paperless', 'subheading4')}</h3>
                  <p {...visualField('paperless', 'body6')} className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    {text('paperless', 'body6')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),

/* SECTION 7: CUSTOMIZATION */
    'customization': (
      <section id="customization" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-aos="fade-right" data-aos-duration="450" className="lg:col-span-5">
              <span {...visualField('customization', 'label')} className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">{text('customization', 'label')}</span>
              <h2 {...visualField('customization', 'heading')} className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
                {text('customization', 'heading')}
              </h2>
              <p {...visualField('customization', 'body')} className="text-[#52667F] text-sm sm:text-base leading-relaxed mb-8">
                {text('customization', 'body')}
              </p>
              <Link {...visualField('customization', 'link')}
                to="/contact?intent=customization" 
                className="inline-flex items-center gap-2 bg-[#1267E5] text-white font-bold px-6 py-3.5 rounded-lg text-sm hover:bg-[#1F8BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 shadow-xs"
              >
                {text('customization', 'link')}<ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="50" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs space-y-2">
                <span {...visualField('customization', 'label2')} className="text-xs font-bold font-mono text-[#1267E5] uppercase">{text('customization', 'label2')}</span>
                <h3 {...visualField('customization', 'subheading')} className="text-lg font-bold text-[#10233F]">{text('customization', 'subheading')}</h3>
                <p {...visualField('customization', 'body2')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  {text('customization', 'body2')}
                </p>
              </div>

              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="100" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs space-y-2">
                <span {...visualField('customization', 'label3')} className="text-xs font-bold font-mono text-[#1267E5] uppercase">{text('customization', 'label3')}</span>
                <h3 {...visualField('customization', 'subheading2')} className="text-lg font-bold text-[#10233F]">{text('customization', 'subheading2')}</h3>
                <p {...visualField('customization', 'body3')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  {text('customization', 'body3')}
                </p>
              </div>

              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="150" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs space-y-2">
                <span {...visualField('customization', 'label4')} className="text-xs font-bold font-mono text-[#1267E5] uppercase">{text('customization', 'label4')}</span>
                <h3 {...visualField('customization', 'subheading3')} className="text-lg font-bold text-[#10233F]">{text('customization', 'subheading3')}</h3>
                <p {...visualField('customization', 'body4')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  {text('customization', 'body4')}
                </p>
              </div>

              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="200" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs space-y-2">
                <span {...visualField('customization', 'label5')} className="text-xs font-bold font-mono text-[#1267E5] uppercase">{text('customization', 'label5')}</span>
                <h3 {...visualField('customization', 'subheading4')} className="text-lg font-bold text-[#10233F]">{text('customization', 'subheading4')}</h3>
                <p {...visualField('customization', 'body5')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  {text('customization', 'body5')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),

/* SECTION 8: IMPLEMENTATION, MIGRATION, TRAINING, AND SUPPORT */
    'implementation': (
      <section id="implementation" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span {...visualField('implementation', 'label')} className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">{text('implementation', 'label')}</span>
            <h2 {...visualField('implementation', 'heading')} className="text-3xl sm:text-4xl font-bold text-[#10233F] tracking-tight mb-6">
              {text('implementation', 'heading')}
            </h2>
            <p {...visualField('implementation', 'body')} className="text-lg text-[#52667F] leading-relaxed">
              {text('implementation', 'body')}
            </p>
          </div>

          {/* 5-Step Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16 relative">
            {/* Step 1 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="40"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span {...visualField('implementation', 'label2')} className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">{text('implementation', 'label2')}</span>
                <h3 {...visualField('implementation', 'subheading')} className="font-bold text-[#10233F] text-sm mb-2">{text('implementation', 'subheading')}</h3>
                <p {...visualField('implementation', 'body2')} className="text-[#52667F] text-xs leading-relaxed">
                  {text('implementation', 'body2')}
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="80"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span {...visualField('implementation', 'label3')} className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">{text('implementation', 'label3')}</span>
                <h3 {...visualField('implementation', 'subheading2')} className="font-bold text-[#10233F] text-sm mb-2">{text('implementation', 'subheading2')}</h3>
                <p {...visualField('implementation', 'body3')} className="text-[#52667F] text-xs leading-relaxed">
                  {text('implementation', 'body3')}
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="120"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span {...visualField('implementation', 'label4')} className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">{text('implementation', 'label4')}</span>
                <h3 {...visualField('implementation', 'subheading3')} className="font-bold text-[#10233F] text-sm mb-2">{text('implementation', 'subheading3')}</h3>
                <p {...visualField('implementation', 'body4')} className="text-[#52667F] text-xs leading-relaxed">
                  {text('implementation', 'body4')}
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="160"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span {...visualField('implementation', 'label5')} className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">{text('implementation', 'label5')}</span>
                <h3 {...visualField('implementation', 'subheading4')} className="font-bold text-[#10233F] text-sm mb-2">{text('implementation', 'subheading4')}</h3>
                <p {...visualField('implementation', 'body5')} className="text-[#52667F] text-xs leading-relaxed">
                  {text('implementation', 'body5')}
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="200"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span {...visualField('implementation', 'label6')} className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">{text('implementation', 'label6')}</span>
                <h3 {...visualField('implementation', 'subheading5')} className="font-bold text-[#10233F] text-sm mb-2">{text('implementation', 'subheading5')}</h3>
                <p {...visualField('implementation', 'body6')} className="text-[#52667F] text-xs leading-relaxed">
                  {text('implementation', 'body6')}
                </p>
              </div>
            </div>
          </div>

          <div data-aos="zoom-in" data-aos-duration="400" className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link {...visualField('implementation', 'link')}
              to="/contact?intent=demo" 
              className="w-full sm:w-auto bg-[#EE1C25] text-white font-bold px-8 py-3.5 rounded-lg text-sm hover:bg-[#D4151D] text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE1C25] focus-visible:ring-offset-2 shadow-md shadow-[#EE1C25]/25"
            >
              {text('implementation', 'link')}
            </Link>
            <Link {...visualField('implementation', 'link2')}
              to="/contact?intent=trial" 
              className="w-full sm:w-auto bg-white/90 border border-[#1267E5] text-[#1267E5] font-semibold px-8 py-3.5 rounded-lg text-sm hover:bg-[#EEF7FF] text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 shadow-xs backdrop-blur-xs"
            >
              {text('implementation', 'link2')}
            </Link>
          </div>
        </div>
      </section>
    ),

/* SECTION 9: REGIONAL EXPERTISE */
    'regional-expertise': (
      <section id="regional-expertise" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span {...visualField('regional-expertise', 'label')} className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">{text('regional-expertise', 'label')}</span>
            <h2 {...visualField('regional-expertise', 'heading')} className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
              {text('regional-expertise', 'heading')}
            </h2>
            <p {...visualField('regional-expertise', 'body')} className="text-lg text-[#52667F] leading-relaxed">
              {text('regional-expertise', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="50"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs"
            >
              <h3 {...visualField('regional-expertise', 'subheading')} className="text-xl font-bold text-[#10233F] mb-3">{text('regional-expertise', 'subheading')}</h3>
              <p {...visualField('regional-expertise', 'body2')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('regional-expertise', 'body2')}
              </p>
            </div>

            {/* Card 2 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="100"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs"
            >
              <h3 {...visualField('regional-expertise', 'subheading2')} className="text-xl font-bold text-[#10233F] mb-3">{text('regional-expertise', 'subheading2')}</h3>
              <p {...visualField('regional-expertise', 'body3')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('regional-expertise', 'body3')}
              </p>
            </div>

            {/* Card 3 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="150"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 shadow-xs"
            >
              <h3 {...visualField('regional-expertise', 'subheading3')} className="text-xl font-bold text-[#10233F] mb-3">{text('regional-expertise', 'subheading3')}</h3>
              <p {...visualField('regional-expertise', 'body4')} className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                {text('regional-expertise', 'body4')}
              </p>
            </div>
          </div>
        </div>
      </section>
    ),

      integrations: <HomeIntegrationSelector section={sections.get('integrations')} />,

/* SECTION 12: FINAL CTA SECTION */
    'cta': (
      <section id="cta" className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto w-full relative isolate overflow-hidden">
        <div className="aviation-cta-bg rounded-3xl p-8 sm:p-16 text-white text-center relative overflow-hidden flex flex-col items-center shadow-2xl border border-[#1267E5]/30">
          <div className="relative z-10 max-w-3xl flex flex-col items-center">
            <span {...visualField('cta', 'eyebrow')} className="text-xs font-bold text-[#39BFF8] uppercase tracking-widest mb-4 font-mono">{cta('eyebrow')}</span>
            <h2 {...visualField('cta', 'heading')} className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight leading-tight text-white">{cta('heading')}</h2>
            <p {...visualField('cta', 'body')} className="text-[#D7E5F3] mb-10 leading-relaxed text-sm sm:text-lg max-w-2xl">
              {cta('body')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full mb-8">
              <Link {...visualField('cta', 'demo')}
                to="/contact?intent=demo" 
                className="w-full sm:w-auto bg-[#EE1C25] text-white font-bold px-8 py-3.5 rounded-lg text-base hover:bg-[#D4151D] shadow-lg shadow-[#EE1C25]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33]"
              >
                {cta('demo')}
              </Link>
            </div>
            <p {...visualField('cta', 'topics')} className="text-xs font-mono text-[#AFC0D2] uppercase tracking-widest">
              {cta('topics')}
            </p>
          </div>
        </div>
      </section>
    ),
  };

  const order = [...new Set([...document.sections.map(({ id }) => id), ...HOME_CONTENT.sections.map(({ id }) => id)])];
  return <div>{order.filter((id) => Object.hasOwn(blocks, id) && sections.get(id)?.visible !== false).map((id) => (
    <Fragment key={id}>{blocks[id]}</Fragment>
  ))}</div>;
}
