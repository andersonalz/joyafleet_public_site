"use client";

import { visualField } from '../content/visual-binding';
import { homeText } from '../content/home';
import type { ContentSection } from '../content/site-contract';

import { useContext, useRef, useState, type KeyboardEvent } from 'react';
import { LinkLocale } from './LinkLocale';

type ExperienceTab = 'management' | 'dispatch' | 'crew';

export function HomeProductExperienceTabs({ section }: { section?: ContentSection }) {
  const text = (key: string) => homeText(section, 'product-experience', key);
  const rtl = useContext(LinkLocale) === 'fa';
  const [activeExperienceTab, setActiveExperienceTab] = useState<ExperienceTab>('management');
  const tabsRef = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const handleTabKeyDown = (e: KeyboardEvent, currentTab: ExperienceTab) => {
    const tabs: ExperienceTab[] = ['management', 'dispatch', 'crew'];
    const currentIndex = tabs.indexOf(currentTab);
    let nextIndex: number;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const step = (e.key === 'ArrowRight') === rtl ? -1 : 1;
      nextIndex = (currentIndex + step + tabs.length) % tabs.length;
    }
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = tabs.length - 1;
    else return;
    e.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveExperienceTab(nextTab);
    tabsRef.current[nextTab]?.focus();
  };
  return (
    <>
      {/* SECTION 5: PRODUCT EXPERIENCE */}
      <section id="product-experience" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span {...visualField("product-experience", 'label')} className="text-xs font-bold tracking-widest text-[#0B549F] uppercase mb-4 block font-mono">{text('label')}</span>
            <h2 {...visualField("product-experience", 'heading')} className="text-3xl sm:text-4xl font-bold text-[#10233F] tracking-tight">{text('heading')}</h2>
          </div>

          {/* Experience Tabs */}
          <div data-aos="fade-up" data-aos-duration="400" className="flex justify-center border-b border-[#DCE8F5] mb-12 max-w-md mx-auto" role="tablist" aria-label={rtl ? 'محیط‌های کاری محصول' : 'Product experiences'}>
            <button {...visualField("product-experience", 'button')}
              type="button"
              role="tab"
              id="tab-management"
              aria-selected={activeExperienceTab === 'management'}
              aria-controls="panel-management"
              tabIndex={activeExperienceTab === 'management' ? 0 : -1}
              ref={(el) => { tabsRef.current['management'] = el; }}
              onClick={() => setActiveExperienceTab('management')}
              onKeyDown={(e) => handleTabKeyDown(e, 'management')}
              className={`flex-1 pb-4 text-center font-semibold text-sm border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] rounded-t ${
                activeExperienceTab === 'management'
                  ? 'border-[#1267E5] text-[#0B549F] font-bold'
                  : 'border-transparent text-[#425873] hover:text-[#10233F]'
              }`}
            >
              {text('button')}
            </button>
            <button {...visualField("product-experience", 'button2')}
              type="button"
              role="tab"
              id="tab-dispatch"
              aria-selected={activeExperienceTab === 'dispatch'}
              aria-controls="panel-dispatch"
              tabIndex={activeExperienceTab === 'dispatch' ? 0 : -1}
              ref={(el) => { tabsRef.current['dispatch'] = el; }}
              onClick={() => setActiveExperienceTab('dispatch')}
              onKeyDown={(e) => handleTabKeyDown(e, 'dispatch')}
              className={`flex-1 pb-4 text-center font-semibold text-sm border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] rounded-t ${
                activeExperienceTab === 'dispatch'
                  ? 'border-[#1267E5] text-[#0B549F] font-bold'
                  : 'border-transparent text-[#425873] hover:text-[#10233F]'
              }`}
            >
              {text('button2')}
            </button>
            <button {...visualField("product-experience", 'button3')}
              type="button"
              role="tab"
              id="tab-crew"
              aria-selected={activeExperienceTab === 'crew'}
              aria-controls="panel-crew"
              tabIndex={activeExperienceTab === 'crew' ? 0 : -1}
              ref={(el) => { tabsRef.current['crew'] = el; }}
              onClick={() => setActiveExperienceTab('crew')}
              onKeyDown={(e) => handleTabKeyDown(e, 'crew')}
              className={`flex-1 pb-4 text-center font-semibold text-sm border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] rounded-t ${
                activeExperienceTab === 'crew'
                  ? 'border-[#1267E5] text-[#0B549F] font-bold'
                  : 'border-transparent text-[#425873] hover:text-[#10233F]'
              }`}
            >
              {text('button3')}
            </button>
          </div>

          {/* Visual Showcase Panel */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden aspect-[16/10] max-w-5xl mx-auto flex flex-col justify-between p-8 sm:p-12 relative">
            <div {...visualField("product-experience", 'text')} className="absolute top-4 right-4 bg-[#EEF7FF] border border-[#DCE8F5] text-[10px] px-3 py-1 rounded-md text-[#0B549F] tracking-wider font-mono">
              {text('text')}
            </div>

            <div 
              id="panel-management"
              role="tabpanel"
              aria-labelledby="tab-management"
              hidden={activeExperienceTab !== 'management'}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <span {...visualField("product-experience", 'label2')} className="text-[10px] font-mono font-bold tracking-widest text-[#0B549F] block mb-2 uppercase">{text('label2')}</span>
                <h3 {...visualField("product-experience", 'subheading')} className="text-3xl font-bold text-[#10233F] mb-4 tracking-tight">{text('subheading')}</h3>
                <p {...visualField("product-experience", 'body')} className="text-[#425873] text-sm max-w-xl leading-relaxed">
                  {text('body')}
                </p>
              </div>

              <div className="bg-[#F5F9FE]/80 backdrop-blur-xs rounded-2xl border border-[#DCE8F5] p-6 grid grid-cols-1 sm:grid-cols-4 gap-4 text-center mt-8">
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label3')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label3')}</span>
                  <span {...visualField("product-experience", 'label4')} className="text-[10px] text-[#425873] block">{text('label4')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label5')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label5')}</span>
                  <span {...visualField("product-experience", 'label6')} className="text-[10px] text-[#425873] block">{text('label6')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label7')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label7')}</span>
                  <span {...visualField("product-experience", 'label8')} className="text-[10px] text-[#425873] block">{text('label8')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label9')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label9')}</span>
                  <span {...visualField("product-experience", 'label10')} className="text-[10px] text-[#425873] block">{text('label10')}</span>
                </div>
              </div>
            </div>

            <div 
              id="panel-dispatch"
              role="tabpanel"
              aria-labelledby="tab-dispatch"
              hidden={activeExperienceTab !== 'dispatch'}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <span {...visualField("product-experience", 'label11')} className="text-[10px] font-mono font-bold tracking-widest text-[#0B549F] block mb-2 uppercase">{text('label11')}</span>
                <h3 {...visualField("product-experience", 'subheading2')} className="text-3xl font-bold text-[#10233F] mb-4 tracking-tight">{text('subheading2')}</h3>
                <p {...visualField("product-experience", 'body2')} className="text-[#425873] text-sm max-w-xl leading-relaxed">
                  {text('body2')}
                </p>
              </div>

              <div className="bg-[#F5F9FE]/80 backdrop-blur-xs rounded-2xl border border-[#DCE8F5] p-6 grid grid-cols-1 sm:grid-cols-5 gap-4 text-center mt-8">
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label12')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label12')}</span>
                  <span {...visualField("product-experience", 'label13')} className="text-[10px] text-[#425873] block">{text('label13')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label14')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label14')}</span>
                  <span {...visualField("product-experience", 'label15')} className="text-[10px] text-[#425873] block">{text('label15')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label16')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label16')}</span>
                  <span {...visualField("product-experience", 'label17')} className="text-[10px] text-[#425873] block">{text('label17')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label18')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label18')}</span>
                  <span {...visualField("product-experience", 'label19')} className="text-[10px] text-[#425873] block">{text('label19')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label20')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label20')}</span>
                  <span {...visualField("product-experience", 'label21')} className="text-[10px] text-[#425873] block">{text('label21')}</span>
                </div>
              </div>
            </div>

            <div 
              id="panel-crew"
              role="tabpanel"
              aria-labelledby="tab-crew"
              hidden={activeExperienceTab !== 'crew'}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <span {...visualField("product-experience", 'label22')} className="text-[10px] font-mono font-bold tracking-widest text-[#0B549F] block mb-2 uppercase">{text('label22')}</span>
                <h3 {...visualField("product-experience", 'subheading3')} className="text-3xl font-bold text-[#10233F] mb-4 tracking-tight">{text('subheading3')}</h3>
                <p {...visualField("product-experience", 'body3')} className="text-[#425873] text-sm max-w-xl leading-relaxed">
                  {text('body3')}
                </p>
              </div>

              <div className="bg-[#F5F9FE]/80 backdrop-blur-xs rounded-2xl border border-[#DCE8F5] p-6 grid grid-cols-1 sm:grid-cols-5 gap-4 text-center mt-8">
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label23')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label23')}</span>
                  <span {...visualField("product-experience", 'label24')} className="text-[10px] text-[#425873] block">{text('label24')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label25')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label25')}</span>
                  <span {...visualField("product-experience", 'label26')} className="text-[10px] text-[#425873] block">{text('label26')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label27')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label27')}</span>
                  <span {...visualField("product-experience", 'label28')} className="text-[10px] text-[#425873] block">{text('label28')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label29')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label29')}</span>
                  <span {...visualField("product-experience", 'label30')} className="text-[10px] text-[#425873] block">{text('label30')}</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span {...visualField("product-experience", 'label31')} className="text-xs font-bold text-[#10233F] block mb-1">{text('label31')}</span>
                  <span {...visualField("product-experience", 'label32')} className="text-[10px] text-[#425873] block">{text('label32')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>

  );
}
