import type { ContentDocument } from '../site-contract';
import { PRODUCT_METADATA } from '../../lib/products';

export const PRODUCT_CONTENT: ContentDocument = {
  ...PRODUCT_METADATA['fleet-maintenance'],
  sections: [
    {
      "id": "hero",
      "visible": true,
      "fields": {
        "link": "Products",
        "label": "Fleet & Maintenance Planning",
        "label2": " FLEET & MAINTENANCE PLANNING",
        "heading": "Keep the fleet visible.",
        "heading2": "Keep maintenance connected to operations.",
        "body": "Maintain operational aircraft information, availability, scheduled maintenance, AOG periods and supporting records within connected airline products.",
        "body2": "Joya Fleet helps planning, operations and fleet teams understand how aircraft status and maintenance activity affect the flying program.",
        "link2": "Request a Demo",
        "link3": "Explore Products"
      },
      "images": {}
    },
    {
      "id": "the-fleet-planning-challenge",
      "visible": true,
      "fields": {
        "label": " ONE CONNECTED FLEET PICTURE",
        "heading": "Aircraft availability depends on more than the flight schedule.",
        "body": "Operational status, planned flying, scheduled maintenance and AOG periods all contribute to fleet-planning context.",
        "body2": "Joya Fleet keeps relevant aircraft and maintenance information connected so planning teams can work with clearer operational context.",
        "challengeCards.1.title": "Connected Aircraft Information",
        "challengeCards.1.text": "Keep operational aircraft data, home-base information, status and relevant planning settings within one structured fleet record.",
        "challengeCards.2.title": "Availability in Context",
        "challengeCards.2.text": "Review relevant planned flights, aircraft status, scheduled maintenance and AOG periods when coordinating fleet use.",
        "challengeCards.3.title": "Maintenance Visible to Operations",
        "challengeCards.3.text": "Keep scheduled maintenance and AOG periods visible alongside operational planning."
      },
      "images": {}
    },
    {
      "id": "operational-aircraft-profiles",
      "visible": true,
      "fields": {
        "label": " AIRCRAFT OPERATIONAL PROFILES",
        "heading": "Maintain the information that supports daily fleet planning.",
        "body": "Keep aircraft identity, type, home-base information, operational settings and supporting reference data connected within structured aircraft profiles.",
        "label2": "CAPABILITY 0",
        "text": "Support structured aircraft record parameters",
        "label3": "AIRCRAFT PROFILE CONTEXT",
        "capabilities.1.title": "Aircraft Identity & Structure",
        "capabilities.1.description": "Maintain relevant aircraft identity, type, home-base and fleet information within one operational profile.",
        "capabilities.1.points.1": "Registration information",
        "capabilities.1.points.2": "Aircraft type",
        "capabilities.1.points.3": "Serial number",
        "capabilities.1.points.4": "Primary home base",
        "capabilities.2.title": "Operational Aircraft Information",
        "capabilities.2.description": "Maintain selected aircraft characteristics and operational reference information within the aircraft profile.",
        "capabilities.2.points.1": "Operational characteristics",
        "capabilities.2.points.2": "Configured aircraft information",
        "capabilities.2.points.3": "Supporting reference data",
        "capabilities.2.points.4": "Fleet classification",
        "capabilities.3.title": "Aircraft Planning Context",
        "capabilities.3.description": "Keep relevant aircraft information available for scheduling and operational coordination.",
        "capabilities.3.points.1": "Aircraft availability context",
        "capabilities.3.points.2": "Operational status",
        "capabilities.3.points.3": "Schedule relationships",
        "capabilities.3.points.4": "Supporting aircraft records",
        "capabilities.4.title": "Operational Defaults",
        "capabilities.4.description": "Configure selected aircraft planning defaults around documented airline procedures.",
        "capabilities.4.points.1": "Default crew context",
        "capabilities.4.points.2": "Flight-rule settings",
        "capabilities.4.points.3": "Ground-time settings",
        "capabilities.4.points.4": "Operational configuration"
      },
      "images": {}
    },
    {
      "id": "aircraft-availability-in-context",
      "visible": true,
      "fields": {
        "label": " OPERATIONAL AVAILABILITY",
        "heading": "Plan with a clearer view of where each aircraft fits.",
        "body": "Review relevant aircraft status, planned flights, scheduled maintenance and home-base context during fleet planning.",
        "label2": "PARAMETER 0",
        "label3": "Operational Disclaimer",
        "text": "Connected availability context supports more informed planning but does not guarantee aircraft availability or operational approval.",
        "availabilityCards.1.title": "Aircraft Status",
        "availabilityCards.1.text": "Keep relevant operational aircraft status visible during planning.",
        "availabilityCards.2.title": "Planned Flight Activity",
        "availabilityCards.2.text": "Review planned flights connected to the selected aircraft.",
        "availabilityCards.3.title": "Maintenance Context",
        "availabilityCards.3.text": "Review scheduled maintenance and AOG periods alongside the flying program.",
        "availabilityCards.4.title": "Home-Base Context",
        "availabilityCards.4.text": "Keep relevant home-base information available during fleet coordination."
      },
      "images": {}
    },
    {
      "id": "maintenance-planning-alongside-operations",
      "visible": true,
      "fields": {
        "label": " CONNECTED MAINTENANCE PLANNING",
        "heading": "Keep planned maintenance visible beside the flying program.",
        "body": "Record scheduled maintenance activity, maintenance periods, work-order information and relevant operational context within the connected fleet environment.",
        "label2": "MAINTENANCE PLANNING CONTEXT",
        "text": "Phase ",
        "maintenanceCapabilities.1.title": "Scheduled Maintenance Activity",
        "maintenanceCapabilities.1.description": "Record and review planned maintenance periods connected to the affected aircraft.",
        "maintenanceCapabilities.2.title": "Work Orders",
        "maintenanceCapabilities.2.description": "Maintain work-order status, notes and supporting records within the maintenance-planning workflow.",
        "maintenanceCapabilities.3.title": "Maintenance Context",
        "maintenanceCapabilities.3.description": "Keep relevant maintenance location and planning information connected to the activity when configured.",
        "maintenanceCapabilities.4.title": "Notes and Attachments",
        "maintenanceCapabilities.4.description": "Maintain relevant notes, tags and attachments alongside the maintenance record."
      },
      "images": {}
    },
    {
      "id": "aog-visibility",
      "visible": true,
      "fields": {
        "label": " AIRCRAFT-ON-GROUND CONTEXT",
        "heading": "Keep AOG periods visible where operational decisions are made.",
        "body": "Record relevant aircraft-on-ground periods and make them visible within connected fleet and operational planning workflows.",
        "label2": "AOG IMPACT 0",
        "label3": "Operational Notice",
        "text": "AOG visibility supports operational coordination but does not guarantee prevention, recovery time or maintenance completion.",
        "aogItems.1.title": "Aircraft Impact",
        "aogItems.1.text": "Connect the AOG period to the relevant aircraft and operational planning context.",
        "aogItems.2.title": "Time Visibility",
        "aogItems.2.text": "Maintain relevant start and end information for the aircraft-on-ground period.",
        "aogItems.3.title": "Operational Awareness",
        "aogItems.3.text": "Keep relevant AOG information available to planning and operations teams."
      },
      "images": {}
    },
    {
      "id": "maintenance-status-and-limit-context",
      "visible": true,
      "fields": {
        "label": " MAINTENANCE PLANNING STATUS",
        "heading": "Keep maintenance-planning status and relationships visible.",
        "body": "Maintain maintenance-planning status, aircraft relationships and supporting records within connected operational workflows.",
        "label2": "TRACKING 0",
        "limitCards.1.title": "Planning Status",
        "limitCards.1.text": "Review relevant planned, open and completed maintenance activity.",
        "limitCards.2.title": "Aircraft Relationship",
        "limitCards.2.text": "Keep maintenance activity connected to the affected aircraft.",
        "limitCards.3.title": "Schedule Context",
        "limitCards.3.text": "Review how scheduled maintenance periods relate to planned flying activity.",
        "limitCards.4.title": "Supporting Records",
        "limitCards.4.text": "Keep relevant work orders, notes and attachments available within the planning record."
      },
      "images": {}
    },
    {
      "id": "connected-to-flight-planning",
      "visible": true,
      "fields": {
        "label": " CONNECTED TO THE FLYING PROGRAM",
        "heading": "Aircraft information stays connected as plans become operations.",
        "body": "Relevant aircraft status, availability, operational defaults and maintenance activity remain connected to flight scheduling and daily operational workflows.",
        "label2": "STAGE ",
        "label3": "Explore Flight Scheduling",
        "workflowStages.1.title": "Aircraft Profile",
        "workflowStages.1.text": "Maintain relevant operational aircraft information and configured defaults.",
        "workflowStages.2.title": "Availability Context",
        "workflowStages.2.text": "Review relevant flight, status and scheduled maintenance information.",
        "workflowStages.3.title": "Flight Scheduling",
        "workflowStages.3.text": "Coordinate planned flying activity around available operational context.",
        "workflowStages.4.title": "Maintenance Activity",
        "workflowStages.4.text": "Keep scheduled maintenance and AOG periods visible alongside planning.",
        "workflowStages.5.title": "Operations & Reporting",
        "workflowStages.5.text": "Use connected aircraft and operational information in daily workflows and configurable reports."
      },
      "images": {}
    },
    {
      "id": "fleet-visibility-for-different-roles",
      "visible": true,
      "fields": {
        "label": " ONE FLEET. DIFFERENT RESPONSIBILITIES.",
        "heading": "Give each team access to the aircraft information relevant to its work.",
        "body": "Joya Fleet supports configurable fleet visibility across executive, planning, operations and maintenance responsibilities.",
        "label2": "ROLE FOCUS",
        "label3": "KEY OPERATIONAL AREAS",
        "roleCards.1.title": "Executive Management",
        "roleCards.1.description": "Maintain clearer oversight of fleet structure, operational status and relevant reporting information.",
        "roleCards.2.title": "Flight Planning",
        "roleCards.2.description": "Review aircraft information, operational defaults and availability context during schedule planning.",
        "roleCards.3.title": "Operations & Dispatch",
        "roleCards.3.description": "Keep relevant aircraft status, operational information and maintenance activity connected to daily flight operations.",
        "roleCards.4.title": "Maintenance Planning",
        "roleCards.4.description": "Maintain scheduled maintenance activity, AOG periods, work-order information and supporting records."
      },
      "images": {}
    },
    {
      "id": "connected-across-the-platform",
      "visible": true,
      "fields": {
        "label": " CONNECTED TO DAILY OPERATIONS",
        "heading": "Fleet information supports planning, crew coordination, operations and reporting.",
        "body": "Aircraft profiles and maintenance activity remain connected to the wider operational lifecycle.",
        "label2": "View module",
        "connectedModules.1.title": "Flight Scheduling",
        "connectedModules.1.text": "Use relevant aircraft availability and operational information during schedule planning.",
        "connectedModules.2.title": "Operations & Dispatch",
        "connectedModules.2.text": "Keep aircraft information connected to trip preparation and flight execution records.",
        "connectedModules.3.title": "Crew Management & FTL",
        "connectedModules.3.text": "Coordinate relevant aircraft-type and crew-requirement context during planning.",
        "connectedModules.4.title": "Reporting & Analytics",
        "connectedModules.4.text": "Use relevant aircraft, flight and maintenance information in configurable reports.",
        "connectedModules.5.title": "Integrations",
        "connectedModules.5.text": "Extend selected workflows through configured add-ons and separately assessed connections."
      },
      "images": {}
    },
    {
      "id": "configured-around-your-fleet",
      "visible": true,
      "fields": {
        "label": " CONFIGURED FOR YOUR AIRLINE",
        "heading": "Support the fleet structure and operational settings your airline requires.",
        "body": "Configure relevant aircraft information, planning settings, access responsibilities and reporting needs, while assessing integrations against documented requirements.",
        "label2": "MODULE 0",
        "link": "Discuss Your Fleet Requirements",
        "customizationCards.1.title": "Aircraft Configuration",
        "customizationCards.1.text": "Maintain relevant aircraft operational settings and default requirements around airline needs.",
        "customizationCards.2.title": "Fleet Structure",
        "customizationCards.2.text": "Organize aircraft information around fleet, type and operational relationships.",
        "customizationCards.3.title": "Role-Based Access",
        "customizationCards.3.text": "Configure relevant fleet and maintenance access through users, groups and permissions.",
        "customizationCards.4.title": "Reporting & Integration Needs",
        "customizationCards.4.text": "Build relevant outputs and evaluate additional connections around specific fleet requirements."
      },
      "images": {}
    },
    {
      "id": "product-visual",
      "visible": true,
      "fields": {
        "label": " SEE THE FLEET IN CONTEXT",
        "heading": "One connected workspace for aircraft information, availability and maintenance planning.",
        "body": "Review aircraft profiles, operational status, planned activity, maintenance periods and supporting records within one connected fleet-planning workspace.",
        "label2": "FLEET & MAINTENANCE PLANNING",
        "visual-identity.title": "Aircraft Identity & Structure",
        "visual-identity.description": "Aircraft identity, type, registration and home-base information within a structured operational profile.",
        "visual-identity.alt": "Product visual reserved for the Joya Fleet aircraft profiles and fleet structure interface",
        "visual-capacity.title": "Operational Aircraft Information",
        "visual-capacity.description": "Selected aircraft characteristics and supporting reference information for fleet planning.",
        "visual-capacity.alt": "Product visual reserved for the Joya Fleet operational aircraft information interface",
        "visual-performance.title": "Aircraft Planning Context",
        "visual-performance.description": "Aircraft status, planned activity and supporting records available during operational coordination.",
        "visual-performance.alt": "Product visual reserved for the Joya Fleet aircraft planning context interface",
        "visual-defaults.title": "Aircraft Operational Defaults",
        "visual-defaults.description": "Selected planning defaults and operational settings configured around documented airline procedures.",
        "visual-defaults.alt": "Product visual reserved for the Joya Fleet aircraft operational defaults interface",
        "visual-workspace.title": "Fleet & Maintenance Planning Workspace",
        "visual-workspace.description": "Aircraft profiles, status, planned flights, scheduled maintenance, AOG periods and work-order information in one connected workspace.",
        "visual-workspace.alt": "Product visual reserved for the Joya Fleet fleet and maintenance planning workspace interface"
      },
      "images": {
        "visual-workspace": {
          "src": "/images/fleet-maintenance-interface.png",
          "alt": "Product visual reserved for the Joya Fleet fleet and maintenance planning workspace interface",
          "width": 1920,
          "height": 902
        }
      }
    },
    {
      "id": "fleet-maintenance-cta-section",
      "visible": true,
      "fields": {
        "label": " CONNECTED AIRLINE FLEET OPERATIONS",
        "heading": "Keep fleet information connected to the operational plan.",
        "body": "See how Joya Fleet can support aircraft visibility, operational planning, scheduled maintenance activity and connected fleet records.",
        "link": "Request a Demo",
        "body2": "Cloud deployment • Migration assessment • Role-based training • Support under an agreed plan"
      },
      "images": {}
    }
  ],
};
