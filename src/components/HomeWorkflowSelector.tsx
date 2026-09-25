"use client";

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ArrowRight, BarChart3, Calendar, Check, FileText, Radio, Users } from 'lucide-react';
import Link from './RouterLink';

const productScreenshots = { workflowInterface: { title: "JOYAFLEET SCHEDULE & OPERATIONS INTERFACE", description: "Configurable schedule & operations interface showing active Gantt timelines and schedule planning." } };
const workflowStages = [
  { id: 'plan', label: 'Scheduling', desc: 'Flight Scheduling' },
  { id: 'coordinate', label: 'Operation', desc: 'Aircraft, Crew & FTL' },
  { id: 'dispatch', label: 'Crew Planning', desc: 'Dispatch Release & Operational Checks' },
  { id: 'execute', label: 'Flight Watch', desc: 'Flight Execution Records' },
  { id: 'report', label: 'Reports', desc: 'Operational Analytics' }
] as const;

export function HomeWorkflowSelector() {
  const [activeWorkflowStage, setActiveWorkflowStage] = useState<typeof workflowStages[number]['id']>('report');
  const PRODUCT_SCREENSHOTS = productScreenshots;
  return (
    <MotionConfig reducedMotion="user">
      {/* SECTION 3: CONNECTED OPERATIONAL WORKFLOW */}
      <section id="workflow" className="py-24 sm:py-32 relative isolate overflow-hidden w-full">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">FROM PLAN TO FLIGHT</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-6 tracking-tight">Manage the complete flight lifecycle.</h2>
            <p className="text-lg text-[#52667F] leading-relaxed mb-6">
              From schedule creation to operational execution and reporting, JoyaFleet keeps critical flight information connected throughout the lifecycle.
            </p>
          </div>

          {/* Interactive Steps Selection */}
          <div data-aos="fade-up" data-aos-duration="400" className="flex flex-wrap justify-center gap-2 mb-12">
            {workflowStages.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                aria-pressed={activeWorkflowStage === stage.id}
                aria-controls="workflow-stage-content"
                onClick={() => setActiveWorkflowStage(stage.id)}
                className={`px-6 py-3 rounded-lg border text-center transition-all flex items-center gap-2 font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 ${
                  activeWorkflowStage === stage.id
                    ? 'aviation-cta-bg text-white border-[#1267E5]/40 shadow-md'
                    : 'bg-white/80 backdrop-blur-md text-[#52667F] border-[#DCE8F5] hover:text-[#10233F] hover:bg-white'
                }`}
              >
                <span className="w-5 h-5 rounded-md flex items-center justify-center border text-[10px] font-bold border-current" aria-hidden="true">
                  {idx + 1}
                </span>
                {stage.label}
              </button>
            ))}
          </div>

          {/* Visual & Details Container */}
          <div id="workflow-stage-content" className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/20 overflow-hidden shadow-xl lg:grid lg:grid-cols-12 min-h-[560px]">
            {/* Visual Panel / Mock Interface */}
            <div className="lg:col-span-7 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[#002D70] bg-[#071B33]/90 text-gray-200 flex flex-col justify-between relative font-mono text-xs">
              
              <div className="absolute top-4 right-4 bg-[#002D70]/80 border border-[#1267E5]/30 text-[10px] px-3 py-1 rounded-full text-[#39BFF8] tracking-wider font-mono">
                JOYAFLEET PRODUCT WORKSPACE
              </div>

              <div>
                <div className="flex items-center justify-between border-b border-[#002D70] pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#39BFF8]" aria-hidden="true" />
                    <span className="font-bold tracking-wide text-white">JOYA CONSOLE • ACTIVE STATE: {activeWorkflowStage.toUpperCase()}</span>
                  </div>
                  <span className="text-[#AFC0D2] hidden sm:inline">TIME-ZONE-AWARE PLANNING</span>
                </div>

                <AnimatePresence mode="wait">
                  {activeWorkflowStage === 'plan' && (
                    <motion.div 
                      key="plan" 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Calendar size={14} className="text-[#39BFF8]" aria-hidden="true" /> Flight Scheduling
                      </h4>
                      <p className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                        Schedule planner interface displaying aircraft schedules, turnaround windows and ground stops.
                      </p>
                      <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                        <Image
                          src="/images/flight-scheduling-interface.png"
                          alt="Joya flight scheduling interface"
                          width={1920}
                          height={909}
                          sizes="(max-width: 1024px) calc(100vw - 4rem), 56vw"
                          className="w-full h-auto object-cover max-h-[400px]"
                        />
                      </div>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'coordinate' && (
                    <motion.div 
                      key="coordinate" 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Users size={14} className="text-[#39BFF8]" aria-hidden="true" /> Aircraft, Crew & FTL
                      </h4>
                      <p className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                        Allocate crew to operational trips and review FTL duty limit guidelines and rest requirements.
                      </p>
                      <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                        <Image
                          src="/images/operations-interface.png"
                          alt="Joya operations interface"
                          width={1920}
                          height={908}
                          sizes="(max-width: 1024px) calc(100vw - 4rem), 56vw"
                          className="w-full h-auto object-cover max-h-[400px]"
                        />
                      </div>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'dispatch' && (
                    <motion.div 
                      key="dispatch" 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                        <FileText size={14} className="text-[#39BFF8]" aria-hidden="true" /> Dispatch Release & Operational Checks
                      </h4>
                      <p className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                        Review flight dispatcher checklists and record dispatch release details.
                      </p>
                      <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                        <Image
                          src="/images/crew-planning-interface.png"
                          alt="Joya crew planning interface"
                          width={1920}
                          height={900}
                          sizes="(max-width: 1024px) calc(100vw - 4rem), 56vw"
                          className="w-full h-auto object-cover max-h-[400px]"
                        />
                      </div>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'execute' && (
                    <motion.div 
                      key="execute" 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Radio size={14} className="text-[#EE1C25]" aria-hidden="true" /> Flight Execution Records
                      </h4>
                      <p className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                        Record actual out-off-on-in (OOOI) times, actual departure/arrival records and delays.
                      </p>
                      <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                        <Image
                          src="/images/flight-watch-interface.png"
                          alt="Joya Flight Watch interface"
                          width={1920}
                          height={908}
                          sizes="(max-width: 1024px) calc(100vw - 4rem), 56vw"
                          className="w-full h-auto object-cover max-h-[400px]"
                        />
                      </div>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'report' && (
                    <motion.div 
                      key="report" 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                        <BarChart3 size={14} className="text-[#39BFF8]" aria-hidden="true" /> Operational Analytics
                      </h4>
                      <p className="text-[#AFC0D2] text-[11px] leading-relaxed mb-3">
                        Generate comprehensive operational flight reports, journey logs, fuel audit logs, delay analytics, and performance reports.
                      </p>
                      <div className="relative rounded-2xl overflow-hidden border border-[#002D70] bg-[#002D70]/40 shadow-sm">
                        <Image
                          src="/images/reports-interface.png"
                          alt="Joya reports interface"
                          width={1920}
                          height={910}
                          sizes="(max-width: 1024px) calc(100vw - 4rem), 56vw"
                          className="w-full h-auto object-cover max-h-[400px]"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 pt-4 border-t border-[#002D70] text-[#AFC0D2] flex justify-between items-center text-[10px]">
                <span>{PRODUCT_SCREENSHOTS.workflowInterface.title}</span>
                <span>{PRODUCT_SCREENSHOTS.workflowInterface.description}</span>
              </div>
            </div>

            {/* Content Details Panel */}
            <div className="lg:col-span-5 p-10 sm:p-14 flex flex-col justify-between bg-white/90 backdrop-blur-md">
              <div>
                <span className="text-sm font-bold text-[#1267E5] uppercase tracking-widest block mb-3 font-mono">Stage Details</span>
                <AnimatePresence mode="wait">
                  {activeWorkflowStage === 'plan' && (
                    <motion.div
                      key="plan-details"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">1. Flight Scheduling</h3>
                      <p className="text-[#52667F] text-base sm:text-lg leading-relaxed mb-8">
                        Plan recurring and ad-hoc flight schedules. JoyaFleet supports draft and published schedules and bulk changes, reviewing basic turnaround buffers.
                      </p>
                      <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Multi-Leg Flight Scheduling</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Draft & Published Status</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Bulk Flight Changes</li>
                      </ul>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'coordinate' && (
                    <motion.div
                      key="coordinate-details"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">2. Aircraft, Crew & FTL</h3>
                      <p className="text-[#52667F] text-base sm:text-lg leading-relaxed mb-8">
                        Assign aircraft and crew to operational trips. Check crew qualifications, duty schedules, and potential FTL conflicts.
                      </p>
                      <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Crew Assignment & Duty Schedules</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> FTL Conflict Identification</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Qualifications & Endorsements</li>
                      </ul>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'dispatch' && (
                    <motion.div
                      key="dispatch-details"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">3. Dispatch Release & Operational Checks</h3>
                      <p className="text-[#52667F] text-base sm:text-lg leading-relaxed mb-8">
                        Generate dispatch release briefs using standardized flight checklists. Record dispatcher authorizations and flight requirements.
                      </p>
                      <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Dispatch Release Workflows</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Standardized Checklists</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Dispatcher Sign-off</li>
                      </ul>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'execute' && (
                    <motion.div
                      key="execute-details"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">4. Flight Execution Records</h3>
                      <p className="text-[#52667F] text-base sm:text-lg leading-relaxed mb-8">
                        Capture flight execution data including actual block times, delay records and recorded flight-status information.
                      </p>
                      <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Actual Flight Times (OOOI)</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Delay Code Records</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Flight and Trip History</li>
                      </ul>
                    </motion.div>
                  )}

                  {activeWorkflowStage === 'report' && (
                    <motion.div
                      key="report-details"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="text-3xl sm:text-4xl font-bold text-[#10233F] mb-5">5. Operational Analytics</h3>
                      <p className="text-[#52667F] text-base sm:text-lg leading-relaxed mb-8">
                        Generate, filter, and export comprehensive operational flight reports, journey logs, fuel audit logs, and delay analytics.
                      </p>
                      <ul className="space-y-4 text-sm sm:text-base text-[#10233F]">
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Operational & Fleet Reports</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> Configurable Reporting Templates</li>
                        <li className="flex items-center gap-2.5"><Check size={16} className="text-[#1267E5] shrink-0" aria-hidden="true" /> PDF, Excel & CSV Exports</li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-t border-[#DCE8F5] pt-8 mt-8">
                <Link to="/products" className="text-base font-bold text-[#1267E5] hover:text-[#1F8BFF] inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5]">
                  Explore full platform features <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


    </MotionConfig>
  );
}
