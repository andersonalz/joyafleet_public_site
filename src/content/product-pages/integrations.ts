import type { ContentDocument } from '../site-contract';
import { PRODUCT_METADATA } from '../../lib/products';

export const PRODUCT_CONTENT: ContentDocument = {
  ...PRODUCT_METADATA['integrations'],
  sections: [
    {
      "id": "hero",
      "visible": true,
      "fields": {
        "link": "Products",
        "label": "Integrations",
        "label2": " INTEGRATIONS & SYSTEM CONNECTORS",
        "heading": "Connect the systems.",
        "heading2": "Keep the operation moving.",
        "body": "Connect Joya Fleet with configurable aviation add-ons, communication channels and separately assessed operational or business-system integrations.",
        "body2": "Our integration approach is configured around approved airline requirements, helping relevant information move between selected systems based on implementation scope.",
        "link2": "Discuss Your Integration Requirements",
        "link3": "Explore Products"
      },
      "images": {}
    },
    {
      "id": "the-integration-challenge",
      "visible": true,
      "fields": {
        "label": " CONNECTED INFORMATION FLOW",
        "heading": "Operational information should not require repeated manual transfer between disconnected systems.",
        "body": "Airline workflows may depend on aviation services, authority-related operational information, communication channels, weather information and business systems.",
        "body2": "Joya Fleet supports selected connections so relevant information can remain closer to the operational workflows where it is used.",
        "challengeCards.1.title": "Reduce Repeated Transfer",
        "challengeCards.1.text": "Reduce repeated manual information transfer where an approved connection is configured.",
        "challengeCards.2.title": "Keep Operational Context",
        "challengeCards.2.text": "Maintain relevant connected information within applicable planning, operations and reporting workflows.",
        "challengeCards.3.title": "Support Regional Requirements",
        "challengeCards.3.text": "Configure selected connections around approved airline and regional operational requirements."
      },
      "images": {}
    },
    {
      "id": "integration-approach",
      "visible": true,
      "fields": {
        "label": " STRUCTURED METHODOLOGY",
        "heading": "Every integration starts with the operational workflow it needs to support.",
        "body": "Integration scope depends on the connected system, available technical interface, airline requirements, data responsibilities and implementation environment.",
        "label2": "PHASE ",
        "label3": "Integration timelines are tailored to technical scope, connected-system requirements and operational validation needs.",
        "approachStages.1.title": "Understand the Workflow",
        "approachStages.1.text": "Identify the operational process, relevant information and connected teams.",
        "approachStages.2.title": "Define the Integration Scope",
        "approachStages.2.text": "Confirm supported information flows, responsibilities and implementation boundaries.",
        "approachStages.3.title": "Configure and Validate",
        "approachStages.3.text": "Implement the approved connection and validate applicable operational workflows.",
        "approachStages.4.title": "Support and Evolve",
        "approachStages.4.text": "Provide support under the agreed implementation plan and assess future integration requirements."
      },
      "images": {}
    },
    {
      "id": "supported-integrations",
      "visible": true,
      "fields": {
        "label": " CONFIGURABLE INTEGRATION OPTIONS",
        "heading": "Configured add-ons, channels and custom integration options.",
        "body": "Joya Fleet supports configurable integration work based on the connected system, available interface, documented airline requirement and agreed implementation scope.",
        "ecosystemCards.1.title": "Skyputer",
        "ecosystemCards.1.description": "Connect selected Skyputer-supported information with relevant Joya Fleet workflows through a configured add-on.",
        "ecosystemCards.1.statusLabel": "CONFIGURABLE ADD-ON",
        "ecosystemCards.2.title": "CAO IRI",
        "ecosystemCards.2.description": "Support selected authority-related operational workflows through a separately configured CAO IRI add-on.",
        "ecosystemCards.2.statusLabel": "CONFIGURABLE ADD-ON",
        "ecosystemCards.3.title": "SMS",
        "ecosystemCards.3.description": "Support selected notifications through a configured SMS provider.",
        "ecosystemCards.3.statusLabel": "CONFIGURABLE CHANNEL",
        "ecosystemCards.4.title": "Email",
        "ecosystemCards.4.description": "Support selected notifications through a configured email service.",
        "ecosystemCards.4.statusLabel": "CONFIGURABLE CHANNEL",
        "ecosystemCards.5.title": "Weather Systems",
        "ecosystemCards.5.description": "Assess connections with selected weather systems for documented planning or operational requirements.",
        "ecosystemCards.5.statusLabel": "CUSTOM INTEGRATION",
        "ecosystemCards.6.title": "Accounting Systems",
        "ecosystemCards.6.description": "Assess selected information exchange with an approved accounting system or workflow.",
        "ecosystemCards.6.statusLabel": "CUSTOM INTEGRATION"
      },
      "images": {}
    },
    {
      "id": "cao-iri-operational-integration",
      "visible": true,
      "fields": {
        "label": " REGIONAL AVIATION CONNECTIVITY",
        "heading": "Configure selected CAO IRI-related workflows around approved requirements.",
        "body": "Joya Fleet can support selected authority-related information exchange through a separately configured add-on, subject to technical assessment and approved operational scope.",
        "cardTitle": "Implementation Scope & Compliance",
        "body2": "Available CAO IRI workflows, message types and records must be confirmed during technical and operational assessment.",
        "label2": "AUTHORITY DISPATCH STATUS",
        "label3": "SYNCHRONIZED (ACK-200)",
        "label4": "OPERATIONAL AUDIT TRAIL",
        "label5": "VERIFIED HASH",
        "label6": "AUTHORIZED ACCESS PROFILE",
        "label7": "DISPATCH_CHIEF_01",
        "caoCapabilities.1.title": "Defined Workflow Scope",
        "caoCapabilities.1.text": "Identify the authority-related process and information required by the airline.",
        "caoCapabilities.2.title": "Structured Information Exchange",
        "caoCapabilities.2.text": "Configure selected information exchange where supported by the available interface.",
        "caoCapabilities.3.title": "Implementation Records",
        "caoCapabilities.3.text": "Maintain relevant configuration and activity context where provided by the implemented connection.",
        "caoCapabilities.4.title": "Operational Review",
        "caoCapabilities.4.text": "Keep applicable connected information available to authorized users within the agreed workflow.",
        "visual-cao-iri-workspace.title": "CAO IRI Civil Aviation Authority Bridge",
        "visual-cao-iri-workspace.description": "Configurable workspace for selected civil aviation authority reporting, flight plan submissions and audit logs.",
        "visual-cao-iri-workspace.alt": "Product visual reserved for the Joya Fleet CAO IRI integration interface"
      },
      "images": {}
    },
    {
      "id": "skyputer-connection",
      "visible": true,
      "fields": {
        "label": " CONFIGURABLE AVIATION ADD-ON",
        "heading": "Configure selected Skyputer-supported workflows with Joya Fleet.",
        "body": "A Skyputer connection can be configured around selected information, available interfaces and an approved operational requirement.",
        "body2": "Exact Skyputer integration scope is confirmed during technical and operational discovery.",
        "label2": "INTEGRATED COMPONENT",
        "label3": "SYNC STATUS",
        "label4": "MVT / LDM MESSAGES",
        "label5": "AUTO-PARSED",
        "label6": "SCHEDULE SYNC BRIDGE",
        "label7": "ACTIVE (15s)",
        "label8": "AIRCRAFT ROTATION MAPPING",
        "label9": "MATCHED",
        "skyputerItems.1.title": "Defined Information Scope",
        "skyputerItems.1.text": "Identify the specific connected information required by the airline workflow.",
        "skyputerItems.2.title": "Operational Integration",
        "skyputerItems.2.text": "Keep applicable connected information available within relevant Joya Fleet processes.",
        "skyputerItems.3.title": "Configured Implementation",
        "skyputerItems.3.text": "Configure the connection around supported technical interfaces and approved operational requirements.",
        "visual-skyputer-view.title": "Skyputer Aviation Sync Engine",
        "visual-skyputer-view.description": "Bi-directional data exchange for flight movement messages, scheduled legs, aircraft rotations, and passenger loads.",
        "visual-skyputer-view.alt": "Product visual reserved for the Joya Fleet Skyputer integration interface"
      },
      "images": {}
    },
    {
      "id": "communications",
      "visible": true,
      "fields": {
        "label": " CONNECTED COMMUNICATION WORKFLOWS",
        "heading": "Support selected operational and crew communication through configured channels.",
        "body": "Configure SMS or Email channels for selected notifications where an approved provider and implementation are available."
      },
      "images": {}
    },
    {
      "id": "weather-services",
      "visible": true,
      "fields": {
        "label": " CUSTOM WEATHER INTEGRATION",
        "heading": "Assess selected weather-system connections around operational requirements.",
        "body": "Weather-system integration is evaluated separately based on the selected provider, interface access, required information and agreed implementation scope.",
        "weatherContextCards.1.title": "Planning Requirement",
        "weatherContextCards.1.text": "Identify the weather information required by the documented planning workflow.",
        "weatherContextCards.2.title": "Provider Assessment",
        "weatherContextCards.2.text": "Review the selected provider, available interface and access requirements.",
        "weatherContextCards.3.title": "Information Scope",
        "weatherContextCards.3.text": "Define the weather information and operational records involved in the connection.",
        "weatherContextCards.4.title": "Tailored Implementation",
        "weatherContextCards.4.text": "Configure the approved integration within an agreed technical and operational scope."
      },
      "images": {}
    },
    {
      "id": "accounting-integration",
      "visible": true,
      "fields": {
        "label": " CUSTOM BUSINESS INTEGRATION",
        "heading": "Support selected information exchange with approved accounting workflows.",
        "body": "Joya Fleet can assess tailored accounting integration requirements based on the selected system, available interface, approved data scope and airline process.",
        "body2": "Note: Accounting integration does not imply complete ERP replacement or automatic financial reconciliation.",
        "accountingAreas.1.title": "Defined Data Scope",
        "accountingAreas.1.text": "Confirm the relevant information required by the approved accounting workflow.",
        "accountingAreas.2.title": "Data Direction",
        "accountingAreas.2.text": "Define applicable information movement between Joya Fleet and the connected accounting environment.",
        "accountingAreas.3.title": "Operational Ownership",
        "accountingAreas.3.text": "Clarify system responsibilities, review points and accountable business processes.",
        "accountingAreas.4.title": "Tailored Implementation",
        "accountingAreas.4.text": "Configure the approved connection around the accounting system and airline requirement."
      },
      "images": {}
    },
    {
      "id": "integration-visibility-and-operational-control",
      "visible": true,
      "fields": {
        "label": " CONNECTED WITH OPERATIONAL CONTROL",
        "heading": "Keep relevant integration activity visible to authorized teams.",
        "body": "Configured integrations may expose relevant activity and implementation records depending on the connected service and agreed technical scope.",
        "text": "Available visibility and handling behavior depend on the individual connector and approved implementation scope.",
        "controlCards.1.title": "Configuration Context",
        "controlCards.1.text": "Review relevant integration configuration information where provided by the implementation.",
        "controlCards.2.title": "Activity Records",
        "controlCards.2.text": "Maintain applicable integration activity records where supported by the configured connection.",
        "controlCards.3.title": "Authorized Review",
        "controlCards.3.text": "Make relevant implementation information available to authorized operational or technical users.",
        "controlCards.4.title": "Implementation-Specific Handling",
        "controlCards.4.text": "Define status, error and handling behavior according to the connected service and agreed scope."
      },
      "images": {}
    },
    {
      "id": "controlled-access-and-configuration",
      "visible": true,
      "fields": {
        "label": " SECURITY & ACCESS GOVERNANCE",
        "heading": "Keep integration access aligned with operational and administrative roles.",
        "body": "Joya Fleet supports configurable users, groups and permissions for relevant products and integration responsibilities.",
        "accessCards.1.title": "Authorized Configuration",
        "accessCards.1.text": "Limit relevant integration settings and administrative responsibilities to authorized users.",
        "accessCards.2.title": "Role-Based Access",
        "accessCards.2.text": "Organize access through configured user groups and operational permissions.",
        "accessCards.3.title": "Operational Accountability",
        "accessCards.3.text": "Maintain relevant activity and configuration context for authorized review."
      },
      "images": {}
    },
    {
      "id": "tailored-integration-development",
      "visible": true,
      "fields": {
        "label": " TAILORED SYSTEM ENGINEERING",
        "heading": "Evaluate additional connections around specific airline requirements.",
        "body": "When an airline requires a connection beyond the currently defined integration options, the Joya Fleet team can evaluate the operational need, technical interface and implementation scope.",
        "label2": "STAGE ",
        "link": "Discuss a Custom Integration",
        "body2": "Additional integration availability depends on technical feasibility, third-party access and approved project scope.",
        "customDevCards.1.title": "Operational Discovery",
        "customDevCards.1.text": "Understand the workflow, connected teams and information requirements.",
        "customDevCards.2.title": "Technical Assessment",
        "customDevCards.2.text": "Review available interfaces, documentation, responsibilities and implementation constraints.",
        "customDevCards.3.title": "Scoped Development",
        "customDevCards.3.text": "Define and implement the approved integration requirement within an agreed scope.",
        "customDevCards.4.title": "Validation & Support",
        "customDevCards.4.text": "Validate applicable workflows and support the integration after implementation."
      },
      "images": {}
    },
    {
      "id": "regional-expertise-international-direction",
      "visible": true,
      "fields": {
        "label": " DIRECT REGIONAL EXPERTISE",
        "heading": "Developed with direct experience in the Iranian aviation environment.",
        "body": "Joya Fleet is developed in Iran, with direct regional support and experience evaluating and configuring selected Iranian aviation workflows.",
        "body2": "Additional regional and international integration requirements can be evaluated against available interfaces and documented airline needs.",
        "regionalCards.1.title": "Direct Support in Iran",
        "regionalCards.1.text": "Work directly with a product and technical team familiar with the local operating environment.",
        "regionalCards.2.title": "CAO IRI Workflow Experience",
        "regionalCards.2.text": "Evaluate and configure selected CAO IRI-related workflows within an agreed implementation scope.",
        "regionalCards.3.title": "International Extensibility",
        "regionalCards.3.text": "Evaluate future integration requirements around supported technical interfaces and approved airline needs."
      },
      "images": {}
    },
    {
      "id": "connected-across-the-platform",
      "visible": true,
      "fields": {
        "label": " INTEGRATIONS ACROSS OPERATIONS",
        "heading": "Connect selected external workflows with the products modules that use the information.",
        "body": "Relevant connected information can support applicable products workflows. Configured integration options can contribute relevant information to planning, operations, crew communication, fleet workflows and reporting.",
        "label2": "MODULE 0",
        "label3": "EXPLORE MODULE",
        "connectedModules.1.title": "Flight Scheduling",
        "connectedModules.1.text": "Use relevant connected information within applicable planning workflows.",
        "connectedModules.2.title": "Operations & Dispatch",
        "connectedModules.2.text": "Support selected operational information exchange, communication and connected records.",
        "connectedModules.3.title": "Crew Management & FTL",
        "connectedModules.3.text": "Extend selected crew communication through configured SMS and Email channels.",
        "connectedModules.4.title": "Fleet & Maintenance Planning",
        "connectedModules.4.text": "Keep applicable connected operational information available within fleet workflows.",
        "connectedModules.5.title": "Reporting & Analytics",
        "connectedModules.5.text": "Use relevant connected products information within configurable reporting workflows."
      },
      "images": {}
    },
    {
      "id": "product-visual",
      "visible": true,
      "fields": {
        "label": " SEE CONNECTED WORKFLOWS IN CONTEXT",
        "heading": "One integration workspace configured around documented airline requirements.",
        "body": "Review configured add-ons, communication channels and custom integration context within a controlled workspace.",
        "label2": "Joya Fleet Operational Connector Engine",
        "label3": "SECURE HTTPS / TLS 1.3"
      },
      "images": {}
    },
    {
      "id": "integrations-cta-section",
      "visible": true,
      "fields": {
        "label": " ENTERPRISE INTEGRATION ARCHITECTURE",
        "heading": "Connect Joya Fleet with the workflows your airline depends on.",
        "body": "Discuss configurable integrations, regional aviation requirements and tailored connections around your operational environment.",
        "link": "Request a Demo",
        "body2": "Configurable add-ons • Tailored implementation • Technical support under an agreed plan"
      },
      "images": {}
    }
  ],
};
