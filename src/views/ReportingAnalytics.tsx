/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { visualField, visualImage, visualImageCopy } from '../content/visual-binding';
import { productUi } from '../content/product-ui';
import { Fragment, type ReactNode as ProductBlock } from 'react';
import { PRODUCT_CONTENT as productContent } from '../content/product-pages/reporting-analytics';
import { productVisuals, productText } from '../content/product-copy';
import type { ContentDocument } from '../content/site-contract';
import React from 'react';
import Image from 'next/image';
import Link from '../components/RouterLink';
import { ProductHero } from '../components/ProductHero';
import {
  BarChart3,

  ArrowRight,
  FileText,
  SlidersHorizontal,
  Layers,
  FileSpreadsheet,
  Globe,
  Users,
  Settings,
  Activity,
  Calendar,
  Lock,
  Sparkles,
  Radio,
  Download,
  Filter
} from 'lucide-react';

interface ProductVisual {
  id: string;
  title: string;
  description: string;
  aspectRatio: "16:9" | "16:10";
  alt: string;
  imageUrl?: string;
  width?: number;
  height?: number;
}

interface ProductVisualFrameProps {
  binding?: ReturnType<typeof visualImage>;
  locale?: 'en' | 'fa';
  id: string;
  title: string;
  description: string;
  aspectRatio: "16:9" | "16:10";
  alt: string;
  imageUrl?: string;
  width?: number;
  height?: number;
  children?: React.ReactNode;
}

export function ProductVisualFrame({
  binding,
  id,
  title,
  description,
  aspectRatio,
  alt,
  imageUrl,
  width,
  height,
  children,
  locale = 'en',
}: ProductVisualFrameProps) {
  const ui = (value: string) => productUi(value, locale);
  const aspectClass = aspectRatio === "16:9" ? "aspect-[16/9]" : "aspect-[16/10]";

  if (imageUrl?.startsWith('/')) {
    return (
      <Image
        {...binding}
        id={id}
        src={imageUrl}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 1024px) calc(100vw - 4rem), 58vw"
        className={`w-full h-auto object-cover rounded-xl border border-[#1267E5]/20 shadow-md ${aspectClass}`}
      />
    );
  }

  if (imageUrl) {
    return (
      <img
        {...binding}
        id={id}
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-auto object-cover rounded-xl border border-[#1267E5]/20 shadow-md ${aspectClass}`}
      />
    );
  }

  return (
    <div
      id={id}
      {...binding}
      data-visual-kind={binding ? "image" : undefined}
      role="img"
      aria-label={alt}
      className={`relative w-full overflow-hidden rounded-xl border border-[#1267E5]/30 bg-gradient-to-br from-[#071B33] to-[#0A2240] p-6 flex flex-col justify-between text-white ${aspectClass}`}
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#1267E5]/15 rounded-full blur-3xl pointer-events-none" />
      
      <div className="z-10">
        <span className="text-[10px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-1 font-semibold">{ui("JOYA FLEET PRODUCT WORKSPACE")}</span>
        <h4 {...visualImageCopy(binding, 'title')} className="text-xs font-bold text-white tracking-wide uppercase font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8]" />
          {title}
        </h4>
      </div>

      <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
        <p {...visualImageCopy(binding, 'description')} className="text-[11px] text-gray-300 font-medium leading-relaxed max-w-sm">
          {description}
        </p>
        {children ? (
          children
        ) : (
          <div className="space-y-1.5 pt-2">
            <div className="h-1.5 w-11/12 bg-[#1267E5]/50 rounded" />
            <div className="h-1.5 w-8/12 bg-[#39BFF8]/40 rounded" />
          </div>
        )}
      </div>

      <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[10px] text-gray-400 font-mono z-10">
        <span className="flex items-center gap-1.5 text-[#39BFF8]">
          <span className="w-1 h-1 rounded-full bg-[#39BFF8] animate-pulse" />{ui("REPORTING WORKSPACE")}</span>
        <span className="text-gray-400">{ui("CONFIGURABLE REPORTING CONTEXT")}</span>
      </div>
    </div>
  );
}

interface ValueCard {
  title: string;
  text: string;
  icon: React.ReactNode;
}

interface CapabilityItem {
  title: string;
  description: string;
  labels: string[];
  businessValue: string;
  visual: ProductVisual;
}

interface WorkflowStage {
  step: string;
  title: string;
  text: string;
}

interface TemplateBlock {
  title: string;
  description: string;
  labels: string[];
}

interface OutputCard {
  title: string;
  description: string;
  labels: string[];
}

interface ConnectedModule {
  title: string;
  text: string;
  destination: string;
}

interface RoleCard {
  title: string;
  description: string;
  areas: string[];
}

const REPORTING_VISUALS: Record<string, ProductVisual> = {
  quickReports: {
    id: "quick-report-view",
    title: "Joya Fleet Quick Report View",
    description: "Access prepared report structures for recurring operational information and common reporting requirements.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the Joya Fleet quick reporting interface",
  },
  customReports: {
    id: "custom-report-builder",
    title: "Joya Fleet Custom Report Builder",
    description: "Build reports around selected information, configurable columns, relevant filters and reusable output requirements.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the Joya Fleet custom report builder interface",
  },
  reportTemplate: {
    id: "report-template-workspace",
    title: "Joya Fleet Report Template Workspace",
    description: "Maintain report structures, presentation settings and reusable layouts for operational reports that need consistent output.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the Joya Fleet report template interface",
  },
  reportingWorkspace: {
    id: "reporting-analytics-workspace",
    title: "Joya Fleet Reporting & Analytics Workspace",
    description: "One configurable workspace for report structure, filters, templates and outputs.",
    aspectRatio: "16:9",
    alt: "Product visual reserved for the Joya Fleet reporting and analytics workspace interface",
    imageUrl: "/images/reports-interface-1920.webp",
    width: 1920,
    height: 910
  }
};

function reportingCards(ui: (value: string) => string, visuals: typeof REPORTING_VISUALS) {
  const CHALLENGE_CARDS: ValueCard[] = [
    {
      title: ui("Connected Operational Information"),
      text: ui("Use relevant flight, crew, aircraft and operational information within structured reporting workflows."),
      icon: <Activity size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Reusable Report Structures"),
      text: ui("Save report configurations, filters and templates for repeated operational requirements."),
      icon: <Layers size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Flexible Output Formats"),
      text: ui("Prepare report information for PDF, Excel and CSV output according to the reporting requirement."),
      icon: <FileSpreadsheet size={20} className="text-[#1267E5]" />
    }
  ];

  const CAPABILITIES: CapabilityItem[] = [
    {
      title: ui("Quick Reports"),
      description: visuals.quickReports.description,
      labels: [ui("Prepared report structures"), ui("Reusable filters"), ui("Repeatable outputs"), ui("Operational exports")],
      businessValue: ui("Use consistent report structures for recurring operational review."),
      visual: visuals.quickReports
    },
    {
      title: ui("Custom Reports"),
      description: visuals.customReports.description,
      labels: [ui("Custom report workflow"), ui("Configurable columns"), ui("Configurable filters"), ui("Saved configurations")],
      businessValue: ui("Adapt report structure around the information required by a specific team or operational process."),
      visual: visuals.customReports
    }
  ];

  const WORKFLOW_STAGES: WorkflowStage[] = [
    {
      step: "01",
      title: ui("Choose Report Context"),
      text: ui("Start with the relevant operational information and reporting requirement.")
    },
    {
      step: "02",
      title: ui("Select Fields"),
      text: ui("Choose the information required for the report output.")
    },
    {
      step: "03",
      title: ui("Configure Columns"),
      text: ui("Organize selected information into the required report structure.")
    },
    {
      step: "04",
      title: ui("Apply Filters"),
      text: ui("Use relevant conditions to focus the report on the required operational records.")
    },
    {
      step: "05",
      title: ui("Preview & Export"),
      text: ui("Review the configured output before generating the required report format.")
    }
  ];

  const DYNAMIC_CARDS: ValueCard[] = [
    {
      title: ui("Configurable Column Selection"),
      text: ui("Choose and organize relevant information for the required report structure."),
      icon: <Layers size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Configurable Filters"),
      text: ui("Focus reports around selected operational conditions and relevant record criteria."),
      icon: <SlidersHorizontal size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Multiple Filter Conditions"),
      text: ui("Combine applicable conditions to create more specific operational report views."),
      icon: <Layers size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Reusable Configurations"),
      text: ui("Save relevant report structures for repeated operational requirements."),
      icon: <FileText size={20} className="text-[#1267E5]" />
    }
  ];

  const TEMPLATE_CAPABILITIES: ValueCard[] = [
    {
      title: ui("Reusable Layouts"),
      text: ui("Maintain repeatable report structures for recurring operational requirements."),
      icon: <Layers size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Saved Presets"),
      text: ui("Reuse configured report settings and selected output requirements."),
      icon: <SlidersHorizontal size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Branded Presentation"),
      text: ui("Configure relevant report headers, presentation elements and approved airline branding."),
      icon: <Settings size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Specialized Outputs"),
      text: ui("Support report layouts designed around specific operational information and review processes."),
      icon: <FileText size={20} className="text-[#1267E5]" />
    }
  ];

  const EDITING_BLOCKS: TemplateBlock[] = [
    {
      title: ui("Template Configuration"),
      description: ui("Configure supported report layout, content and presentation settings."),
      labels: [
        ui("Template content"),
        ui("Layout settings"),
        ui("Presentation structure"),
        ui("Output formatting")
      ]
    },
    {
      title: ui("Preview Before Use"),
      description: ui("Review the report structure before applying the configured template to an output."),
      labels: [
        ui("Template preview"),
        ui("Output review"),
        ui("Presentation check"),
        ui("Report structure")
      ]
    },
    {
      title: ui("Saved Layouts"),
      description: ui("Maintain reusable report layouts for recurring operational requirements."),
      labels: [
        ui("Reusable layouts"),
        ui("Saved configuration"),
        ui("Recurring reports"),
        ui("Output structure")
      ]
    },
    {
      title: ui("Controlled Updates"),
      description: ui("Update reusable template settings when reporting requirements change."),
      labels: [
        ui("Template updates"),
        ui("Layout changes"),
        ui("Configuration review"),
        ui("Reusable structure")
      ]
    }
  ];

  const OUTPUT_CARDS: OutputCard[] = [
    {
      title: ui("PDF Reports"),
      description: ui("Create structured report documents for review, distribution and operational record requirements."),
      labels: [ui("Report presentation"), ui("Branded layouts"), ui("Structured documents"), ui("Reusable templates")]
    },
    {
      title: ui("Excel Reports"),
      description: ui("Generate spreadsheet outputs, including configured structures for selected reporting requirements."),
      labels: [ui("Excel export"), ui("Custom Excel layouts"), ui("Structured data"), ui("Reusable output formats")]
    },
    {
      title: ui("CSV Exports"),
      description: ui("Export structured report data for compatible operational and administrative workflows."),
      labels: [ui("CSV output"), ui("Structured records"), ui("Data review"), ui("External workflows")]
    }
  ];

  const PROGRESS_ITEMS: ValueCard[] = [
    {
      title: ui("Review Configuration"),
      text: ui("Confirm the selected fields, filters, structure and output format before preparing the report."),
      icon: <Layers size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Prepare the Output"),
      text: ui("Generate the required report from the configured operational information."),
      icon: <FileText size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Reuse the Report Setup"),
      text: ui("Return to a saved configuration when the same reporting structure is required again."),
      icon: <Settings size={20} className="text-[#1267E5]" />
    }
  ];

  const SPECIALIZED_CARDS: ValueCard[] = [
    {
      title: ui("Operational Reports"),
      text: ui("Prepare structured reports around relevant flight and operational information."),
      icon: <FileText size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Crew & FTL Reports"),
      text: ui("Use relevant crew, duty and FTL information in structured report outputs."),
      icon: <Users size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Fleet & Maintenance Reports"),
      text: ui("Present relevant aircraft and maintenance information through configured report structures."),
      icon: <Layers size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Weekly Operational Layouts"),
      text: ui("Use configurable weekly layouts where operational review requires a time-based report presentation."),
      icon: <Calendar size={20} className="text-[#1267E5]" />
    }
  ];

  const PRESENTATION_CARDS: ValueCard[] = [
    {
      title: ui("English-First Product Interface"),
      text: ui("Maintain a consistent English-language application experience across operational teams."),
      icon: <Globe size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Configurable Report Layouts"),
      text: ui("Configure selected report structures, headers and presentation settings around documented requirements."),
      icon: <SlidersHorizontal size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Approved Branding Elements"),
      text: ui("Apply approved airline branding elements to selected report layouts where configured."),
      icon: <Settings size={20} className="text-[#1267E5]" />
    }
  ];

  const ROLE_CARDS: RoleCard[] = [
    {
      title: ui("Executive Management"),
      description: ui("Review relevant operational information through consistent, configurable management reports."),
      areas: [ui("Operational overview"), ui("Fleet information"), ui("Reusable reports")]
    },
    {
      title: ui("Operations & Dispatch"),
      description: ui("Prepare reports around trips, flight activity, operational records, delays, fuel and journey information."),
      areas: [ui("Flight operations"), ui("Journey records"), ui("Operational exports")]
    },
    {
      title: ui("Crew Planning"),
      description: ui("Use relevant crew schedules, duties, qualifications and FTL information in report outputs."),
      areas: [ui("Crew activity"), ui("Duty information"), ui("FTL reports")]
    },
    {
      title: ui("Fleet & Maintenance Planning"),
      description: ui("Review relevant aircraft, maintenance, AOG and fleet information through configured reporting workflows."),
      areas: [ui("Aircraft information"), ui("Maintenance activity"), ui("Fleet records")]
    },
    {
      title: ui("System Administration"),
      description: ui("Configure report structures, templates, access and reusable output requirements."),
      areas: [ui("Report configuration"), ui("Template management"), ui("Output settings")]
    }
  ];

  const CONNECTED_MODULES: ConnectedModule[] = [
    {
      title: ui("Flight Scheduling"),
      text: ui("Use relevant planned and published schedule information in operational reports."),
      destination: "/products/flight-scheduling"
    },
    {
      title: ui("Operations & Dispatch"),
      text: ui("Report on relevant trip, dispatch, flight-execution and journey information."),
      destination: "/products/operations-dispatch"
    },
    {
      title: ui("Crew Management & FTL"),
      text: ui("Use relevant crew, duty, qualification and FTL information in report outputs."),
      destination: "/products/crew-management-ftl"
    },
    {
      title: ui("Fleet & Maintenance Planning"),
      text: ui("Prepare reports around relevant aircraft, fleet and maintenance information."),
      destination: "/products/fleet-maintenance"
    },
    {
      title: ui("Integrations"),
      text: ui("Extend selected reporting workflows through configured add-ons and separately assessed connections."),
      destination: "/products/integrations"
    }
  ];

  const CUSTOMIZATION_CARDS: ValueCard[] = [
    {
      title: ui("Custom Report Structures"),
      text: ui("Configure relevant fields, columns and filters around specific operational reporting requirements."),
      icon: <Layers size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Reusable Templates"),
      text: ui("Maintain repeatable report layouts and presentation structures for recurring workflows."),
      icon: <FileText size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Role-Based Reporting Access"),
      text: ui("Configure relevant report access through users, groups and operational permissions."),
      icon: <Lock size={20} className="text-[#1267E5]" />
    },
    {
      title: ui("Tailored Output Requirements"),
      text: ui("Evaluate specialized layouts, Excel structures and report presentation needs around the airline environment."),
      icon: <Settings size={20} className="text-[#1267E5]" />
    }
  ];
  return { CHALLENGE_CARDS, CAPABILITIES, WORKFLOW_STAGES, DYNAMIC_CARDS, TEMPLATE_CAPABILITIES, EDITING_BLOCKS, OUTPUT_CARDS, PROGRESS_ITEMS, SPECIALIZED_CARDS, PRESENTATION_CARDS, ROLE_CARDS, CONNECTED_MODULES, CUSTOMIZATION_CARDS };
}

export default function ReportingAnalytics({ document = productContent, locale = 'en' }: { document?: ContentDocument; locale?: 'en' | 'fa' }) {
  const ui = (value: string) => productUi(value, locale);
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const visuals = productVisuals(REPORTING_VISUALS, saved.get('product-visual'), productContent.sections.find((section) => section.id === 'product-visual'), locale);
  const { CHALLENGE_CARDS, CAPABILITIES, WORKFLOW_STAGES, DYNAMIC_CARDS, TEMPLATE_CAPABILITIES, EDITING_BLOCKS, OUTPUT_CARDS, PROGRESS_ITEMS, SPECIALIZED_CARDS, PRESENTATION_CARDS, ROLE_CARDS, CONNECTED_MODULES, CUSTOMIZATION_CARDS } = reportingCards(ui, visuals);
  const text = (id: string, key: string) => productText(saved.get(id), productContent, id, key);
  const blocks: Record<string, ProductBlock> = {
    'hero': (
      <ProductHero breadcrumb={text('hero', 'link')} label={text('hero', 'label')} locale={locale} visual={
                <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
                  <div className="flex justify-between items-center border-b border-gray-200/80 pb-3 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    </div>
                    <span {...visualField('hero', 'label3')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                      {text('hero', 'label3')}
                    </span>
                  </div>
                  <ProductVisualFrame
                    locale={locale}
                    id={visuals.reportingWorkspace.id}
                    title={visuals.reportingWorkspace.title}
                    description={visuals.reportingWorkspace.description}
                    aspectRatio={visuals.reportingWorkspace.aspectRatio}
                    alt={visuals.reportingWorkspace.alt}
                    binding={visualImage(visuals.reportingWorkspace)} imageUrl={visuals.reportingWorkspace.imageUrl}
                    width={visuals.reportingWorkspace.width}
                    height={visuals.reportingWorkspace.height}
                  />
                </div>
      }>
                <span {...visualField('hero', 'label2')}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-5 font-mono"
                >
                  <BarChart3 size={12} aria-hidden="true" className="text-[#1267E5]" />{text('hero', 'label2')}
                </span>
                
                <h1 {...visualField('hero', 'heading')}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  className="text-4xl sm:text-6xl font-bold text-gray-950 tracking-tight leading-[1.1] mb-2"
                >
                  {text('hero', 'heading')}
                </h1>
                <h2 {...visualField('hero', 'heading2')}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay="40"
                  className="text-3xl sm:text-5xl font-bold text-[#1267E5] tracking-tight leading-tight mb-6"
                >
                  {text('hero', 'heading2')}
                </h2>
                
                <p {...visualField('hero', 'body')} className="text-lg sm:text-xl text-gray-800 font-normal leading-relaxed mb-4 max-w-xl">
                  {text('hero', 'body')}
                </p>
                
                <p {...visualField('hero', 'body2')} className="text-base text-gray-600 font-normal leading-relaxed mb-8 max-w-lg">
                  {text('hero', 'body2')}
                </p>
                
                <div className="w-full">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-6">
                    <Link {...visualField('hero', 'link2')}
                      to="/contact?intent=demo&module=reporting-analytics"
                      className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-3.5 rounded-lg text-base transition-all shadow-lg shadow-[#EE1C25]/25 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#EE1C25] focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      {text('hero', 'link2')}
                    </Link>
                    <Link {...visualField('hero', 'link3')}
                      to="/products"
                      className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 text-center font-semibold px-8 py-3.5 rounded-lg text-base transition-all whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none shadow-xs"
                    >
                      {text('hero', 'link3')}
                    </Link>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-200/80 w-full">
                    {[ui("Custom reports"), ui("Configurable filters"), ui("Reusable templates"), ui("PDF, Excel & CSV")].map((tag) => (
                      <span key={tag} className="text-xs text-[#1267E5] font-semibold tracking-wide font-mono uppercase bg-[#1267E5]/5 px-2.5 py-0.5 rounded-md border border-[#1267E5]/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
      </ProductHero>
    ),
    'the-reporting-challenge': (
      <section id="the-reporting-challenge" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('the-reporting-challenge', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Activity size={12} className="text-[#1267E5]" aria-hidden="true" />{text('the-reporting-challenge', 'label')}
              </span>
              <h2 {...visualField('the-reporting-challenge', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('the-reporting-challenge', 'heading')}
              </h2>
              <p {...visualField('the-reporting-challenge', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-3">
                {text('the-reporting-challenge', 'body')}
              </p>
              <p {...visualField('the-reporting-challenge', 'body2')} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {text('the-reporting-challenge', 'body2')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CHALLENGE_CARDS.map((card, idx) => (
                <div key={idx} className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="p-3 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl w-fit mb-5 text-[#1267E5]">
                      {card.icon}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'quick-reports-and-custom-reports': (
      <section id="quick-reports-and-custom-reports" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('quick-reports-and-custom-reports', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <SlidersHorizontal size={12} className="text-[#1267E5]" aria-hidden="true" />{text('quick-reports-and-custom-reports', 'label')}
              </span>
              <h2 {...visualField('quick-reports-and-custom-reports', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('quick-reports-and-custom-reports', 'heading')}
              </h2>
              <p {...visualField('quick-reports-and-custom-reports', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('quick-reports-and-custom-reports', 'body')}
              </p>
            </div>

            <div className="space-y-20">
              {CAPABILITIES.map((cap, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    
                    {/* Visual Container */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} w-full`}>
                      <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
                        <div className="flex justify-between items-center border-b border-gray-200/80 pb-3 mb-5">
                          <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold">
                            {cap.title.toUpperCase()}<span {...visualField('quick-reports-and-custom-reports', 'label2')}>{text('quick-reports-and-custom-reports', 'label2')}</span>
                          </span>
                          <span {...visualField('quick-reports-and-custom-reports', 'label3')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                            {text('quick-reports-and-custom-reports', 'label3')}
                          </span>
                        </div>
                        
                        <ProductVisualFrame
                          locale={locale}
                          id={cap.visual.id}
                          title={cap.visual.title}
                          description={cap.visual.description}
                          aspectRatio={cap.visual.aspectRatio}
                          alt={cap.visual.alt}
                          binding={visualImage(cap.visual)} imageUrl={cap.visual.imageUrl}
                          width={cap.visual.width}
                          height={cap.visual.height}
                        />
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} flex flex-col items-start`}>
                      <span className="text-xs font-bold text-[#1267E5] font-mono mb-2.5 uppercase tracking-wider">
                        <span {...visualField('quick-reports-and-custom-reports', 'label4')}>{text('quick-reports-and-custom-reports', 'label4')}</span>{idx + 1}
                      </span>
                      <h3 className="font-bold text-gray-900 text-2xl sm:text-3xl mb-3">
                        {cap.title}
                      </h3>
                      <p className="text-base text-gray-700 leading-relaxed mb-6">
                        {cap.description}
                      </p>

                      <div className="px-4 py-3 bg-white/80 backdrop-blur-md border-s-4 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r-lg shadow-xs leading-relaxed mb-6">
                        {cap.businessValue}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {cap.labels.map((lbl, lIdx) => (
                          <span key={lIdx} className="text-[10px] font-mono bg-[#1267E5]/10 border border-[#1267E5]/20 text-[#1267E5] font-semibold px-2.5 py-0.5 rounded">
                            {lbl}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </section>
    ),
    'build-reports-around-relevant-information': (
      <section id="build-reports-around-relevant-information" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('build-reports-around-relevant-information', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Filter size={12} className="text-[#1267E5]" aria-hidden="true" />{text('build-reports-around-relevant-information', 'label')}
              </span>
              <h2 {...visualField('build-reports-around-relevant-information', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('build-reports-around-relevant-information', 'heading')}
              </h2>
              <p {...visualField('build-reports-around-relevant-information', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('build-reports-around-relevant-information', 'body')}
              </p>
            </div>

            {/* Workflow Stages Sequence */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-10">
              {WORKFLOW_STAGES.map((stage, idx) => (
                <div key={idx} className="relative bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider"><span {...visualField('build-reports-around-relevant-information', 'label2')}>{text('build-reports-around-relevant-information', 'label2')}</span>{stage.step}</span>
                      {idx < 4 && (
                        <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 bg-white p-1 rounded-full border border-[#1267E5]/30 shadow-xs text-[#1267E5] items-center justify-center">
                          <ArrowRight size={12} aria-hidden="true" className="rtl:rotate-180" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {stage.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'configurable-columns-and-filters': (
      <section id="configurable-columns-and-filters" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('configurable-columns-and-filters', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Layers size={12} className="text-[#1267E5]" aria-hidden="true" />{text('configurable-columns-and-filters', 'label')}
              </span>
              <h2 {...visualField('configurable-columns-and-filters', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('configurable-columns-and-filters', 'heading')}
              </h2>
              <p {...visualField('configurable-columns-and-filters', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('configurable-columns-and-filters', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {DYNAMIC_CARDS.map((card, idx) => (
                <div key={idx} className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider block mb-2.5"><span {...visualField('configurable-columns-and-filters', 'label2')}>{text('configurable-columns-and-filters', 'label2')}</span>{idx + 1}</span>
                    <h3 className="font-bold text-gray-900 text-lg mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div {...visualField('configurable-columns-and-filters', 'text2')} className="px-5 py-4 bg-white/80 backdrop-blur-md border-s-4 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r-xl shadow-xs leading-relaxed max-w-3xl">
              <strong {...visualField('configurable-columns-and-filters', 'text')} className="text-gray-900">{text('configurable-columns-and-filters', 'text')}</strong>{text('configurable-columns-and-filters', 'text2')}
            </div>

          </div>
        </section>
    ),
    'reusable-report-templates': (
      <section id="reusable-report-templates" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
              <div className="lg:col-span-5 grid grid-cols-1 gap-5">
                <div>
                  <span {...visualField('reusable-report-templates', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                    <FileText size={12} className="text-[#1267E5]" aria-hidden="true" />{text('reusable-report-templates', 'label')}
                  </span>
                  <h2 {...visualField('reusable-report-templates', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                    {text('reusable-report-templates', 'heading')}
                  </h2>
                  <p {...visualField('reusable-report-templates', 'body')} className="text-base text-gray-700 leading-relaxed mb-6">
                    {text('reusable-report-templates', 'body')}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {TEMPLATE_CAPABILITIES.map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-start p-4 sm:p-5 bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs">
                      <div className="p-2.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl text-[#1267E5] shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-base mb-1">{item.title}</h3>
                        <p className="text-xs text-gray-600 leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
                  <div className="flex justify-between items-center border-b border-gray-200/80 pb-3 mb-5">
                    <span {...visualField('reusable-report-templates', 'label2')} className="text-[10px] font-mono text-[#1267E5] uppercase font-bold">
                      {text('reusable-report-templates', 'label2')}
                    </span>
                    <span {...visualField('reusable-report-templates', 'label3')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                      {text('reusable-report-templates', 'label3')}
                    </span>
                  </div>

                  <ProductVisualFrame
                    locale={locale}
                    id={visuals.reportTemplate.id}
                    title={visuals.reportTemplate.title}
                    description={visuals.reportTemplate.description}
                    aspectRatio={visuals.reportTemplate.aspectRatio}
                    alt={visuals.reportTemplate.alt}
                    binding={visualImage(visuals.reportTemplate)} imageUrl={visuals.reportTemplate.imageUrl}
                    width={visuals.reportTemplate.width}
                    height={visuals.reportTemplate.height}
                  >
                    {/* Subtle decorative operational template hierarchy graphic without fictional elements */}
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {Array.from({ length: 3 }).map((_, colIdx) => (
                        <div key={colIdx} className="space-y-1.5 bg-[#071B33]/60 p-2 rounded border border-[#1267E5]/30">
                          <div className="h-2 bg-[#1267E5]/50 rounded w-10/12" />
                          <div className="h-4 bg-[#39BFF8]/30 rounded w-full" />
                          <div className="h-1.5 bg-[#1267E5]/40 rounded w-6/12" />
                        </div>
                      ))}
                    </div>
                  </ProductVisualFrame>
                </div>
              </div>
            </div>

          </div>
        </section>
    ),
    'template-editing-and-reusable-layouts': (
      <section id="template-editing-and-reusable-layouts" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('template-editing-and-reusable-layouts', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Settings size={12} className="text-[#1267E5]" aria-hidden="true" />{text('template-editing-and-reusable-layouts', 'label')}
              </span>
              <h2 {...visualField('template-editing-and-reusable-layouts', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('template-editing-and-reusable-layouts', 'heading')}
              </h2>
              <p {...visualField('template-editing-and-reusable-layouts', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('template-editing-and-reusable-layouts', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {EDITING_BLOCKS.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2.5 block"><span {...visualField('template-editing-and-reusable-layouts', 'label2')}>{text('template-editing-and-reusable-layouts', 'label2')}</span>{idx + 1}</span>
                    <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed mb-4">{item.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.labels.map((lbl, lIdx) => (
                        <span key={lIdx} className="text-[10px] font-mono bg-[#1267E5]/10 border border-[#1267E5]/20 text-[#1267E5] font-semibold px-2 py-0.5 rounded">
                          {lbl}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p {...visualField('template-editing-and-reusable-layouts', 'body2')} className="text-xs text-gray-500 font-medium tracking-wide">
              {text('template-editing-and-reusable-layouts', 'body2')}
            </p>

          </div>
        </section>
    ),
    'outputs-for-different-reporting-requirements': (
      <section id="outputs-for-different-reporting-requirements" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('outputs-for-different-reporting-requirements', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Download size={12} className="text-[#1267E5]" aria-hidden="true" />{text('outputs-for-different-reporting-requirements', 'label')}
              </span>
              <h2 {...visualField('outputs-for-different-reporting-requirements', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('outputs-for-different-reporting-requirements', 'heading')}
              </h2>
              <p {...visualField('outputs-for-different-reporting-requirements', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('outputs-for-different-reporting-requirements', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OUTPUT_CARDS.map((card, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider block mb-2.5"><span {...visualField('outputs-for-different-reporting-requirements', 'label2')}>{text('outputs-for-different-reporting-requirements', 'label2')}</span>{idx + 1}</span>
                    <h3 className="font-bold text-gray-900 text-xl sm:text-2xl mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">
                      {card.description}
                    </p>
                  </div>
                  <div>
                    <div className="border-t border-gray-200/80 pt-3.5 flex flex-wrap gap-1.5">
                      {card.labels.map((lbl, lIdx) => (
                        <span key={lIdx} className="text-[10px] font-mono bg-[#1267E5]/10 border border-[#1267E5]/20 text-[#1267E5] font-semibold px-2.5 py-0.5 rounded">
                          {lbl}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'report-preparation-and-saved-configurations': (
      <section id="report-preparation-and-saved-configurations" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('report-preparation-and-saved-configurations', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <SlidersHorizontal size={12} className="text-[#1267E5]" aria-hidden="true" />{text('report-preparation-and-saved-configurations', 'label')}
              </span>
              <h2 {...visualField('report-preparation-and-saved-configurations', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('report-preparation-and-saved-configurations', 'heading')}
              </h2>
              <p {...visualField('report-preparation-and-saved-configurations', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('report-preparation-and-saved-configurations', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROGRESS_ITEMS.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs"
                >
                  <div className="p-3 bg-[#1267E5]/10 rounded-xl w-fit mb-5 text-[#1267E5] border border-[#1267E5]/20">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'specialized-operational-reports': (
      <section id="specialized-operational-reports" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('specialized-operational-reports', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <BarChart3 size={12} className="text-[#1267E5]" aria-hidden="true" />{text('specialized-operational-reports', 'label')}
              </span>
              <h2 {...visualField('specialized-operational-reports', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('specialized-operational-reports', 'heading')}
              </h2>
              <p {...visualField('specialized-operational-reports', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('specialized-operational-reports', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SPECIALIZED_CARDS.map((card, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl w-fit mb-5 text-[#1267E5]">
                      {card.icon}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'configurable-report-presentation': (
      <section id="configurable-report-presentation" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('configurable-report-presentation', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <FileText size={12} className="text-[#1267E5]" aria-hidden="true" />{text('configurable-report-presentation', 'label')}
              </span>
              <h2 {...visualField('configurable-report-presentation', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('configurable-report-presentation', 'heading')}
              </h2>
              <p {...visualField('configurable-report-presentation', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('configurable-report-presentation', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRESENTATION_CARDS.map((card, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs"
                >
                  <div className="p-3 bg-[#1267E5]/10 rounded-xl w-fit mb-5 text-[#1267E5] border border-[#1267E5]/20">
                    {card.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'reporting-for-different-airline-roles': (
      <section id="reporting-for-different-airline-roles" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('reporting-for-different-airline-roles', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Users size={12} className="text-[#1267E5]" aria-hidden="true" />{text('reporting-for-different-airline-roles', 'label')}
              </span>
              <h2 {...visualField('reporting-for-different-airline-roles', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('reporting-for-different-airline-roles', 'heading')}
              </h2>
              <p {...visualField('reporting-for-different-airline-roles', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('reporting-for-different-airline-roles', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {ROLE_CARDS.map((role, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span {...visualField('reporting-for-different-airline-roles', 'label2')} className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block">{text('reporting-for-different-airline-roles', 'label2')}</span>
                    <h3 className="font-bold text-gray-900 text-lg mb-2.5">
                      {role.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed mb-5">
                      {role.description}
                    </p>
                  </div>
                  <div>
                    <span {...visualField('reporting-for-different-airline-roles', 'label3')} className="text-[10px] font-bold text-[#1267E5] tracking-wider uppercase block mb-2 font-mono">{text('reporting-for-different-airline-roles', 'label3')}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {role.areas.map((area, aIdx) => (
                        <span key={aIdx} className="text-xs bg-[#1267E5]/10 text-[#1267E5] font-semibold px-2.5 py-0.5 rounded-md border border-[#1267E5]/20">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'connected-across-the-platform': (
      <section id="connected-across-the-platform" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('connected-across-the-platform', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Layers size={12} className="text-[#1267E5]" aria-hidden="true" />{text('connected-across-the-platform', 'label')}
              </span>
              <h2 {...visualField('connected-across-the-platform', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('connected-across-the-platform', 'heading')}
              </h2>
              <p {...visualField('connected-across-the-platform', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('connected-across-the-platform', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
              {CONNECTED_MODULES.map((module, idx) => (
                <Link
                  key={idx}
                  to={module.destination}
                  className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between group focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:outline-none"
                >
                  <div>
                    <h3 className="font-bold text-gray-900 text-base group-hover:text-[#1267E5] transition-colors mb-2">
                      {module.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {module.text}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-[#1267E5] group-hover:translate-x-1 transition-transform motion-reduce:transition-none">
                    <span {...visualField('connected-across-the-platform', 'label2')}>{text('connected-across-the-platform', 'label2')}</span>
                    <ArrowRight size={12} aria-hidden="true" className="rtl:rotate-180" />
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
    ),
    'configured-around-your-reporting-requirements': (
      <section id="configured-around-your-reporting-requirements" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              <div className="lg:col-span-7 flex flex-col items-start text-start">
                <span {...visualField('configured-around-your-reporting-requirements', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                  <Sparkles size={12} className="text-[#1267E5]" aria-hidden="true" />{text('configured-around-your-reporting-requirements', 'label')}
                </span>
                <h2 {...visualField('configured-around-your-reporting-requirements', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                  {text('configured-around-your-reporting-requirements', 'heading')}
                </h2>
                <p {...visualField('configured-around-your-reporting-requirements', 'body')} className="text-base text-gray-700 leading-relaxed mb-6">
                  {text('configured-around-your-reporting-requirements', 'body')}
                </p>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                  {CUSTOMIZATION_CARDS.map((card, idx) => (
                    <div 
                      key={idx}
                      className="flex gap-3 items-start p-3.5 bg-white/80 backdrop-blur-md rounded-xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-md transition-all"
                    >
                      <div className="p-2 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-lg text-[#1267E5] shrink-0 mt-0.5">
                        {card.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">{card.title}</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">{card.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link {...visualField('configured-around-your-reporting-requirements', 'link')}
                  to="/contact?intent=customization&module=reporting-analytics"
                  className="bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold px-7 py-3 rounded-lg text-sm transition-all shadow-lg shadow-[#1267E5]/25 text-center w-full sm:w-auto motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {text('configured-around-your-reporting-requirements', 'link')}
                </Link>
              </div>

              <div className="lg:col-span-5 relative w-full h-[320px] bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/20 shadow-xl flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1267E5]/5 to-transparent pointer-events-none rounded-2xl" />
                
                <div className="flex justify-between items-start border-b border-gray-200/80 pb-3.5">
                  <div>
                    <span {...visualField('configured-around-your-reporting-requirements', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] block uppercase font-bold">{text('configured-around-your-reporting-requirements', 'label2')}</span>
                    <span {...visualField('configured-around-your-reporting-requirements', 'label3')} className="text-xs font-bold text-gray-900 font-mono tracking-tight uppercase">{text('configured-around-your-reporting-requirements', 'label3')}</span>
                  </div>
                  <Settings size={16} aria-hidden="true" className="text-[#1267E5]" />
                </div>

                <div className="my-4 flex-1 flex flex-col justify-center space-y-3">
                  <div className="h-2 w-11/12 bg-[#1267E5]/40 rounded" />
                  <div className="h-2 w-9/12 bg-[#39BFF8]/30 rounded" />
                  <div className="h-2 w-10/12 bg-[#1267E5]/30 rounded" />
                  <div className="h-2 w-7/12 bg-[#39BFF8]/20 rounded" />
                </div>

                <div className="border-t border-gray-200/80 pt-3 text-[10px] text-[#1267E5] font-mono font-semibold">
                  <span {...visualField('configured-around-your-reporting-requirements', 'label4')}>{text('configured-around-your-reporting-requirements', 'label4')}</span>
                </div>
              </div>

            </div>

          </div>
        </section>
    ),
    'product-visual': (
      <section id="product-visual" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full text-center">
            
            <div className="max-w-3xl mx-auto mb-10 text-center">
              <span {...visualField('product-visual', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <BarChart3 size={12} className="text-[#1267E5]" aria-hidden="true" />{text('product-visual', 'label')}
              </span>
              <h2 {...visualField('product-visual', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('product-visual', 'heading')}
              </h2>
              <p {...visualField('product-visual', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
                {text('product-visual', 'body')}
              </p>
            </div>

            {/* Configurable future approved product visual */}
            <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden max-w-5xl mx-auto">
              <div className="flex justify-between items-center border-b border-gray-200/80 pb-3 mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                </div>
                <span {...visualField('product-visual', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                  {text('product-visual', 'label2')}
                </span>
              </div>

              <ProductVisualFrame
                locale={locale}
                id={visuals.reportingWorkspace.id}
                title={visuals.reportingWorkspace.title}
                description={visuals.reportingWorkspace.description}
                aspectRatio={visuals.reportingWorkspace.aspectRatio}
                alt={visuals.reportingWorkspace.alt}
                binding={visualImage(visuals.reportingWorkspace)} imageUrl={visuals.reportingWorkspace.imageUrl}
                width={visuals.reportingWorkspace.width}
                height={visuals.reportingWorkspace.height}
              >
                {/* Subtle decorative operational graphics without fictional elements */}
                <div className="space-y-2 pt-2">
                  <div className="h-2 w-11/12 bg-[#1267E5]/60 rounded" />
                  <div className="h-2 w-10/12 bg-[#39BFF8]/40 rounded" />
                  <div className="h-2 w-7/12 bg-[#1267E5]/40 rounded" />
                </div>
              </ProductVisualFrame>
            </div>

          </div>
        </section>
    ),
    'reporting-analytics-cta-section': (
      <section id="reporting-analytics-cta-section" className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-b from-[#071B33] to-[#040E1A] text-white border-t border-[#1267E5]/30">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#1267E5]/20 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="px-5 sm:px-8 max-w-5xl mx-auto w-full text-center relative z-10">
            <span {...visualField('reporting-analytics-cta-section', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/20 text-[#39BFF8] border border-[#1267E5]/40 rounded-lg text-xs font-bold uppercase tracking-widest mb-5 font-mono">
              <Radio size={12} className="text-[#39BFF8]" aria-hidden="true" />{text('reporting-analytics-cta-section', 'label')}
            </span>
            
            <h2 {...visualField('reporting-analytics-cta-section', 'heading')} className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              {text('reporting-analytics-cta-section', 'heading')}
            </h2>
            <p {...visualField('reporting-analytics-cta-section', 'body')} className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
              {text('reporting-analytics-cta-section', 'body')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-6">
              <Link {...visualField('reporting-analytics-cta-section', 'link')}
                to="/contact?intent=demo&module=reporting-analytics"
                className="bg-[#EE1C25] hover:bg-[#D4151D] text-white font-bold px-7 py-3 rounded-lg text-sm shadow-xl shadow-[#EE1C25]/25 text-center w-full sm:w-auto whitespace-nowrap focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none"
              >
                {text('reporting-analytics-cta-section', 'link')}
              </Link>
            </div>

            <p {...visualField('reporting-analytics-cta-section', 'body2')} className="text-xs text-gray-400 font-medium tracking-wide">
              {text('reporting-analytics-cta-section', 'body2')}
            </p>
          </div>
        </section>
    ),
  };
  const order = new Set([...saved.keys(), ...productContent.sections.map(({ id }) => id)]);

  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen text-gray-900 font-sans">
        {[...order].filter((id) => Object.hasOwn(blocks, id) && saved.get(id)?.visible !== false).map((id) => (
          <Fragment key={id}>{blocks[id]}</Fragment>
        ))}
      </div>
  );
}
