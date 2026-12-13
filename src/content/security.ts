import type { ContentDocument, ContentSection } from './site-contract';

const COPY: Record<string, Record<string,string>> = {
  "capabilities": {
    "security_pillars.1.title": "Authentication",
    "security_pillars.1.desc": "Use password hashing, JWT-based sessions, OTP where configured and reCAPTCHA protections for applicable public forms.",
    "security_pillars.2.title": "Groups & Permissions",
    "security_pillars.2.desc": "Configure users, groups and operational permissions around authorized roles and responsibilities.",
    "security_pillars.3.title": "Activity & Authentication Records",
    "security_pillars.3.desc": "Maintain relevant authentication, status and activity context for authorized review.",
    "security_pillars.4.title": "Operational History",
    "security_pillars.4.desc": "Keep relevant history and record changes available within supported operational workflows.",
    "security_pillars.5.title": "Configuration Control",
    "security_pillars.5.desc": "Restrict sensitive administrative and integration settings to authorized users.",
    "security_pillars.6.title": "Implementation Scope",
    "security_pillars.6.desc": "Security configuration, deployment requirements and support responsibilities are agreed during implementation.",
    "heading": "Security capabilities"
  },
  "access": {
    "access_controls.1.name": "Authentication and activity records",
    "access_controls.1.desc": "Maintain relevant authentication and activity context for authorized operational review.",
    "access_controls.2.name": "IP and status context",
    "access_controls.2.desc": "Review IP and status information where it is available within the configured implementation.",
    "access_controls.3.name": "Configured groups and permissions",
    "access_controls.3.desc": "Review how authorized roles and operational responsibilities are assigned through configured access controls.",
    "access_controls.4.name": "Record-history context",
    "access_controls.4.desc": "Use Trip Snapshot or other record-history context where implemented in the supported workflow.",
    "heading": "Access Verification",
    "body": "Use authentication records, activity history and configured access controls to review how authorized users access the products.",
    "label": "Application Control"
  },
  "hero": {
    "link": "Home",
    "label": "Security & Access",
    "text": "APPLICATION SECURITY & ACCESS CONTROL",
    "heading": "Controlled access for connected airline operations.",
    "body": "Protect access to operational workflows through structured authentication, configurable permissions and reviewable activity records.",
    "body2": "Security capabilities depend on the configured deployment and agreed implementation scope."
  },
  "security-cta": {
    "heading": "Discuss Security and Configuration Requirements",
    "body": "Review application-level controls, configuration requirements and implementation responsibilities with the Joya Fleet team.",
    "link": "Discuss Security and Configuration Requirements"
  }
};

export const SECURITY_CONTENT: ContentDocument = {
  title: "Security and Access Controls | Joya Fleet",
  description: "Learn how Joya Fleet supports structured authentication, configurable permissions, activity records and implementation-defined access controls for connected airline operations.",
  sections: ["hero","capabilities","access","security-cta"].map((id) => ({ id, visible: true, fields: COPY[id] ?? {}, images: {} })),
};

export function pageText(section: ContentSection | undefined, id: string, key: string): string {
  const value = section?.fields[key];
  return typeof value === 'string' ? value : COPY[id]?.[key] ?? '';
}
