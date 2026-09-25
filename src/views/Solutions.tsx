/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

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

interface WorkflowLink {
  name: string;
  path: string;
  tag: string;
}

interface SolutionDetails {
  id: 'business' | 'charter' | 'scheduled' | 'cargo';
  title: string;
  badge: string;
  summary: string;
  operationalNeeds: string[];
  workflows: WorkflowLink[];
  boundary: string;
  ctaLabel: string;
  ctaPath: string;
  telemetryMetrics: { label: string; value: string }[];
}

const SOLUTIONS_DATA: Record<'business' | 'charter' | 'scheduled' | 'cargo', SolutionDetails> = {
  business: {
    id: 'business',
    title: 'Business Aviation & VIP Transport',
    badge: 'AD-HOC & VIP FLIGHT OPS',
    summary: 'Coordinate rapidly changing flight itineraries, VIP passenger manifests, ad-hoc slot clearances, and dedicated crew duty limits in one unified operational cockpit.',
    operationalNeeds: [
      'Rapid itinerary adjustments & ad-hoc flight creation',
      'VIP passenger & tailored payload weight distributions',
      'Multi-leg international & domestic routing context',
      'Instant dispatch release & digital journey logs',
      'Owner & management executive cost reporting'
    ],
    workflows: [
      { name: 'Flight Scheduling & Rotations', path: '/products/flight-scheduling', tag: 'Ad-Hoc Matrix' },
      { name: 'Operations & Dispatch Watch', path: '/products/operations-dispatch', tag: 'Live Radar' },
      { name: 'Crew Management & FTL Limits', path: '/products/crew-management-ftl', tag: 'Duty Watch' },
      { name: 'Fleet Maintenance Tracking', path: '/products/fleet-maintenance', tag: 'Aircraft Status' },
      { name: 'Reporting & Analytics Suite', path: '/products/reporting-analytics', tag: 'Executive BI' }
    ],
    boundary: 'Tailored around business aviation SOPs, bespoke permit approvals, and private operator access control requirements.',
    ctaLabel: 'Discuss Business Aviation Workflow',
    ctaPath: '/contact?intent=customization',
    telemetryMetrics: [
      { label: 'Schedule Volatility', value: 'High / Dynamic' },
      { label: 'Turnaround Target', value: '45 mins' },
      { label: 'Permit Lead-Time', value: 'Live Validation' }
    ]
  },
  charter: {
    id: 'charter',
    title: 'Charter & Wet-Lease Operators',
    badge: 'COMMERCIAL CHARTER & ACMI',
    summary: 'Keep unpredictable flying schedules, wet-lease contracts, ad-hoc crew rosters, and live dispatch releases synchronized across mission control from quote to post-flight archiving.',
    operationalNeeds: [
      'Variable flying programs with contracted block hours',
      'Single-leg, out-and-back and multi-day charter rotations',
      'Dynamic aircraft & crew availability validation',
      'Automated operational flight plan (OFP) dispatch releases',
      'Precise fuel burn, delay coding, and journey log records'
    ],
    workflows: [
      { name: 'Flight Scheduling & Rotations', path: '/products/flight-scheduling', tag: 'Charter Timetable' },
      { name: 'Operations & Dispatch Watch', path: '/products/operations-dispatch', tag: 'OCC Control' },
      { name: 'Crew Management & FTL Limits', path: '/products/crew-management-ftl', tag: 'Roster Engine' },
      { name: 'Fleet Maintenance Tracking', path: '/products/fleet-maintenance', tag: 'MEL / TechLog' },
      { name: 'Reporting & Analytics Suite', path: '/products/reporting-analytics', tag: 'Block Hours' }
    ],
    boundary: 'External broker interfaces and contract invoicing are connected via modular REST APIs or agreed customer configurations.',
    ctaLabel: 'Request a Charter Operations Demo',
    ctaPath: '/contact?intent=demo',
    telemetryMetrics: [
      { label: 'Block Hour Tracking', value: 'Real-Time' },
      { label: 'Crew Swap Latency', value: '< 60 sec' },
      { label: 'CAO IRI Sync', value: 'Automated' }
    ]
  },
  scheduled: {
    id: 'scheduled',
    title: 'Scheduled Regional & Domestic Airlines',
    badge: 'COMMERCIAL AIRLINE NETWORK',
    summary: 'Construct seasonal flying programs, coordinate day-of-ops disruptions, and keep cockpit crews, cabin attendants, and aircraft tails synchronized across the complete schedule lifecycle.',
    operationalNeeds: [
      'Recurring seasonal timetable master matrices (SSIM format)',
      'High-volume bulk schedule publishing and revision watch',
      'Rigorous multi-stage draft, review, and approval gates',
      'Complex FTL cumulative duty & rest tracking under CAO IRI',
      'Live operations watch with automated MVT and delay tracking'
    ],
    workflows: [
      { name: 'Flight Scheduling & Rotations', path: '/products/flight-scheduling', tag: 'Master Schedule' },
      { name: 'Operations & Dispatch Watch', path: '/products/operations-dispatch', tag: 'OCC Watch' },
      { name: 'Crew Management & FTL Limits', path: '/products/crew-management-ftl', tag: 'FTL Compliant' },
      { name: 'Fleet Maintenance Tracking', path: '/products/fleet-maintenance', tag: 'C-Check / Phase' },
      { name: 'Reporting & Analytics Suite', path: '/products/reporting-analytics', tag: 'OTP & Punctuality' }
    ],
    boundary: 'GDS / PSS passenger reservation feeds and CAO portal submissions are governed through standard connectors and verified integrations.',
    ctaLabel: 'Explore Scheduled Airline Solutions',
    ctaPath: '/contact?intent=demo',
    telemetryMetrics: [
      { label: 'Schedule Scale', value: '100+ Flights/Day' },
      { label: 'OTP Monitoring', value: 'A14 / D15 Live' },
      { label: 'FTL Enforcement', value: '100% Ruleset' }
    ]
  },
  cargo: {
    id: 'cargo',
    title: 'Air Cargo & Freight Carriers',
    badge: 'CARGO LOGISTICS & SPECIAL FREIGHT',
    summary: 'Coordinate dedicated freighter schedules, night-time hub rotations, specialized dangerous goods payloads, and strict turnaround times with end-to-end operational visibility.',
    operationalNeeds: [
      'Recurring and ad-hoc cargo flight network schedules',
      'Freighter payload, volumetric weight, and pallet distribution context',
      'Specialized crew qualification and night-duty limitation rosters',
      'Streamlined digital dispatch releases and weight & balance checks',
      'Comprehensive fuel efficiency and heavy-maintenance cycle audits'
    ],
    workflows: [
      { name: 'Flight Scheduling & Rotations', path: '/products/flight-scheduling', tag: 'Freighter Timetable' },
      { name: 'Operations & Dispatch Watch', path: '/products/operations-dispatch', tag: 'Night OCC Desk' },
      { name: 'Crew Management & FTL Limits', path: '/products/crew-management-ftl', tag: 'Night FTL Rules' },
      { name: 'Fleet Maintenance Tracking', path: '/products/fleet-maintenance', tag: 'Heavy Check Logs' },
      { name: 'Reporting & Analytics Suite', path: '/products/reporting-analytics', tag: 'Payload Utilization' }
    ],
    boundary: 'Custom warehouse management and customs clearance integrations are structured through dedicated API gateways.',
    ctaLabel: 'Discuss Cargo Fleet Operations',
    ctaPath: '/contact?intent=customization',
    telemetryMetrics: [
      { label: 'Turnaround Window', value: '60-90 mins' },
      { label: 'Night FTL Auditing', value: 'Active Engine' },
      { label: 'Payload Tracking', value: 'Tons / Volume' }
    ]
  }
};

const SOLUTIONS_LIST = [
  { id: 'business', label: 'Business Aviation', desc: 'VIP & Ad-hoc Operations' },
  { id: 'charter', label: 'Charter Operators', desc: 'ACMI & On-Demand' },
  { id: 'scheduled', label: 'Scheduled Airlines', desc: 'Commercial Timetable' },
  { id: 'cargo', label: 'Cargo Carriers', desc: 'Freighter & Freight Ops' }
] as const;

const OPERATIONAL_CAPABILITIES_MATRIX = [
  {
    capability: 'Schedule Flexibility & Ad-Hoc Edits',
    business: 'Instantaneous / Real-time',
    charter: 'High Agility / Multi-leg',
    scheduled: 'Draft / Approval Cycle',
    cargo: 'Dynamic Night Rotations'
  },
  {
    capability: 'Crew Duty Limit (FTL) Ruleset',
    business: 'Dedicated Private / Part-135',
    charter: 'CAO IRI & Commercial FTL',
    scheduled: 'Full Commercial CAO IRI Matrix',
    cargo: 'Night-Shift / Extended Duty'
  },
  {
    capability: 'Dispatch & Flight Release',
    business: 'Direct Pilot / OCC Briefing',
    charter: 'Automated OFP Release',
    scheduled: 'Multi-Desk Centralized OCC',
    cargo: 'Integrated Weight & Balance'
  },
  {
    capability: 'Maintenance & AOG Recovery',
    business: 'Fast-Track Line Support',
    charter: 'MEL Restriction Watch',
    scheduled: 'Structural Phase / C-Check',
    cargo: 'Base Maintenance Scheduling'
  },
  {
    capability: 'Civil Aviation & Authority Audit',
    business: 'Private Flight Archives',
    charter: 'Charter Passenger Logs',
    scheduled: 'Automated CAO IRI Portal Sync',
    cargo: 'Hazardous Goods & Manifests'
  }
];

export default function Solutions() {
  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen text-gray-900 font-sans">
        
        {/* HERO SECTION */}
        <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0">
          <HeroBackground />
          <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
            
            {/* Breadcrumb */}
            <MotionReveal
              variant="aboutBreadcrumb"
              data-aos="fade-down"
            >
              <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 mb-8 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
                <Link to="/" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">Home</Link>
                <ChevronRight size={10} aria-hidden="true" className="text-blue-300" />
                <span className="text-[#38BDF8] font-bold" aria-current="page">Airline Operating Models</span>
              </nav>
            </MotionReveal>

            {/* Hero Card */}
            <MotionReveal
              variant="hero"
              data-aos="fade-right"
              className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 lg:p-12 border border-white/80 shadow-2xl shadow-[#071E3D]/40 mb-8 text-gray-900"
            >
              <div className="max-w-3xl text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                  <Sparkles size={12} aria-hidden="true" className="text-[#1267E5]" /> OPERATIONAL ARCHETYPE SOLUTIONS
                </span>
                
                <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 tracking-tight leading-tight mb-4">
                  Solutions engineered for every airline operating model.
                </h1>
                
                <p className="text-xl sm:text-2xl font-bold text-[#1267E5] mb-4">
                  Configured around how your OCC, flight dispatch, and crew rosters operate.
                </p>
                
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mb-8">
                  Whether managing ad-hoc VIP jets, seasonal scheduled networks, high-frequency charters, or dedicated cargo freight, Joya Fleet provides synchronized operational clarity.
                </p>
              </div>

              {/* Quick Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-gray-200/80">
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block font-bold">Supported Archetypes</span>
                  <span className="text-lg sm:text-xl font-bold text-gray-900 font-mono">4 Core Models</span>
                </div>
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block font-bold">Regulatory Target</span>
                  <span className="text-lg sm:text-xl font-bold text-[#1267E5] font-mono">CAO IRI & ICAO</span>
                </div>
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block font-bold">Dispatch Watch</span>
                  <span className="text-lg sm:text-xl font-bold text-gray-900 font-mono">Real-Time Sync</span>
                </div>
                <div className="bg-gray-50/90 backdrop-blur-sm p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-[10px] font-mono text-gray-500 uppercase block font-bold">Solution Coverage</span>
                  <span className="text-lg sm:text-xl font-bold text-[#1267E5] font-mono">Plan to Report</span>
                </div>
              </div>
            </MotionReveal>

          </div>
        </section>

        <SolutionSelector solutions={SOLUTIONS_LIST} solutionsData={SOLUTIONS_DATA} />

        {/* MATRIX COMPARISON SECTION */}
        <section className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-14 text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Sliders size={12} className="text-[#1267E5]" /> CROSS-OPERATING MATRIX
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                Operational comparison across airline archetypes
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                How Joya Fleet dynamically configures scheduling workflows, FTL compliance sets, and dispatch gates for each distinct operating environment.
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#071B33] to-[#040E1A] text-white text-xs font-mono uppercase tracking-wider">
                      <th className="p-5 font-bold border-b border-white/10">Operational Capability</th>
                      <th className="p-5 font-bold border-b border-white/10">Business Aviation</th>
                      <th className="p-5 font-bold border-b border-white/10">Charter Operators</th>
                      <th className="p-5 font-bold border-b border-white/10">Scheduled Airlines</th>
                      <th className="p-5 font-bold border-b border-white/10">Cargo Freight</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/80 text-xs sm:text-sm">
                    {OPERATIONAL_CAPABILITIES_MATRIX.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#1267E5]/5 transition-colors">
                        <td className="p-5 font-bold text-gray-950 font-mono text-xs flex items-center gap-2">
                          <FileCheck size={14} className="text-[#1267E5] shrink-0" />
                          <span>{row.capability}</span>
                        </td>
                        <td className="p-5 text-gray-700 font-medium">{row.business}</td>
                        <td className="p-5 text-gray-700 font-medium">{row.charter}</td>
                        <td className="p-5 text-[#1267E5] font-bold">{row.scheduled}</td>
                        <td className="p-5 text-gray-700 font-medium">{row.cargo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </section>

        {/* CLOSING AVIATION CTA SECTION */}
        <section id="solutions-cta-section" className="py-20 sm:py-28 relative isolate overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="relative overflow-hidden rounded-3xl bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] p-8 sm:p-14 text-white border border-[#1267E5]/30 shadow-2xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="absolute top-0 right-0 w-96 h-96 bg-radial-gradient from-[#1267E5]/25 to-transparent pointer-events-none rounded-full blur-3xl" />

              <div className="max-w-2xl relative z-10">
                <span className="text-[10px] font-mono tracking-widest text-[#39BFF8] uppercase font-bold block mb-2">
                  OPERATIONAL ONBOARDING & CONSULTATION
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                  Discuss your airline’s operating model and requirements.
                </h2>
                <p className="text-blue-100 text-base sm:text-lg leading-relaxed font-normal">
                  Review how Joya Fleet can be configured around your scheduling rotations, dispatch watch, flight crew FTL parameters, and legacy integrations.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto shrink-0">
                <Link
                  to="/contact?intent=demo"
                  className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-4 rounded-xl text-sm shadow-lg shadow-[#EE1C25]/25 flex items-center justify-center gap-2"
                >
                  <span>Request a Demo</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/contact?intent=customization"
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-center font-bold px-6 py-4 rounded-xl text-sm flex items-center justify-center"
                >
                  <span>Discuss Configuration</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
  );
}
