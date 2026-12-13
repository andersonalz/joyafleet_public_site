import type { ContentDocument } from '../site-contract';
import { SCHEDULING_WORKFLOW_COPY } from '../workflow-copy';
import { PRODUCT_METADATA } from '../../lib/products';

export const PRODUCT_CONTENT: ContentDocument = {
  ...PRODUCT_METADATA['flight-scheduling'],
  sections: [
    {
      "id": "hero",
      "visible": true,
      "fields": {
        "link": "Products",
        "label": "Flight Scheduling",
        "heading": "Flight Scheduling Software",
        "body": "From Planning to Operations",
        "body2": "Create and manage recurring and ad-hoc flight schedules with aircraft context, route information, airport details and operational visibility.",
        "body3": "Give your planning teams a structured workflow to create, review, update and publish schedules into daily flight operations.",
        "link2": "Request a Scheduling Demo",
        "link3": "Explore Products ",
        "label2": "JOYA",
        "label3": " SCHED ",
        "label4": "OPS",
        "label5": "CREW",
        "label6": "REPORTS",
        "label7": "DD",
        "label8": "NOW 10:24",
        "text": "SIH → DXB",
        "text2": "EP-SIH",
        "text3": "THR → DXB",
        "label9": "13 Aug 2025",
        "label10": "06:30 – 10:15",
        "label11": "Scheduled",
        "label12": "52 flights",
        "label13": " Scheduled ",
        "label14": " Draft ",
        "label15": " Conflict",
        "button": "New Schedule"
      },
      "images": {
        "flight-scheduling-interface": {
          "src": "/images/flight-scheduling-interface.png",
          "alt": "Joya Fleet flight scheduling dashboard",
          "width": 1920,
          "height": 909
        }
      }
    },
    {
      "id": "schedule-deep-dive",
      "visible": true,
      "fields": {
        "label": "A CLEARER PLANNING ENVIRONMENT",
        "heading": "Manage complex flight schedules with connected operational context.",
        "body": "Flight schedules change frequently due to aircraft availability, operational requirements, airport constraints and timing considerations. JoyaFleet keeps planning information structured and connected.",
        "subheading": "One Shared Schedule",
        "body2": "Manage recurring and ad-hoc flight activity through one structured scheduling environment.",
        "subheading2": "Controlled Schedule Changes",
        "body3": "Update planned flights through controlled workflows while keeping schedule information visible.",
        "subheading3": "Connected Handover",
        "body4": "Move approved schedules into operational workflows without losing important planning context."
      },
      "images": {}
    },
    {
      "id": "schedule-the-way-your-airline-operates",
      "visible": true,
      "fields": {
        "label": "FLEXIBLE FLIGHT PLANNING",
        "heading": "Create and manage flight schedules from one connected workspace.",
        "body": "JoyaFleet supports structured flight scheduling across operating days, date ranges, rotations, aircraft assignments, routes and airport information.",
        "text": "`n`n          ",
        "text2": "`n        ",
        "capabilities.1.title": "The integrated solution for large scale scheduling",
        "capabilities.1.description": "We have designed the SCHED module with airlines in mind. SCHED helps to streamline the complex process of planning and managing airline schedules.",
        "capabilities.1.points.1": "Airline-focused scheduling",
        "capabilities.1.points.2": "Connected planning workspace",
        "capabilities.1.points.3": "Large-scale schedule management",
        "capabilities.1.points.4": "Operational consistency",
        "capabilities.2.title": "Simple Schedule Controls",
        "capabilities.2.description": "Manage schedules with simple controls for selecting, deleting, adding, updating and multi-selecting schedule items in one clear workspace.",
        "capabilities.2.points.1": "Simple schedule selection",
        "capabilities.2.points.2": "Add schedule items",
        "capabilities.2.points.3": "Update schedule details",
        "capabilities.2.points.4": "Delete and multi-select",
        "capabilities.3.title": "Import Export",
        "capabilities.3.description": "Import and export schedules from and to SSIM and XLS files. When changes are made to a previously uploaded schedule, the new upload replaces the existing schedule information.",
        "capabilities.3.points.1": "SSIM imports",
        "capabilities.3.points.2": "XLS imports",
        "capabilities.3.points.3": "Schedule exports",
        "capabilities.3.points.4": "Replacement updates",
        "capabilities.4.title": "Publishing flights",
        "capabilities.4.description": "Publish approved schedule versions into operational flights when the planning review is complete, keeping schedule changes controlled and visible to operations teams.",
        "capabilities.4.points.1": "Approved schedule versions",
        "capabilities.4.points.2": "Controlled publishing",
        "capabilities.4.points.3": "Operational flight creation",
        "capabilities.4.points.4": "Visible schedule changes"
      },
      "images": {}
    },
    {
      "id": "manage-change-at-scale",
      "visible": true,
      "fields": {
        "label": "BUILT FOR OPERATIONAL CHANGE",
        "heading": "Manage schedule updates efficiently as operations change.",
        "body": "Planning teams can review and update selected scheduled flights through structured workflows designed to reduce repetitive schedule administration.",
        "label2": "BULK SCHEDULE WORKFLOW",
        "label3": "Selected Schedule Records",
        "label4": "Manual Fragmented Updates",
        "text": "Update Flight 1",
        "text2": "Update Flight 2",
        "text3": "Update Flight 3",
        "label5": "JoyaFleet Bulk Change Workflow",
        "text4": "Selected Schedule Records Updated Through One Controlled Workflow",
        "label6": "Structured bulk schedule updates",
        "label7": "Bulk tools are designed to reduce repetitive schedule administration while keeping changes visible and controlled.",
        "bulkProcessItems.1.title": "Create in Bulk",
        "bulkProcessItems.1.text": "Build multiple scheduled flights across selected periods and operating patterns.",
        "bulkProcessItems.2.title": "Update in Bulk",
        "bulkProcessItems.2.text": "Apply relevant schedule changes across multiple selected flights through controlled planning workflows.",
        "bulkProcessItems.3.title": "Review and Remove",
        "bulkProcessItems.3.text": "Filter, review and remove selected schedule records when operational plans change."
      },
      "images": {}
    },
    {
      "id": "draft-review-and-publish",
      "visible": true,
      "fields": {
        "label": "CONTROLLED SCHEDULE WORKFLOWS",
        "heading": "Plan first. Review clearly. Publish with operational context.",
        "body": "JoyaFleet separates schedule preparation from published operational activity, helping teams review planned flights before they become part of the operational workflow.",
        "body2": "Relevant planning information continues into the operational workflow so approved flight context remains connected across planning and operations.",
        "workflowStages.1.title": "Draft",
        "workflowStages.1.text": "Prepare and update scheduled flying activity before it becomes part of the active operational plan.",
        "workflowStages.2.title": "Review",
        "workflowStages.2.text": "Validate required schedule information and review planned flights before publication.",
        "workflowStages.3.title": "Publish",
        "workflowStages.3.text": "Turn approved scheduled flights into connected operational trips for the next stage of airline activity."
      },
      "images": {}
    },
    {
      "id": "workflow",
      "visible": true,
      "fields": {
        ...SCHEDULING_WORKFLOW_COPY,
        "connectedStages.1.title": "Schedule",
        "connectedStages.1.text": "Create and publish the planned flying program.",
        "connectedStages.2.title": "Trip",
        "connectedStages.2.text": "Continue with connected operational flight information.",
        "connectedStages.3.title": "Aircraft & Crew",
        "connectedStages.3.text": "Coordinate fleet availability and crew requirements.",
        "connectedStages.4.title": "Dispatch & Execution",
        "connectedStages.4.text": "Support operational checks, flight activity and journey records.",
        "connectedStages.5.title": "Reporting",
        "connectedStages.5.text": "Use completed operational information in configurable reports."
      },
      "images": {}
    },
    {
      "id": "planning-visibility",
      "visible": true,
      "fields": {
        "label": "CLEARER SCHEDULE VISIBILITY",
        "heading": "Maintain visibility across planned flight activity.",
        "body": "Review schedules through operational filters and maintain visibility into planned activities and schedule changes.",
        "visibilityCards.1.title": "Date-Based Planning",
        "visibilityCards.1.text": "Review scheduled activity across relevant operational periods.",
        "visibilityCards.2.title": "Aircraft Visibility",
        "visibilityCards.2.text": "Filter schedules around selected aircraft and planned assignments.",
        "visibilityCards.3.title": "Airport Visibility",
        "visibilityCards.3.text": "Review flying activity connected to selected departure and destination airports.",
        "visibilityCards.4.title": "Schedule History",
        "visibilityCards.4.text": "Maintain a record of relevant schedule changes for clearer operational traceability."
      },
      "images": {}
    },
    {
      "id": "built-around-your-planning-process",
      "visible": true,
      "fields": {
        "label": "CONFIGURED FOR YOUR OPERATION",
        "heading": "Configure scheduling workflows around your operational requirements.",
        "body": "JoyaFleet can be configured around operational structures, user responsibilities, reporting requirements and documented integration needs.",
        "label2": "0",
        "link": "Discuss Your Scheduling Requirements",
        "configurationPoints.1.title": "Operational Configuration",
        "configurationPoints.1.text": "Configure relevant schedule settings around the requirements of the airline operation.",
        "configurationPoints.2.title": "Role-Based Access",
        "configurationPoints.2.text": "Organize planning access and responsibilities around users, teams and permission groups.",
        "configurationPoints.3.title": "Connected Reporting",
        "configurationPoints.3.text": "Use scheduled and operational information in configurable reports and export workflows.",
        "configurationPoints.4.title": "Tailored Integration Requirements",
        "configurationPoints.4.text": "Evaluate additional data connections around specific airline planning requirements."
      },
      "images": {}
    },
    {
      "id": "product-visual",
      "visible": true,
      "fields": {
        "label": "SEE THE SCHEDULE IN CONTEXT",
        "heading": "A clearer view of planned flying activity.",
        "body": "Review recurring flights, ad-hoc activity, aircraft assignments and operational schedule information in one connected planning environment.",
        "label2": "JoyaFleet",
        "visual-recurring.title": "Recurring Schedule Planning View",
        "visual-recurring.description": "Recurring schedules across selected dates, operating days, rotations, aircraft assignments and route information.",
        "visual-recurring.alt": "Product visual reserved for the JoyaFleet recurring flight schedule planner interface",
        "visual-adhoc.title": "Schedule Selection Controls View",
        "visual-adhoc.description": "Select flights through date, day, state, aircraft, route and tag filters.",
        "visual-adhoc.alt": "Joya Fleet select flights dialog",
        "visual-timezone.title": "Schedule Import & Export View",
        "visual-timezone.description": "Export schedule options with source selection, date-range filtering and XLSX download controls.",
        "visual-timezone.alt": "Joya Fleet schedule export dialog",
        "visual-classification.title": "Publish Schedule Flights View",
        "visual-classification.description": "Select draft flights, set trip type and publish approved flights into the operational schedule.",
        "visual-classification.alt": "Joya Fleet publish schedule flights dialog",
        "visual-workspace.title": "JoyaFleet Flight Scheduling Workspace",
        "visual-workspace.description": "A scheduling workspace for recurring and ad-hoc flights, aircraft context, route information and draft or published schedules.",
        "visual-workspace.alt": "Joya Fleet flight scheduling workspace"
      },
      "images": {
        "visual-recurring": {
          "src": "/images/recurring-schedule-interface.png",
          "alt": "Product visual reserved for the JoyaFleet recurring flight schedule planner interface",
          "width": 1920,
          "height": 909
        },
        "visual-adhoc": {
          "src": "/images/schedule-selection-interface.png",
          "alt": "Joya Fleet select flights dialog",
          "width": 1919,
          "height": 906
        },
        "visual-timezone": {
          "src": "/images/schedule-import-export-interface.png",
          "alt": "Joya Fleet schedule export dialog",
          "width": 1920,
          "height": 906
        },
        "visual-classification": {
          "src": "/images/schedule-publishing-interface.png",
          "alt": "Joya Fleet publish schedule flights dialog",
          "width": 1919,
          "height": 909
        },
        "visual-workspace": {
          "src": "/images/scheduling-workspace-interface.png",
          "alt": "Joya Fleet flight scheduling workspace",
          "width": 1917,
          "height": 908
        }
      }
    },
    {
      "id": "flight-scheduling-cta-section",
      "visible": true,
      "fields": {
        "label": " CONNECTED FLIGHT SCHEDULING",
        "heading": "Improve your flight scheduling workflow.",
        "body": "See how JoyaFleet can support recurring schedules, ad-hoc planning, schedule updates and connected flight operations.",
        "link": "Request a Demo",
        "body2": "Cloud deployment • Migration assessment • Role-based training • Support under an agreed plan"
      },
      "images": {}
    }
  ],
};
