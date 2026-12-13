import type { ContentDocument, ContentLocale, ContentSection } from './site-contract';
import { CONTACT_FORM_COPY } from './contact-form-copy';
import { NEWSLETTER_COPY } from './index-copy';

export function contactFormFields(locale: ContentLocale) {
  return Object.fromEntries(Object.entries(CONTACT_FORM_COPY[locale]).map(([key, value]) => [`form.${key}`, value]));
}

export function contactFormSection(section?: ContentSection): ContentSection | undefined {
  if (!section) return undefined;
  const fields = Object.fromEntries(Object.entries(section.fields).filter(([key]) => key.startsWith('form.')).map(([key, value]) => [key.slice(5), value]));
  return { ...section, fields };
}

const sections: ContentSection[] = [
  {
    "id": "contact",
    "visible": true,
    "fields": {
      "heading": "Contact",
      "label": "ONBOARDING & EVALUATION",
      "subheading": "Scope & Readiness",
      "body": "Every Joya Fleet implementation is structured around documented operational requirements, airline size, and regulatory standards.",
      "label2": "HEADQUARTERS & DISPATCH",
      "cardTitle": "Aviation Operations Desk",
      "body2": "Direct engagement with aviation software engineers and operational product leads.",
      "label3": "Aviation operations support",
      "label4": "Response Time: < 24h Operational Dispatch",
      "label5": "Direct Technical Briefing & Virtual Demo",
      "cardTitle2": "Looking for documentation?",
      "body3": "Explore modules & architecture specs",
      "label6": "Explore",
      "scope.1.title": "Trial Access Qualification",
      "scope.1.description": "Trial access is subject to operational review, scope specification and environment readiness.",
      "scope.2.title": "Data Migration & Legacy Imports",
      "scope.2.description": "Historical schedule, crew and fleet records migration is validated during onboarding assessment.",
      "scope.3.title": "Dedicated Support & SLA",
      "scope.3.description": "Direct support from our engineering and aviation operations dispatch leads.",
      "scope.4.title": "Regulatory & Authority Scoping",
      "scope.4.description": "Assessment of CAO IRI workflows, FTL compliance sets, and regional operational requirements."
    },
    "images": {}
  },
  {
    "id": "newsletter",
    "visible": true,
    "fields": {
      "label": "Stay Informed",
      "heading": "Join our newsletter",
      "body": "Get the JoyaFleet monthly newsletter and stay up to date with the latest product news and operational insights."
    },
    "images": {}
  }
];

export const CONTACT_CONTENT: ContentDocument = {
  title: 'Contact Joya Fleet | Aviation Operations Products',
  description: 'Contact Joya Fleet to discuss connected flight-operations workflows, products demonstrations, customization and implementation options.',
  sections: sections.map((section) => ({
    ...section,
    fields: {
      ...section.fields,
      ...(section.id === 'contact' ? contactFormFields('en')
        : Object.fromEntries(Object.entries(NEWSLETTER_COPY).map(([key, value]) => [`signup.${key}`, value]))),
    },
  })),
};
