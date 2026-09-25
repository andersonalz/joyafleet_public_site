"use client";

import { useRef, useState, type KeyboardEvent } from 'react';

type ExperienceTab = 'management' | 'dispatch' | 'crew';

export function HomeProductExperienceTabs() {
  const [activeExperienceTab, setActiveExperienceTab] = useState<ExperienceTab>('management');
  const tabsRef = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const handleTabKeyDown = (e: KeyboardEvent, currentTab: ExperienceTab) => {
    const tabs: ExperienceTab[] = ['management', 'dispatch', 'crew'];
    const currentIndex = tabs.indexOf(currentTab);
    let nextIndex: number;
    if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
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
            <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">DESIGNED FOR DAILY OPERATIONS</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233F] tracking-tight">Designed for aviation teams across daily operations.</h2>
          </div>

          {/* Experience Tabs */}
          <div data-aos="fade-up" data-aos-duration="400" className="flex justify-center border-b border-[#DCE8F5] mb-12 max-w-md mx-auto" role="tablist" aria-label="Product experiences">
            <button
              type="button"
              role="tab"
              id="tab-management"
              aria-selected={activeExperienceTab === 'management'}
              aria-controls="panel-management"
              tabIndex={activeExperienceTab === 'management' ? 0 : -1}
              ref={(el) => { tabsRef.current['management'] = el; }}
              onClick={() => setActiveExperienceTab('management')}
              onKeyDown={(e) => handleTabKeyDown(e, 'management')}
              className={`flex-1 pb-4 text-center font-semibold text-sm transition-all border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] rounded-t ${
                activeExperienceTab === 'management'
                  ? 'border-[#1267E5] text-[#1267E5] font-bold'
                  : 'border-transparent text-[#52667F] hover:text-[#10233F]'
              }`}
            >
              Management
            </button>
            <button
              type="button"
              role="tab"
              id="tab-dispatch"
              aria-selected={activeExperienceTab === 'dispatch'}
              aria-controls="panel-dispatch"
              tabIndex={activeExperienceTab === 'dispatch' ? 0 : -1}
              ref={(el) => { tabsRef.current['dispatch'] = el; }}
              onClick={() => setActiveExperienceTab('dispatch')}
              onKeyDown={(e) => handleTabKeyDown(e, 'dispatch')}
              className={`flex-1 pb-4 text-center font-semibold text-sm transition-all border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] rounded-t ${
                activeExperienceTab === 'dispatch'
                  ? 'border-[#1267E5] text-[#1267E5] font-bold'
                  : 'border-transparent text-[#52667F] hover:text-[#10233F]'
              }`}
            >
              Operations & Dispatch
            </button>
            <button
              type="button"
              role="tab"
              id="tab-crew"
              aria-selected={activeExperienceTab === 'crew'}
              aria-controls="panel-crew"
              tabIndex={activeExperienceTab === 'crew' ? 0 : -1}
              ref={(el) => { tabsRef.current['crew'] = el; }}
              onClick={() => setActiveExperienceTab('crew')}
              onKeyDown={(e) => handleTabKeyDown(e, 'crew')}
              className={`flex-1 pb-4 text-center font-semibold text-sm transition-all border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] rounded-t ${
                activeExperienceTab === 'crew'
                  ? 'border-[#1267E5] text-[#1267E5] font-bold'
                  : 'border-transparent text-[#52667F] hover:text-[#10233F]'
              }`}
            >
              Crew
            </button>
          </div>

          {/* Visual Showcase Panel */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden aspect-[16/10] max-w-5xl mx-auto flex flex-col justify-between p-8 sm:p-12 relative">
            <div className="absolute top-4 right-4 bg-[#EEF7FF] border border-[#DCE8F5] text-[10px] px-3 py-1 rounded-md text-[#1267E5] tracking-wider font-mono">
              JOYAFLEET PRODUCT WORKSPACE
            </div>

            <div 
              id="panel-management"
              role="tabpanel"
              aria-labelledby="tab-management"
              hidden={activeExperienceTab !== 'management'}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#1267E5] block mb-2 uppercase">MANAGEMENT & REPORTING VIEW</span>
                <h3 className="text-3xl font-bold text-[#10233F] mb-4 tracking-tight">Operations Management Workspace</h3>
                <p className="text-[#52667F] text-sm max-w-xl leading-relaxed">
                  Monitor operational activity, completed flights, actual times, delays, fuel records, journey logs and reports through role-based access.
                </p>
              </div>

              <div className="bg-[#F5F9FE]/80 backdrop-blur-xs rounded-2xl border border-[#DCE8F5] p-6 grid grid-cols-1 sm:grid-cols-4 gap-4 text-center mt-8">
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Operational Records</span>
                  <span className="text-[10px] text-[#52667F] block">Flight and trip history</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Actual Flight Data</span>
                  <span className="text-[10px] text-[#52667F] block">Captured block times & delays</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Configurable Reports</span>
                  <span className="text-[10px] text-[#52667F] block">Customizable template queries</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Export-Ready Outputs</span>
                  <span className="text-[10px] text-[#52667F] block">PDF, Excel & CSV formats</span>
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
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#1267E5] block mb-2 uppercase">OPERATIONS & DISPATCH VIEW</span>
                <h3 className="text-3xl font-bold text-[#10233F] mb-4 tracking-tight">Flight Operations & Dispatch Workspace</h3>
                <p className="text-[#52667F] text-sm max-w-xl leading-relaxed">
                  Coordinate trips, aircraft assignments, crew allocation, dispatch checks, operational records and flight execution information.
                </p>
              </div>

              <div className="bg-[#F5F9FE]/80 backdrop-blur-xs rounded-2xl border border-[#DCE8F5] p-6 grid grid-cols-1 sm:grid-cols-5 gap-4 text-center mt-8">
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Trip Status</span>
                  <span className="text-[10px] text-[#52667F] block">Recorded schedule state</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Aircraft Assignment</span>
                  <span className="text-[10px] text-[#52667F] block">Fleet allocation context</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Crew Assignment</span>
                  <span className="text-[10px] text-[#52667F] block">Roster coordination limits</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Dispatch Release</span>
                  <span className="text-[10px] text-[#52667F] block">Release checklist checks</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Operational Records</span>
                  <span className="text-[10px] text-[#52667F] block">Completed post-flight data</span>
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
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#1267E5] block mb-2 uppercase">CREW SCHEDULE & FLIGHT VIEW</span>
                <h3 className="text-3xl font-bold text-[#10233F] mb-4 tracking-tight">Crew Management & Flight Operations View</h3>
                <p className="text-[#52667F] text-sm max-w-xl leading-relaxed">
                  Support crew planning, duty visibility, qualifications, FTL awareness and access to operational flight information.
                </p>
              </div>

              <div className="bg-[#F5F9FE]/80 backdrop-blur-xs rounded-2xl border border-[#DCE8F5] p-6 grid grid-cols-1 sm:grid-cols-5 gap-4 text-center mt-8">
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Crew Schedule</span>
                  <span className="text-[10px] text-[#52667F] block">Roster distribution</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Duty & Standby</span>
                  <span className="text-[10px] text-[#52667F] block">Duty times & standby rosters</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">FTL Visibility</span>
                  <span className="text-[10px] text-[#52667F] block">Duty and rest visibility</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Qualifications</span>
                  <span className="text-[10px] text-[#52667F] block">Licenses & endorsements</span>
                </div>
                <div className="p-4 bg-white/90 rounded-xl border border-[#DCE8F5]">
                  <span className="text-xs font-bold text-[#10233F] block mb-1">Flight Information</span>
                  <span className="text-[10px] text-[#52667F] block">Operational trip details</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>

  );
}
