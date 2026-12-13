import type { ContentDocument, ContentSection } from './site-contract';

export const ABOUT_COPY: Record<string, Record<string, string>> = {
  "hero": {
    "link": "Home",
    "label": "About Joya Fleet",
    "label2": " ENGINEERING AVIATION CLARITY",
    "heading": "Built around the realities of airline operations.",
    "body": "Developed in Iran for connected flight-operations workflows.",
    "body2": "Joya Fleet brings flight scheduling, operations dispatch, crew duty limits, maintenance tracking, and regulatory reporting into one unified, configurable ecosystem.",
    "link2": "Meet Our Engineering Team",
    "link3": "Explore Products Capabilities",
    "label3": " London R&D Center",
    "label4": " Inception: 1400 SH",
    "label5": " Dedicated Aviation Focus",
    "label6": "PRODUCTS IDENTITY",
    "subheading": "JOYA FLEET ARCHITECTURE",
    "body3": "Designed from the ground up to solve fragmentation across flight operations, dispatch coordination, and compliance tracking in complex aviation environments.",
    "label7": "Headquarters",
    "label8": "London, UK",
    "label9": "Core Engine",
    "label10": "Real-time Dispatch",
    "label11": "Target Segment",
    "label12": "Regional & Charter"
  },
  "mission": {
    "label": " THE GENESIS",
    "heading": "Why Joya Fleet was started",
    "body": "The Joya Fleet project began in ",
    "text": "2021",
    "body2": " in London with a deliberate focus: eliminating the friction and risks created by fragmented operational tools across airline departments.",
    "body3": "In everyday airline operations, schedules live in spreadsheets, crew duty limits in separate offline software, maintenance logs in physical books or isolated databases, and civil aviation authority reporting in yet another portal.",
    "body4": "Joya Fleet bridges these silos into cohesive, synchronized products built specifically for the operational, regulatory, and technical realities of airline teams.",
    "label2": "01 • CLARITY",
    "cardTitle": "Operational Synchronization",
    "body5": "Single operational truth across OCC dispatch, crew scheduling, and fleet engineering.",
    "label3": "02 • INTEGRITY",
    "cardTitle2": "Regional Compliance",
    "body6": "Configured around applicable aviation standards, strict FTL limits, and airline requirements.",
    "label4": "03 • FLEXIBILITY",
    "cardTitle3": "Practical Customization",
    "body7": "Configurable modules that adapt to airline scale, from 2-aircraft charters to multi-fleet carriers."
  },
  "vision": {
    "label": " GUIDING PRINCIPLES",
    "heading": "Mission and product direction",
    "body": "We design software that airline personnel can trust during high-stress dispatch windows and complex schedule shifts.",
    "label2": "OUR MISSION",
    "subheading": "Unify Operational Coordination",
    "body2": "Help airline teams maintain crystal-clear operational coordination by keeping relevant flight planning, execution watch, crew tracking, and reporting information intimately connected.",
    "text": "Principle: Continuous operational context without manual re-entry.",
    "label3": "OUR PRODUCT DIRECTION",
    "subheading2": "Pragmatic Aviation Engineering",
    "body3": "Build configurable flight-operations products that genuinely support documented airline workflows without overstating automation, unrealistic compliance claims, or universal connectivity.",
    "text2": "Principle: Robust, auditable execution built for real-world operations."
  },
  "offices": {
    "label": " GEOGRAPHIC HORIZONS",
    "heading": "Market and development direction",
    "body": "Our engineering roadmap expands from specialized regional airline support toward international interoperability.",
    "label2": "PRIMARY BASE",
    "subheading": "Iran Aviation Sector",
    "body2": "Comprehensive support for scheduled, charter, cargo, and business aviation operators with full CAO IRI regulatory alignment.",
    "text": "Direct on-site and remote engineering support in Iran.",
    "label3": "REGIONAL EXPANSION",
    "subheading2": "Middle East & Europe",
    "body3": "Extending standard ICAO/EASA compliant flight scheduling, FTL schemas, and cross-border operational interfaces.",
    "text2": "Cross-border charter & wet-lease operations compatibility.",
    "label4": "LONG-TERM ROADMAP",
    "subheading3": "Global Fleet Interoperability",
    "body4": "Open REST/WebSocket API endpoints, automated weather gateways, and international ACARS/MVT synchronization.",
    "text3": "Universal aviation data interchange standards."
  },
  "engineering-team": {
    "label": " ENGINEERING TALENT",
    "heading": "The Joya Fleet core team",
    "body": "Our engineering and product teams build software for aviation operations.",
    "label2": "IRAN",
    "member1_name": "Mohammad Hossein Rezazadeh",
    "member1_role": "Project Manager",
    "member1_initials": "MR",
    "member1_discipline": "Operations & Product Strategy",
    "member1_location": "Iran",
    "member2_name": "Ehsan Alizadegan",
    "member2_role": "Backend Developer",
    "member2_initials": "EA",
    "member2_discipline": "Aviation API & Data Architecture",
    "member2_location": "Iran",
    "member3_name": "Mehdi Mohammadi",
    "member3_role": "Backend Developer",
    "member3_initials": "MM",
    "member3_discipline": "Core Engine & System Integrations",
    "member3_location": "Iran",
    "member4_name": "Omid Heydarzadeh",
    "member4_role": "Frontend Developer",
    "member4_initials": "OH",
    "member4_discipline": "UI Architecture & Operational Workspaces",
    "member4_location": "Iran"
  },
  "about-cta-section": {
    "label": "DIRECT AVIATION OPERATIONS CONSULTATION",
    "heading": "Discuss your airline operations requirements.",
    "body": "Explore how Joya Fleet can be configured around your aircraft fleet, scheduling rotations, dispatch watch and regional integration requirements.",
    "label2": "Request a Demo",
    "label3": "Explore Products"
  },
  "faq": {
    "faq1_question": "Where is Joya Fleet developed?",
    "faq1_answer": "The Joya Fleet team designs and develops the product in Iran and works directly with aviation operators, dispatchers, and regulatory specialists.",
    "faq2_question": "Who is Joya Fleet designed for?",
    "faq2_answer": "The products are purpose-built for airline executives, operations control center (OCC) directors, chief pilots, crew schedulers, maintenance planners, and accountable managers coordinating connected flight-operations workflows.",
    "faq3_question": "Can Joya Fleet be configured around an airline's unique fleet & route network?",
    "faq3_answer": "Yes. Configuration is assessed against documented operational rules, FTL duty limitations, fleet configurations, custom operational reporting, and third-party integrations.",
    "faq4_question": "Can existing historical data and flight schedules be migrated?",
    "faq4_answer": "Compatible data—including aircraft registries, crew records, recurring flight schedule rotations, and historical logbooks—may be migrated following structured technical assessment and validation.",
    "faq5_question": "Is an operational trial or sandbox environment available?",
    "faq5_answer": "Trial access may be requested and is subject to qualification, operational scope validation, and available implementation slots.",
    "faq6_question": "What technical support and SLA are available?",
    "faq6_answer": "Dedicated technical support is provided under agreed implementation plans with direct access to our core development and aviation engineering team."
  }
};

export const ABOUT_CONTENT: ContentDocument = {
  title: 'About Joya Fleet | Airline Operations Products',
  description: 'Learn why Joya Fleet was created, how its products support connected flight operations, and who builds them.',
  sections: ['hero','mission','vision','offices','engineering-team','faq','about-cta-section'].map((id) => ({ id, visible: true, fields: ABOUT_COPY[id], images: {} })),
};

export function aboutText(section: ContentSection | undefined, id: string, field: string): string {
  const value = section?.fields[field];
  return typeof value === 'string' ? value : ABOUT_COPY[id]?.[field] ?? '';
}
