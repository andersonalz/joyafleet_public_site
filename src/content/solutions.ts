import type { ContentDocument, ContentSection } from './site-contract';
import { editableFields } from './editable-copy';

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

export const SOLUTIONS_DATA: Record<'business' | 'charter' | 'scheduled' | 'cargo', SolutionDetails> = {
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

export const SOLUTIONS_LIST = [
  { id: 'business', label: 'Business Aviation', desc: 'VIP & Ad-hoc Operations' },
  { id: 'charter', label: 'Charter Operators', desc: 'ACMI & On-Demand' },
  { id: 'scheduled', label: 'Scheduled Airlines', desc: 'Commercial Timetable' },
  { id: 'cargo', label: 'Cargo Carriers', desc: 'Freighter & Freight Ops' }
] as const;

export const OPERATIONAL_CAPABILITIES_MATRIX = [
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

const COPY: Record<string, Record<string, string>> = {
  "hero": {
    "link": "Home",
    "label": "Airline Operating Models",
    "label2": " OPERATIONAL ARCHETYPE SOLUTIONS",
    "heading": "Solutions engineered for every airline operating model.",
    "body": "Configured around how your OCC, flight dispatch, and crew rosters operate.",
    "body2": "Whether managing ad-hoc VIP jets, seasonal scheduled networks, high-frequency charters, or dedicated cargo freight, Joya Fleet provides synchronized operational clarity.",
    "label3": "Supported Archetypes",
    "label4": "4 Core Models",
    "label5": "Regulatory Target",
    "label6": "CAO IRI & ICAO",
    "label7": "Dispatch Watch",
    "label8": "Real-Time Sync",
    "label9": "Solution Coverage",
    "label10": "Plan to Report"
  },
  "capabilities": {
    "label": " CROSS-OPERATING MATRIX",
    "heading": "Operational comparison across airline archetypes",
    "body": "How Joya Fleet dynamically configures scheduling workflows, FTL compliance sets, and dispatch gates for each distinct operating environment.",
    "column": "Operational Capability",
    "column2": "Business Aviation",
    "column3": "Charter Operators",
    "column4": "Scheduled Airlines",
    "column5": "Cargo Freight"
  },
  "solutions-cta-section": {
    "label": "OPERATIONAL ONBOARDING & CONSULTATION",
    "heading": "Discuss your airline’s operating model and requirements.",
    "body": "Review how Joya Fleet can be configured around your scheduling rotations, dispatch watch, flight crew FTL parameters, and legacy integrations.",
    "label2": "Request a Demo",
    "label3": "Discuss Configuration"
  },
  "selector": {
    "label": "QUALIFIED WORKFLOW",
    "subheading": " KEY OPERATIONAL COORDINATION NEEDS",
    "label2": "Schedule OCC Walkthrough",
    "subheading2": "CONNECTED JOYA WORKFLOWS",
    "label3": "5 Modules",
    "text": "IMPLEMENTATION & COMPLIANCE BOUNDARY"
  }
};

export const SOLUTIONS_CONTENT: ContentDocument = {
  title: 'Solutions for Airline Operating Models | Joya Fleet',
  description: 'Explore how Joya Fleet supports business aviation, charter, scheduled and cargo operators through connected, configurable flight-operations workflows.',
  sections: ['hero', 'selector', 'capabilities', 'solutions-cta-section'].map((id) => ({
    id, visible: true, images: {}, fields: {
      ...COPY[id],
      ...(id === 'selector' ? { ...editableFields(SOLUTIONS_LIST, 'tabs'), ...editableFields(SOLUTIONS_DATA, 'models') } : {}),
      ...(id === 'capabilities' ? editableFields(OPERATIONAL_CAPABILITIES_MATRIX, 'matrix') : {}),
    },
  })),
};

export function solutionText(section: ContentSection | undefined, id: string, key: string): string {
  const value = section?.fields[key];
  return typeof value === 'string' ? value : COPY[id]?.[key] ?? '';
}
