import type { ContentDocument, ContentSection } from './site-contract';
import { HOME_SECTION_COPY } from './home-copy';

export const HOME_WORKFLOW_IMAGES = {
  scheduling: { src: '/images/flight-scheduling-interface.png', alt: 'Joya flight scheduling interface', width: 1920, height: 909 },
  operations: { src: '/images/operations-interface.png', alt: 'Joya operations interface', width: 1920, height: 908 },
  dispatch: { src: '/images/crew-planning-interface.png', alt: 'Joya crew planning interface', width: 1920, height: 900 },
  flightWatch: { src: '/images/flight-watch-interface.png', alt: 'Joya Flight Watch interface', width: 1920, height: 908 },
  reporting: { src: '/images/reports-interface-768.webp', alt: 'Joya reports interface', width: 1920, height: 910 },
};

export const HOME_HERO: ContentSection = {
  id: 'hero',
  visible: true,
  fields: {
    eyebrow: 'Cloud-based flight operations products',
    heading: 'Fleet & Crew Management Software',
    subtitle: 'Built for Modern Flight Operations',
    description: 'JoyaFleet connects dispatch, crew coordination, scheduling, compliance, flight operations and reporting through connected aviation products.',
    body: 'Give your operations team greater visibility, smarter workflows and dependable control across the complete fleet lifecycle.',
    demo: 'Request a Demo',
    products: 'Explore Products',
    topics: 'Fleet Operations | Crew Management | Dispatch | Compliance | Reporting',
  },
  images: {
    background: { src: '/images/hero-aviation-operations-ultrawide-1536.webp', alt: '', width: 1916, height: 821 },
  },
};

const HOME_CTA: ContentSection = {
  id: 'cta',
  visible: true,
  fields: {
    eyebrow: 'TAILORED PRODUCT EVALUATION',
    heading: 'Explore how JoyaFleet can support your flight operations.',
    body: 'Discuss your operational workflows, current systems and requirements with the JoyaFleet team.',
    demo: 'Request a Demo',
    topics: 'Cloud Products • Flight Operations • Crew & Dispatch • Reporting',
  },
  images: {},
};

export const HOME_CONTENT: ContentDocument = {
  title: 'JoyaFleet | Cloud-Based Flight Management Software',
  description: 'JoyaFleet provides cloud-based Flight Management Software products for flight scheduling, operations, crew management, dispatch workflows, fleet visibility and configurable reporting.',
  sections: [
    HOME_HERO,
    ...['executive-value', 'workflow', 'platform-overview', 'product-experience', 'paperless',
      'customization', 'implementation', 'regional-expertise', 'integrations'].map((id) => ({
      id, visible: true, fields: HOME_SECTION_COPY[id] ?? {}, images: id === 'workflow' ? HOME_WORKFLOW_IMAGES : {},
    })),
    HOME_CTA,
  ],
};

export function sectionText(section: ContentSection | undefined, field: string, fallback: ContentSection): string {
  const value = section?.fields[field];
  return typeof value === 'string' ? value : String(fallback.fields[field] ?? '');
}

export function homeText(section: ContentSection | undefined, id: string, field: string): string {
  const value = section?.fields[field];
  return typeof value === 'string' ? value : HOME_SECTION_COPY[id]?.[field] ?? '';
}
