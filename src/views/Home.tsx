import Link from '../components/RouterLink';
import { ArrowRight, BarChart3, Calendar, FileText, Layers, Settings, Users } from 'lucide-react';
import { AviationHero } from '../components/AviationHero';
import { HomeIntegrationSelector } from '../components/HomeIntegrationSelector';
import { HomeProductExperienceTabs } from '../components/HomeProductExperienceTabs';
import { HomeWorkflowSelector } from '../components/HomeWorkflowSelector';

export default function Home() {
  return (
    <div>
      {/* SECTION 1: HERO SECTION */}
      <AviationHero />

      {/* SECTION 2: EXECUTIVE VALUE PROPOSITION */}
      <section id="executive-value" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">CONNECTED FLIGHT OPERATIONS</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
              Connect every part of your flight operation in one platform.
            </h2>
            <p className="text-lg text-[#52667F] leading-relaxed">
              JoyaFleet connects planning, operations, dispatch, crew coordination and reporting workflows to help aviation teams manage each flight from preparation to completion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="50"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-[#EEF7FF] rounded-xl flex items-center justify-center text-[#1267E5] mb-6 border border-[#DCE8F5]">
                  <Layers size={22} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#10233F] mb-3">Connected Flight Operations</h3>
                <p className="text-[#52667F] text-sm sm:text-base leading-relaxed">
                  Connect schedules, aircraft information, crew assignments, dispatch activities and operational records through a shared operational workflow.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="100"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-[#EEF7FF] rounded-xl flex items-center justify-center text-[#1267E5] mb-6 border border-[#DCE8F5]">
                  <Settings size={22} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#10233F] mb-3">Configured For Your Operation</h3>
                <p className="text-[#52667F] text-sm sm:text-base leading-relaxed">
                  Adapt workflows, roles, checklists and reporting structures around your operational requirements.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="150"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-[#EEF7FF] rounded-xl flex items-center justify-center text-[#1267E5] mb-6 border border-[#DCE8F5]">
                  <BarChart3 size={22} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#10233F] mb-3">Operational Visibility</h3>
                <p className="text-[#52667F] text-sm sm:text-base leading-relaxed">
                  Give management teams clearer access to flight activity, operational records, performance information and configurable reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeWorkflowSelector />

      {/* SECTION 4: PLATFORM OVERVIEW */}
      <section id="platform-overview" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">THE JOYAFLEET PLATFORM</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
              One platform connecting essential flight operations workflows.
            </h2>
            <p className="text-lg text-[#52667F] leading-relaxed">
              A modular platform for planning flights, coordinating crews, managing dispatch activities, maintaining fleet-planning visibility and turning daily operations into usable information.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Module 1 */}
            <Link 
              to="/platform/flight-scheduling"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="40"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-left block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] transition-all"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white transition-colors">
                <Calendar size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5] transition-colors">Flight Scheduling</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Plan recurring and ad-hoc flights with aircraft context, multi-leg scheduling, draft and published schedules and operational planning visibility.
              </p>
            </Link>

            {/* Module 2 */}
            <Link 
              to="/platform/operations-dispatch"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="80"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-left block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] transition-all"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white transition-colors">
                <FileText size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5] transition-colors">Operations & Dispatch</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Coordinate operational trips, dispatch workflows, checklists, release activities and connected flight records.
              </p>
            </Link>

            {/* Module 3 */}
            <Link 
              to="/platform/crew-management-ftl"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="120"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-left block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] transition-all"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white transition-colors">
                <Users size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5] transition-colors">Crew Management & FTL</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Manage crew assignments, qualifications, endorsements, duty visibility and FTL-related operational awareness.
              </p>
            </Link>

            {/* Module 4 */}
            <Link 
              to="/platform/fleet-maintenance"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="160"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-left block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] transition-all"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white transition-colors">
                <Settings size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5] transition-colors">Fleet & Maintenance Planning</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Maintain aircraft operational visibility through fleet information, maintenance planning visibility and availability context.
              </p>
            </Link>

            {/* Module 5 */}
            <Link 
              to="/platform/reporting-analytics"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="200"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-left block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] transition-all"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white transition-colors">
                <BarChart3 size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5] transition-colors">Reporting & Analytics</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Create configurable operational reports using flight records, journey logs, delays, fuel information and exportable outputs.
              </p>
            </Link>

            {/* Module 6 */}
            <Link 
              to="/platform/integrations"
              data-aos="fade-up"
              data-aos-duration="400"
              data-aos-delay="240"
              className="group bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-left block outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] transition-all"
            >
              <div className="w-10 h-10 bg-[#EEF7FF] text-[#1267E5] rounded-xl flex items-center justify-center mb-6 border border-[#DCE8F5] group-hover:bg-[#1267E5] group-hover:text-white transition-colors">
                <Layers size={18} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#10233F] mb-3 group-hover:text-[#1267E5] transition-colors">Integrations</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Configurable add-ons for Skyputer and CAO IRI, configurable SMS and email channels, and separately assessed custom connections.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <HomeProductExperienceTabs />

      {/* SECTION 6: PAPERLESS OPERATIONAL TRANSFORMATION */}
      <section id="paperless" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-gradient-to-b from-[#071B33]/90 to-[#0D2E55]/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-[#1267E5]/30 shadow-2xl text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div data-aos="fade-right" data-aos-duration="450" className="lg:col-span-5">
                <span className="text-xs font-bold tracking-widest text-[#39BFF8] uppercase mb-4 block font-mono">CONNECTED DIGITAL WORKFLOWS</span>
                <h2 className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight leading-[1.1] text-white">
                  Move operational work into connected digital workflows.
                </h2>
                <p className="text-[#D7E5F3] text-base sm:text-lg leading-relaxed mb-8">
                  Reduce reliance on fragmented spreadsheets, repeated manual entry and disconnected paper records by bringing operational information, approvals and reports into one shared platform.
                </p>
                <div className="bg-[#002D70]/60 border border-[#1267E5]/40 p-6 rounded-xl mb-4 backdrop-blur-md">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-[#39BFF8] block mb-2 uppercase">DIGITAL TRANSFORMATION PATH</span>
                  <span className="text-sm font-semibold text-white">"Move toward paperless operations"</span>
                  <p className="text-xs text-[#AFC0D2] mt-2 leading-relaxed">
                    Transition physical flight logs, manual dispatch briefs, and paper checklists into unified digital records stored in the cloud.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Benefit 1 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="50" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">01</span>
                  <h3 className="text-lg font-bold text-white mb-2">Connected Operational Records</h3>
                  <p className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    Keep relevant flight information and operational activity available in one shared environment.
                  </p>
                </div>

                {/* Benefit 2 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="100" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">02</span>
                  <h3 className="text-lg font-bold text-white mb-2">Structured Dispatch Workflows</h3>
                  <p className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    Support accountable dispatch and release activities through configurable checks, approvals and operational records.
                  </p>
                </div>

                {/* Benefit 3 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="150" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">03</span>
                  <h3 className="text-lg font-bold text-white mb-2">Digital Flight Records</h3>
                  <p className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    Capture actual times, delays, fuel information, journey logs and supporting documentation in connected workflows.
                  </p>
                </div>

                {/* Benefit 4 */}
                <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="200" className="bg-[#002D70]/40 border border-[#1267E5]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md">
                  <span className="text-[#39BFF8] font-bold font-mono text-sm block mb-2">04</span>
                  <h3 className="text-lg font-bold text-white mb-2">Accessible Reports</h3>
                  <p className="text-[#AFC0D2] text-xs sm:text-sm leading-relaxed">
                    Generate and distribute operational outputs without rebuilding information across disconnected spreadsheets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CUSTOMIZATION */}
      <section id="customization" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-aos="fade-right" data-aos-duration="450" className="lg:col-span-5">
              <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">CONFIGURED AROUND YOUR AIRLINE</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
                Adapt the platform to your operation—not your operation to the software.
              </h2>
              <p className="text-[#52667F] text-sm sm:text-base leading-relaxed mb-8">
                JoyaFleet can be configured and extended around approved operational, reporting and integration requirements.
              </p>
              <Link
                to="/contact?intent=customization" 
                className="inline-flex items-center gap-2 bg-[#1267E5] text-white font-bold px-6 py-3.5 rounded-lg text-sm hover:bg-[#1F8BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 shadow-xs"
              >
                Discuss Your Requirements <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="50" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs space-y-2">
                <span className="text-xs font-bold font-mono text-[#1267E5] uppercase">01</span>
                <h3 className="text-lg font-bold text-[#10233F]">Configurable Workflows</h3>
                <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  Configure roles, validations, operational checklists and workflow settings around approved airline procedures.
                </p>
              </div>

              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="100" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs space-y-2">
                <span className="text-xs font-bold font-mono text-[#1267E5] uppercase">02</span>
                <h3 className="text-lg font-bold text-[#10233F]">Role-Based Experiences</h3>
                <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  Give management, operations, planning, dispatch, crew and administrators access appropriate to their responsibilities.
                </p>
              </div>

              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="150" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs space-y-2">
                <span className="text-xs font-bold font-mono text-[#1267E5] uppercase">03</span>
                <h3 className="text-lg font-bold text-[#10233F]">Configurable Reporting</h3>
                <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  Build reports with flexible columns, filters, reusable templates and PDF, Excel or CSV outputs.
                </p>
              </div>

              <div data-aos="fade-left" data-aos-duration="400" data-aos-delay="200" className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs space-y-2">
                <span className="text-xs font-bold font-mono text-[#1267E5] uppercase">04</span>
                <h3 className="text-lg font-bold text-[#10233F]">Scoped Custom Integrations</h3>
                <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                  Plan additional connections around documented systems, available APIs and an agreed implementation scope.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: IMPLEMENTATION, MIGRATION, TRAINING, AND SUPPORT */}
      <section id="implementation" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">A DIRECT IMPLEMENTATION PARTNER</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233F] tracking-tight mb-6">
              From evaluation to daily operation, implementation is planned around your airline.
            </h2>
            <p className="text-lg text-[#52667F] leading-relaxed">
              Implementation scope and timing are defined around fleet size, operational workflows, data readiness, integrations and approved customization requirements.
            </p>
          </div>

          {/* 5-Step Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16 relative">
            {/* Step 1 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="40"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">1</span>
                <h3 className="font-bold text-[#10233F] text-sm mb-2">Discover</h3>
                <p className="text-[#52667F] text-xs leading-relaxed">
                  review workflows, priorities, data and integrations.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="80"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">2</span>
                <h3 className="font-bold text-[#10233F] text-sm mb-2">Configure</h3>
                <p className="text-[#52667F] text-xs leading-relaxed">
                  set up roles, permissions, workflows, checklists and reports.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="120"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">3</span>
                <h3 className="font-bold text-[#10233F] text-sm mb-2">Migrate</h3>
                <p className="text-[#52667F] text-xs leading-relaxed">
                  Assess and validate compatible fleet, crew and operational data before any agreed migration.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="160"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">4</span>
                <h3 className="font-bold text-[#10233F] text-sm mb-2">Train</h3>
                <p className="text-[#52667F] text-xs leading-relaxed">
                  Define and provide role-based training within the agreed implementation scope.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="200"
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between relative z-10"
            >
              <div>
                <span className="w-8 h-8 rounded-lg bg-[#002D70] text-[#39BFF8] flex items-center justify-center font-bold text-sm mb-4" aria-hidden="true">5</span>
                <h3 className="font-bold text-[#10233F] text-sm mb-2">Go Live</h3>
                <p className="text-[#52667F] text-xs leading-relaxed">
                  Coordinate cutover and support responsibilities under the agreed plan.
                </p>
              </div>
            </div>
          </div>

          <div data-aos="zoom-in" data-aos-duration="400" className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/contact?intent=demo" 
              className="w-full sm:w-auto bg-[#EE1C25] text-white font-bold px-8 py-3.5 rounded-lg text-sm hover:bg-[#D4151D] transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE1C25] focus-visible:ring-offset-2 shadow-md shadow-[#EE1C25]/25"
            >
              Request a Demo
            </Link>
            <Link 
              to="/contact?intent=trial" 
              className="w-full sm:w-auto bg-white/90 border border-[#1267E5] text-[#1267E5] font-semibold px-8 py-3.5 rounded-lg text-sm hover:bg-[#EEF7FF] transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 shadow-xs backdrop-blur-xs"
            >
              Request Trial Consideration
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9: REGIONAL EXPERTISE */}
      <section id="regional-expertise" className="py-20 sm:py-28 relative isolate overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div data-aos="fade-up" data-aos-duration="450" className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#1267E5] uppercase mb-4 block font-mono">OPERATIONAL FOCUS</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#10233F] mb-6 tracking-tight">
              Designed around practical airline operations.
            </h2>
            <p className="text-lg text-[#52667F] leading-relaxed">
              JoyaFleet brings scheduling, operations, crew planning, flight watch and reporting into one connected workflow for airline teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="50"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs"
            >
              <h3 className="text-xl font-bold text-[#10233F] mb-3">Operational design</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Built around practical airline workflows and the needs of day-to-day operations.
              </p>
            </div>

            {/* Card 2 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="100"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs"
            >
              <h3 className="text-xl font-bold text-[#10233F] mb-3">Connected workflows</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Keep planning, crew coordination, flight watch and reporting connected in one platform.
              </p>
            </div>

            {/* Card 3 */}
            <div 
              data-aos="fade-up" 
              data-aos-duration="400"
              data-aos-delay="150"
              className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs"
            >
              <h3 className="text-xl font-bold text-[#10233F] mb-3">Product direction</h3>
              <p className="text-[#52667F] text-xs sm:text-sm leading-relaxed">
                Configurable around your airline's operational processes, data and reporting requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HomeIntegrationSelector />

      {/* SECTION 12: FINAL CTA SECTION */}
      <section id="cta" className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto w-full relative isolate overflow-hidden">
        <div className="aviation-cta-bg rounded-3xl p-8 sm:p-16 text-white text-center relative overflow-hidden flex flex-col items-center shadow-2xl border border-[#1267E5]/30">
          <div className="relative z-10 max-w-3xl flex flex-col items-center">
            <span className="text-xs font-bold text-[#39BFF8] uppercase tracking-widest mb-4 font-mono">TAILORED PRODUCT EVALUATION</span>
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight leading-tight text-white">Explore how JoyaFleet can support your flight operations.</h2>
            <p className="text-[#D7E5F3] mb-10 leading-relaxed text-sm sm:text-lg max-w-2xl">
              Discuss your operational workflows, current systems and requirements with the JoyaFleet team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full mb-8">
              <Link
                to="/contact?intent=demo" 
                className="w-full sm:w-auto bg-[#EE1C25] text-white font-bold px-8 py-3.5 rounded-lg text-base hover:bg-[#D4151D] transition-colors shadow-lg shadow-[#EE1C25]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33]"
              >
                Request a Demo
              </Link>
            </div>
            <p className="text-xs font-mono text-[#AFC0D2] uppercase tracking-widest">
              Cloud Platform • Flight Operations • Crew & Dispatch • Reporting
            </p>
          </div>
        </div>
      </section>
      </div>
  );
}
