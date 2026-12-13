import { visualField, visualMember, visualFields, visualImage, visualImageCopy } from '../content/visual-binding';
import { productUi } from '../content/product-ui';
import { Fragment, type ReactNode as ProductBlock } from 'react';
import { PRODUCT_CONTENT as productContent } from '../content/product-pages/flight-scheduling';
import { productVisuals, productText, productImage } from '../content/product-copy';
import type { ContentDocument } from '../content/site-contract';
import Link from '../components/RouterLink';
import Image from 'next/image';
import { HeroBackground } from '../components/HeroBackground';
import { ProductVisualModal } from '../components/ProductVisualModal';
import { FlightSchedulingCapabilityTabs } from '../components/FlightSchedulingCapabilityTabs';
import { FlightSchedulingWorkflowSelector } from '../components/FlightSchedulingWorkflowSelector';
import { PulseMarker } from '../components/PulseMarker';
import {
  Calendar,
  Compass,
  Sliders,
  ArrowRight,
  ChevronRight,
  RefreshCw,
  Sparkles,
  Plane,
  Clock3,
  Upload,
} from 'lucide-react';

// Product screenshot placeholder definition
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
  aspectRatio?: "16:9" | "16:10";
  alt: string;
  imageUrl?: string;
  width?: number;
  height?: number;
}

export function ProductVisualFrame({
  binding,
  id,
  title,
  description,
  aspectRatio = "16:10",
  alt,
  imageUrl,
  width,
  height,
  locale = 'en',
}: ProductVisualFrameProps) {
  const ui = (value: string) => productUi(value, locale);
  const aspectClass = aspectRatio === "16:9" ? "aspect-[16/9]" : "aspect-[16/10]";
  if (imageUrl) {
    return <ProductVisualModal binding={binding} id={id} title={title} alt={alt} aspectClass={aspectClass} imageUrl={imageUrl} width={width} height={height} />;
  }

  return (
    <div
      id={id}
      {...binding}
      data-visual-kind={binding ? "image" : undefined}
      role="img"
      aria-label={alt}
      className={`bg-[#071B33] text-white rounded-xl ${aspectClass} p-6 flex flex-col justify-between relative overflow-hidden border border-[#1267E5]/30`}
    >
      <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/15 to-transparent pointer-events-none" />

      <div className="z-10 flex justify-between items-start">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5">{ui("SCHEDULE WORKSPACE")}</span>
          <h4 {...visualImageCopy(binding, 'title')} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
            {title}
          </h4>
        </div>
        <span className="text-[8px] font-mono border border-[#1267E5]/40 px-1.5 py-0.5 rounded bg-[#1267E5]/20 text-[#39BFF8] uppercase">{ui("JoyaFleet")}</span>
      </div>

      <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
        <p {...visualImageCopy(binding, 'description')} className="text-[11px] text-gray-200 font-medium leading-relaxed max-w-sm">
          {description}
        </p>
        <div className="space-y-1.5 pt-2">
          <div className="h-1.5 w-11/12 bg-[#0D2E55] rounded" />
          <div className="h-1.5 w-8/12 bg-[#0D2E55] rounded" />
        </div>
      </div>

      <div className="border-t border-[#1267E5]/20 pt-3 flex justify-between items-center text-[9px] text-[#39BFF8] font-mono z-10">
        <span>{ui("JOYAFLEET PRODUCT WORKSPACE")}</span>
        <span>{ui("CONNECTED FLIGHT CONTEXT")}</span>
      </div>
    </div>
  );
}

const FLIGHT_SCHEDULING_VISUALS: Record<string, ProductVisual> = {
  recurring: {
    id: "recurring-schedule",
    title: "Recurring Schedule Planning View",
    description: "Recurring schedules across selected dates, operating days, rotations, aircraft assignments and route information.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the JoyaFleet recurring flight schedule planner interface",
    imageUrl: "/images/recurring-schedule-interface.png", width: 1920, height: 909
  },
  adhoc: {
    id: "adhoc-schedule",
    title: "Schedule Selection Controls View",
    description: "Select flights through date, day, state, aircraft, route and tag filters.",
    aspectRatio: "16:10",
    alt: "Joya Fleet select flights dialog",
    imageUrl: "/images/schedule-selection-interface.png", width: 1919, height: 906
  },
  timezone: {
    id: "timezone-planning",
    title: "Schedule Import & Export View",
    description: "Export schedule options with source selection, date-range filtering and XLSX download controls.",
    aspectRatio: "16:10",
    alt: "Joya Fleet schedule export dialog",
    imageUrl: "/images/schedule-import-export-interface.png", width: 1920, height: 906
  },
  classification: {
    id: "schedule-classification",
    title: "Publish Schedule Flights View",
    description: "Select draft flights, set trip type and publish approved flights into the operational schedule.",
    aspectRatio: "16:10",
    alt: "Joya Fleet publish schedule flights dialog",
    imageUrl: "/images/schedule-publishing-interface.png", width: 1919, height: 909
  },
  workspace: {
    id: "scheduling-workspace",
    title: "JoyaFleet Flight Scheduling Workspace",
    description: "A scheduling workspace for recurring and ad-hoc flights, aircraft context, route information and draft or published schedules.",
    aspectRatio: "16:9",
    alt: "Joya Fleet flight scheduling workspace",
    imageUrl: "/images/scheduling-workspace-interface.png", width: 1917, height: 908
  }
};

interface CapabilityBlock {
  title: string;
  description: string;
  points: string[];
  visual: ProductVisual;
}

interface ProcessItem {
  title: string;
  text: string;
}

interface WorkflowStage {
  step: string;
  title: string;
  text: string;
}

interface ConnectedStage {
  title: string;
  text: string;
}

interface VisibilityCard {
  title: string;
  text: string;
}

interface ConfigurationPoint {
  title: string;
  text: string;
}

export default function FlightScheduling({ document = productContent, locale = 'en' }: { document?: ContentDocument; locale?: 'en' | 'fa' }) {
  const ui = (value: string) => productUi(value, locale);
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const visuals = productVisuals(FLIGHT_SCHEDULING_VISUALS, saved.get('product-visual'), productContent.sections.find((section) => section.id === 'product-visual'), locale);
  const text = (id: string, key: string) => productText(saved.get(id), productContent, id, key);
  const image = (id: string, key: string) => productImage(saved.get(id), productContent, id, key, locale);
  // Capabilities Data
  const capabilities: CapabilityBlock[] = [
    {
      title: text('schedule-the-way-your-airline-operates', 'capabilities.1.title'),
      description: text('schedule-the-way-your-airline-operates', 'capabilities.1.description'),
      points: [
        text('schedule-the-way-your-airline-operates', 'capabilities.1.points.1'),
        text('schedule-the-way-your-airline-operates', 'capabilities.1.points.2'),
        text('schedule-the-way-your-airline-operates', 'capabilities.1.points.3'),
        text('schedule-the-way-your-airline-operates', 'capabilities.1.points.4')
      ],
      visual: visuals.recurring
    , ...visualFields({ "title": ['schedule-the-way-your-airline-operates', 'capabilities.1.title'], "description": ['schedule-the-way-your-airline-operates', 'capabilities.1.description'] , "points.0": ['schedule-the-way-your-airline-operates', 'capabilities.1.points.1'], "points.1": ['schedule-the-way-your-airline-operates', 'capabilities.1.points.2'], "points.2": ['schedule-the-way-your-airline-operates', 'capabilities.1.points.3'], "points.3": ['schedule-the-way-your-airline-operates', 'capabilities.1.points.4'] }), },
    {
      title: text('schedule-the-way-your-airline-operates', 'capabilities.2.title'),
      description: text('schedule-the-way-your-airline-operates', 'capabilities.2.description'),
      points: [
        text('schedule-the-way-your-airline-operates', 'capabilities.2.points.1'),
        text('schedule-the-way-your-airline-operates', 'capabilities.2.points.2'),
        text('schedule-the-way-your-airline-operates', 'capabilities.2.points.3'),
        text('schedule-the-way-your-airline-operates', 'capabilities.2.points.4')
      ],
      visual: visuals.adhoc
    , ...visualFields({ "title": ['schedule-the-way-your-airline-operates', 'capabilities.2.title'], "description": ['schedule-the-way-your-airline-operates', 'capabilities.2.description'] , "points.0": ['schedule-the-way-your-airline-operates', 'capabilities.2.points.1'], "points.1": ['schedule-the-way-your-airline-operates', 'capabilities.2.points.2'], "points.2": ['schedule-the-way-your-airline-operates', 'capabilities.2.points.3'], "points.3": ['schedule-the-way-your-airline-operates', 'capabilities.2.points.4'] }), },
    {
      title: text('schedule-the-way-your-airline-operates', 'capabilities.3.title'),
      description: text('schedule-the-way-your-airline-operates', 'capabilities.3.description'),
      points: [
        text('schedule-the-way-your-airline-operates', 'capabilities.3.points.1'),
        text('schedule-the-way-your-airline-operates', 'capabilities.3.points.2'),
        text('schedule-the-way-your-airline-operates', 'capabilities.3.points.3'),
        text('schedule-the-way-your-airline-operates', 'capabilities.3.points.4')
      ],
      visual: visuals.timezone
    , ...visualFields({ "title": ['schedule-the-way-your-airline-operates', 'capabilities.3.title'], "description": ['schedule-the-way-your-airline-operates', 'capabilities.3.description'] , "points.0": ['schedule-the-way-your-airline-operates', 'capabilities.3.points.1'], "points.1": ['schedule-the-way-your-airline-operates', 'capabilities.3.points.2'], "points.2": ['schedule-the-way-your-airline-operates', 'capabilities.3.points.3'], "points.3": ['schedule-the-way-your-airline-operates', 'capabilities.3.points.4'] }), },
    {
      title: text('schedule-the-way-your-airline-operates', 'capabilities.4.title'),
      description: text('schedule-the-way-your-airline-operates', 'capabilities.4.description'),
      points: [
        text('schedule-the-way-your-airline-operates', 'capabilities.4.points.1'),
        text('schedule-the-way-your-airline-operates', 'capabilities.4.points.2'),
        text('schedule-the-way-your-airline-operates', 'capabilities.4.points.3'),
        text('schedule-the-way-your-airline-operates', 'capabilities.4.points.4')
      ],
      visual: visuals.classification
    , ...visualFields({ "title": ['schedule-the-way-your-airline-operates', 'capabilities.4.title'], "description": ['schedule-the-way-your-airline-operates', 'capabilities.4.description'] , "points.0": ['schedule-the-way-your-airline-operates', 'capabilities.4.points.1'], "points.1": ['schedule-the-way-your-airline-operates', 'capabilities.4.points.2'], "points.2": ['schedule-the-way-your-airline-operates', 'capabilities.4.points.3'], "points.3": ['schedule-the-way-your-airline-operates', 'capabilities.4.points.4'] }), }
  ];

  // Bulk workflow items
  const bulkProcessItems: ProcessItem[] = [
    {
      title: text('manage-change-at-scale', 'bulkProcessItems.1.title'),
      text: text('manage-change-at-scale', 'bulkProcessItems.1.text')
    , ...visualFields({ "title": ['manage-change-at-scale', 'bulkProcessItems.1.title'], "text": ['manage-change-at-scale', 'bulkProcessItems.1.text'] }), },
    {
      title: text('manage-change-at-scale', 'bulkProcessItems.2.title'),
      text: text('manage-change-at-scale', 'bulkProcessItems.2.text')
    , ...visualFields({ "title": ['manage-change-at-scale', 'bulkProcessItems.2.title'], "text": ['manage-change-at-scale', 'bulkProcessItems.2.text'] }), },
    {
      title: text('manage-change-at-scale', 'bulkProcessItems.3.title'),
      text: text('manage-change-at-scale', 'bulkProcessItems.3.text')
    , ...visualFields({ "title": ['manage-change-at-scale', 'bulkProcessItems.3.title'], "text": ['manage-change-at-scale', 'bulkProcessItems.3.text'] }), }
  ];

  // Draft, Review, and Publish stages
  const workflowStages: WorkflowStage[] = [
    {
      step: "01",
      title: text('draft-review-and-publish', 'workflowStages.1.title'),
      text: text('draft-review-and-publish', 'workflowStages.1.text')
    , ...visualFields({ "title": ['draft-review-and-publish', 'workflowStages.1.title'], "text": ['draft-review-and-publish', 'workflowStages.1.text'] }), },
    {
      step: "02",
      title: text('draft-review-and-publish', 'workflowStages.2.title'),
      text: text('draft-review-and-publish', 'workflowStages.2.text')
    , ...visualFields({ "title": ['draft-review-and-publish', 'workflowStages.2.title'], "text": ['draft-review-and-publish', 'workflowStages.2.text'] }), },
    {
      step: "03",
      title: text('draft-review-and-publish', 'workflowStages.3.title'),
      text: text('draft-review-and-publish', 'workflowStages.3.text')
    , ...visualFields({ "title": ['draft-review-and-publish', 'workflowStages.3.title'], "text": ['draft-review-and-publish', 'workflowStages.3.text'] }), }
  ];

  // Connected to Operations stages
  const connectedStages: ConnectedStage[] = [
    {
      title: text('workflow', 'connectedStages.1.title'),
      text: text('workflow', 'connectedStages.1.text')
    , ...visualFields({ "title": ['workflow', 'connectedStages.1.title'], "text": ['workflow', 'connectedStages.1.text'] }), },
    {
      title: text('workflow', 'connectedStages.2.title'),
      text: text('workflow', 'connectedStages.2.text')
    , ...visualFields({ "title": ['workflow', 'connectedStages.2.title'], "text": ['workflow', 'connectedStages.2.text'] }), },
    {
      title: text('workflow', 'connectedStages.3.title'),
      text: text('workflow', 'connectedStages.3.text')
    , ...visualFields({ "title": ['workflow', 'connectedStages.3.title'], "text": ['workflow', 'connectedStages.3.text'] }), },
    {
      title: text('workflow', 'connectedStages.4.title'),
      text: text('workflow', 'connectedStages.4.text')
    , ...visualFields({ "title": ['workflow', 'connectedStages.4.title'], "text": ['workflow', 'connectedStages.4.text'] }), },
    {
      title: text('workflow', 'connectedStages.5.title'),
      text: text('workflow', 'connectedStages.5.text')
    , ...visualFields({ "title": ['workflow', 'connectedStages.5.title'], "text": ['workflow', 'connectedStages.5.text'] }), }
  ];

  // Visibility Cards
  const visibilityCards: VisibilityCard[] = [
    {
      title: text('planning-visibility', 'visibilityCards.1.title'),
      text: text('planning-visibility', 'visibilityCards.1.text')
    , ...visualFields({ "title": ['planning-visibility', 'visibilityCards.1.title'], "text": ['planning-visibility', 'visibilityCards.1.text'] }), },
    {
      title: text('planning-visibility', 'visibilityCards.2.title'),
      text: text('planning-visibility', 'visibilityCards.2.text')
    , ...visualFields({ "title": ['planning-visibility', 'visibilityCards.2.title'], "text": ['planning-visibility', 'visibilityCards.2.text'] }), },
    {
      title: text('planning-visibility', 'visibilityCards.3.title'),
      text: text('planning-visibility', 'visibilityCards.3.text')
    , ...visualFields({ "title": ['planning-visibility', 'visibilityCards.3.title'], "text": ['planning-visibility', 'visibilityCards.3.text'] }), },
    {
      title: text('planning-visibility', 'visibilityCards.4.title'),
      text: text('planning-visibility', 'visibilityCards.4.text')
    , ...visualFields({ "title": ['planning-visibility', 'visibilityCards.4.title'], "text": ['planning-visibility', 'visibilityCards.4.text'] }), }
  ];

  // Customization Configuration Points
  const configurationPoints: ConfigurationPoint[] = [
    {
      title: text('built-around-your-planning-process', 'configurationPoints.1.title'),
      text: text('built-around-your-planning-process', 'configurationPoints.1.text')
    , ...visualFields({ "title": ['built-around-your-planning-process', 'configurationPoints.1.title'], "text": ['built-around-your-planning-process', 'configurationPoints.1.text'] }), },
    {
      title: text('built-around-your-planning-process', 'configurationPoints.2.title'),
      text: text('built-around-your-planning-process', 'configurationPoints.2.text')
    , ...visualFields({ "title": ['built-around-your-planning-process', 'configurationPoints.2.title'], "text": ['built-around-your-planning-process', 'configurationPoints.2.text'] }), },
    {
      title: text('built-around-your-planning-process', 'configurationPoints.3.title'),
      text: text('built-around-your-planning-process', 'configurationPoints.3.text')
    , ...visualFields({ "title": ['built-around-your-planning-process', 'configurationPoints.3.title'], "text": ['built-around-your-planning-process', 'configurationPoints.3.text'] }), },
    {
      title: text('built-around-your-planning-process', 'configurationPoints.4.title'),
      text: text('built-around-your-planning-process', 'configurationPoints.4.text')
    , ...visualFields({ "title": ['built-around-your-planning-process', 'configurationPoints.4.title'], "text": ['built-around-your-planning-process', 'configurationPoints.4.text'] }), }
  ];

  // Interactive timeline state for Section 6

  const blocks: Record<string, ProductBlock> = {
    'hero': (
      <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0">
          <HeroBackground />
          <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
            
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
              <div data-aos="fade-right" data-aos-duration="800" className="lg:col-span-5 xl:col-span-5">
                <nav aria-label={ui("Breadcrumb")} className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/30 bg-[#1267E5]/20 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-200 shadow-2xs backdrop-blur-md">
                  <Link {...visualField('hero', 'link')} to="/products" className="rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]">{text('hero', 'link')}</Link>
                  <ChevronRight size={10} aria-hidden="true" className="rtl:rotate-180 text-blue-300" />
                  <span {...visualField('hero', 'label')} className="font-bold text-[#38BDF8]">{text('hero', 'label')}</span>
                </nav>
                <h1 {...visualField('hero', 'heading')} className="max-w-xl text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl xl:text-7xl">
                  {text('hero', 'heading')}
                </h1>
                <p {...visualField('hero', 'body')} className="mt-3 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight text-[#38B2F6] sm:text-5xl xl:text-6xl">
                  {text('hero', 'body')}
                </p>
                <p {...visualField('hero', 'body2')} className="mt-7 max-w-xl text-base leading-relaxed text-sky-50 sm:text-lg">
                  {text('hero', 'body2')}
                </p>
                <p {...visualField('hero', 'body3')} className="mt-4 max-w-lg text-sm leading-relaxed text-sky-100/75 sm:text-base">
                  {text('hero', 'body3')}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link {...visualField('hero', 'link2')} to="/contact?intent=demo&module=flight-scheduling" className="rounded-lg bg-[#EE1C25] px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-[#EE1C25]/30 transition-colors hover:bg-[#D4151D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                    {text('hero', 'link2')}
                  </Link>
                  <Link {...visualField('hero', 'link3')} to="/products" className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-100/80 bg-white px-7 py-3.5 text-sm font-bold text-[#071E3D] shadow-lg transition-colors hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                    {text('hero', 'link3')}<ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                  </Link>
                </div>
              </div>

              <div data-aos="fade-left" data-aos-duration="900" className="relative mx-auto w-full max-w-4xl lg:col-span-7 xl:col-span-7">
                <svg className="pointer-events-none absolute -inset-8 hidden h-[calc(100%+4rem)] w-[calc(100%+4rem)] lg:block" viewBox="0 0 1000 620" fill="none" aria-hidden="true">
                  <defs>
                    <filter id="scheduleGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                  </defs>
                  <path d="M48 172C116 90 212 94 267 148" stroke="#39BFF8" strokeWidth="2" strokeDasharray="5 8" opacity=".85">
                    <animate attributeName="stroke-dashoffset" values="0;-52" dur="3s" repeatCount="indefinite" />
                  </path>
                  <path d="M610 75C748 1 865 38 930 122" stroke="#C7F1FF" strokeWidth="2" strokeDasharray="5 8" opacity=".9">
                    <animate attributeName="stroke-dashoffset" values="0;-52" dur="3s" repeatCount="indefinite" />
                  </path>
                  <path d="M776 503C866 494 915 449 937 377" stroke="#39BFF8" strokeWidth="2" strokeDasharray="5 8" opacity=".75">
                    <animate attributeName="stroke-dashoffset" values="0;-52" dur="3.4s" repeatCount="indefinite" />
                  </path>
                  <circle cx="267" cy="148" r="5" fill="#39BFF8" filter="url(#scheduleGlow)"><animate attributeName="r" values="4;8;4" dur="1.5s" repeatCount="indefinite" /></circle>
                  <circle cx="610" cy="75" r="5" fill="#39BFF8" filter="url(#scheduleGlow)"><animate attributeName="r" values="4;8;4" dur="1.8s" repeatCount="indefinite" /></circle>
                  <path d="M744 49l19 15-19 15 5-15-5-15Z" fill="white"><animateTransform attributeName="transform" type="translate" values="0 0;18 8;0 0" dur="2.4s" repeatCount="indefinite" /></path>
                </svg>
                <div className="relative overflow-hidden rounded-2xl border border-[#57C5FF]/85 bg-[#071E3D] p-1 shadow-[0_0_0_2px_rgba(57,191,248,.18),0_0_42px_rgba(18,103,229,.7)]">
                  <div className="absolute inset-0 animate-pulse bg-[#39BFF8]/10 blur-xl" aria-hidden="true" />
                  <div className="relative overflow-hidden rounded-xl bg-white">
                    <div className="flex h-11 items-center justify-between bg-[#062A61] px-4 text-[10px] font-bold text-white sm:h-13 sm:px-6 sm:text-xs">
                      <span {...visualField('hero', 'label2')} className="text-lg tracking-tight sm:text-2xl">{text('hero', 'label2')}</span>
                      <span {...visualField('hero', 'label3')} className="hidden items-center gap-4 text-sky-100 md:flex"><Calendar size={13} />{text('hero', 'label3')}<span {...visualField('hero', 'label4')}>{text('hero', 'label4')}</span><span {...visualField('hero', 'label5')}>{text('hero', 'label5')}</span><span {...visualField('hero', 'label6')}>{text('hero', 'label6')}</span></span>
                      <span {...visualField('hero', 'label7')} className="rounded-md bg-white/15 px-2 py-1">{text('hero', 'label7')}</span>
                    </div>
                    <div className="relative">
                      <Image {...visualField('hero', 'flight-scheduling-interface')} src={image('hero', 'flight-scheduling-interface').src} alt={image('hero', 'flight-scheduling-interface').alt} width={image('hero', 'flight-scheduling-interface').width} height={image('hero', 'flight-scheduling-interface').height} sizes="(max-width: 1024px) calc(100vw - 2rem), 58vw" className="block h-auto w-full" />
                      <div className="absolute inset-y-0 left-[56%] w-[2px] bg-[#159AF5] shadow-[0_0_14px_4px_rgba(21,154,245,.55)]">
                        <span {...visualField('hero', 'label8')} className="absolute -left-4 top-[18%] rounded-md bg-[#1267E5] px-2 py-1 text-[8px] font-bold text-white shadow-lg sm:text-[10px]">{text('hero', 'label8')}</span>
                        <span className="absolute -left-1 top-[17%] h-3 w-3 rounded-full bg-[#39BFF8] ring-4 ring-[#39BFF8]/25"><span className="absolute inset-0 animate-ping rounded-full bg-[#39BFF8]" /></span>
                      </div>
                      <PulseMarker {...visualField('hero', 'text')} className="absolute left-[36%] top-[34%] rounded-md border border-[#39BFF8] bg-[#1267E5] px-3 py-1 text-[9px] font-bold text-white shadow-[0_0_20px_rgba(18,103,229,.9)]">{text('hero', 'text')}</PulseMarker>
                      <div className="absolute left-[45%] top-[46%] hidden rounded-lg bg-white p-3 text-[10px] text-[#10233F] shadow-xl md:block">
                        <strong {...visualField('hero', 'text2')} className="block">{text('hero', 'text2')}</strong><strong {...visualField('hero', 'text3')}>{text('hero', 'text3')}</strong><span className="mt-1 block text-slate-500"><span {...visualField('hero', 'label9')}>{text('hero', 'label9')}</span><br /><span {...visualField('hero', 'label10')}>{text('hero', 'label10')}</span></span><span {...visualField('hero', 'label11')} className="mt-2 inline-block rounded bg-emerald-100 px-1.5 py-0.5 text-[8px] text-emerald-700">{text('hero', 'label11')}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200 px-3 py-2 text-[8px] text-slate-500 sm:px-5 sm:text-[10px]">
                      <span {...visualField('hero', 'label12')} className="font-semibold">{text('hero', 'label12')}</span><span className="hidden items-center gap-3 sm:flex"><i className="h-2 w-2 rounded-full bg-[#159AF5]" /><span {...visualField('hero', 'label13')}>{text('hero', 'label13')}</span><i className="h-2 w-2 rounded-full bg-slate-300" /><span {...visualField('hero', 'label14')}>{text('hero', 'label14')}</span><i className="h-2 w-2 rounded-full bg-rose-400" /><span {...visualField('hero', 'label15')}>{text('hero', 'label15')}</span></span><button {...visualField('hero', 'button')} type="button" className="rounded border border-[#1267E5] px-2 py-1 font-bold text-[#1267E5]">{text('hero', 'button')}</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 border-t border-sky-200/20 pt-7 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
                {[
                  [Calendar, ui("Recurring & Ad-hoc"), ui("Flexible scheduling")],
                  [Plane, ui("Aircraft Roster"), ui("Full fleet visibility")],
                  [Clock3, ui("Conflict Detection"), ui("Reduce operational risks")],
                  [Upload, ui("Draft & Publish"), ui("Controlled workflow")]
                ].map(([Icon, title, description]) => {
                  const FeatureIcon = Icon as typeof Calendar;
                  return <div key={title as string} className="flex items-center gap-3 rounded-xl bg-white/5 p-3 text-start"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-sky-300/25 bg-[#1267E5]/15 text-[#39BFF8]"><FeatureIcon size={19} /></span><span><strong className="block text-sm text-white">{title as string}</strong><small className="text-xs text-sky-100/65">{description as string}</small></span></div>;
                })}
              </div>
            </div>
          </div>
        </section>
    ),
    'schedule-deep-dive': (
      <section id="schedule-deep-dive" className="py-20 sm:py-28">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="max-w-3xl mb-16 text-start"
            >
              <span {...visualField('schedule-deep-dive', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('schedule-deep-dive', 'label')}
              </span>
              <h2 {...visualField('schedule-deep-dive', 'heading')} className="text-3xl sm:text-5xl font-bold text-black tracking-tight mb-6">
                {text('schedule-deep-dive', 'heading')}
              </h2>
              <p {...visualField('schedule-deep-dive', 'body')} className="text-lg text-black font-medium leading-relaxed">
                {text('schedule-deep-dive', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="0"
                className="bg-white/70 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 flex items-center justify-center text-[#1267E5] mb-6">
                    <Calendar size={20} aria-hidden="true" />
                  </div>
                  <h3 {...visualField('schedule-deep-dive', 'subheading')} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                    {text('schedule-deep-dive', 'subheading')}
                  </h3>
                  <p {...visualField('schedule-deep-dive', 'body2')} className="text-sm text-gray-600 leading-relaxed">
                    {text('schedule-deep-dive', 'body2')}
                  </p>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="120"
                className="bg-white/70 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 flex items-center justify-center text-[#1267E5] mb-6">
                    <Sliders size={20} aria-hidden="true" />
                  </div>
                  <h3 {...visualField('schedule-deep-dive', 'subheading2')} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                    {text('schedule-deep-dive', 'subheading2')}
                  </h3>
                  <p {...visualField('schedule-deep-dive', 'body3')} className="text-sm text-gray-600 leading-relaxed">
                    {text('schedule-deep-dive', 'body3')}
                  </p>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="240"
                className="bg-white/70 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 flex items-center justify-center text-[#1267E5] mb-6">
                    <Compass size={20} aria-hidden="true" />
                  </div>
                  <h3 {...visualField('schedule-deep-dive', 'subheading3')} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                    {text('schedule-deep-dive', 'subheading3')}
                  </h3>
                  <p {...visualField('schedule-deep-dive', 'body4')} className="text-sm text-gray-600 leading-relaxed">
                    {text('schedule-deep-dive', 'body4')}
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>
    ),
    'schedule-the-way-your-airline-operates': (
      <section {...visualField('schedule-the-way-your-airline-operates', 'text2')} id="schedule-the-way-your-airline-operates" className="py-20 sm:py-32">
          <div {...visualField('schedule-the-way-your-airline-operates', 'text')} className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="max-w-3xl mb-20 text-start"
            >
              <span {...visualField('schedule-the-way-your-airline-operates', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('schedule-the-way-your-airline-operates', 'label')}
              </span>
              <h2 {...visualField('schedule-the-way-your-airline-operates', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('schedule-the-way-your-airline-operates', 'heading')}
              </h2>
              <p {...visualField('schedule-the-way-your-airline-operates', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('schedule-the-way-your-airline-operates', 'body')}
              </p>
            </div>

            <FlightSchedulingCapabilityTabs capabilities={capabilities} />{text('schedule-the-way-your-airline-operates', 'text')}</div>{text('schedule-the-way-your-airline-operates', 'text2')}</section>
    ),
    'manage-change-at-scale': (
      <section id="manage-change-at-scale" className="py-20 sm:py-28">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="max-w-3xl mb-16 text-start"
            >
              <span {...visualField('manage-change-at-scale', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('manage-change-at-scale', 'label')}
              </span>
              <h2 {...visualField('manage-change-at-scale', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('manage-change-at-scale', 'heading')}
              </h2>
              <p {...visualField('manage-change-at-scale', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('manage-change-at-scale', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
              
              <div className="lg:col-span-5 space-y-6">
                {bulkProcessItems.map((item, index) => (
                  <div 
                    key={index} 
                    data-aos="fade-up"
                    data-aos-duration="650"
                    data-aos-delay={index * 100}
                    className="flex gap-4 items-start bg-white/70 backdrop-blur-md p-6 rounded-xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#1267E5] text-white flex items-center justify-center font-bold text-sm shrink-0">
                      {index + 1}
                    </span>
                    <div>
                      <h3 {...visualMember(item, "title")} className="font-bold text-gray-900 text-base mb-1">
                        {item.title}
                      </h3>
                      <p {...visualMember(item, "text")} className="text-xs text-gray-600 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Before-and-After operational track visual representation */}
              <div 
                data-aos="fade-left"
                data-aos-duration="800"
                className="lg:col-span-7 bg-gradient-to-b from-[#071B33] to-[#0D2E55] text-white rounded-2xl p-8 sm:p-12 border border-[#1267E5]/30 shadow-2xl relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#39BFF8]/10 rounded-full blur-[80px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1267E5]/20 rounded-full blur-[80px] pointer-events-none" />
                
                <div className="mb-8 flex justify-between items-center border-b border-white/10 pb-4 relative z-10">
                  <span {...visualField('manage-change-at-scale', 'label2')} className="text-[10px] font-mono tracking-widest text-[#39BFF8] uppercase">{text('manage-change-at-scale', 'label2')}</span>
                  <span {...visualField('manage-change-at-scale', 'label3')} className="text-[10px] font-mono text-[#39BFF8] bg-[#1267E5]/30 px-2.5 py-0.5 rounded border border-[#39BFF8]/30 uppercase font-semibold">
                    {text('manage-change-at-scale', 'label3')}
                  </span>
                </div>

                <div className="space-y-6 my-4 relative z-10">
                  {/* Traditional fragmented updates */}
                  <div className="space-y-2">
                    <span {...visualField('manage-change-at-scale', 'label4')} className="text-[9px] font-mono text-gray-400 block uppercase">{text('manage-change-at-scale', 'label4')}</span>
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-red-300">
                      <div {...visualField('manage-change-at-scale', 'text')} className="p-2.5 border border-red-500/30 bg-red-950/40 rounded-lg">{text('manage-change-at-scale', 'text')}</div>
                      <div {...visualField('manage-change-at-scale', 'text2')} className="p-2.5 border border-red-500/30 bg-red-950/40 rounded-lg">{text('manage-change-at-scale', 'text2')}</div>
                      <div {...visualField('manage-change-at-scale', 'text3')} className="p-2.5 border border-red-500/30 bg-red-950/40 rounded-lg">{text('manage-change-at-scale', 'text3')}</div>
                    </div>
                  </div>

                  <div className="flex justify-center py-1">
                    <RefreshCw size={14} className="text-[#39BFF8]" aria-hidden="true" />
                  </div>

                  {/* Structured change framework */}
                  <div className="space-y-2">
                    <span {...visualField('manage-change-at-scale', 'label5')} className="text-[9px] font-mono text-[#39BFF8] block uppercase font-semibold">{text('manage-change-at-scale', 'label5')}</span>
                    <div {...visualField('manage-change-at-scale', 'text4')} className="p-4 bg-[#1267E5]/20 border border-[#39BFF8]/40 text-[#39BFF8] rounded-xl text-center text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                      {text('manage-change-at-scale', 'text4')}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 mt-6 flex justify-between items-start text-[11px] text-gray-300 leading-relaxed font-mono relative z-10">
                  <span {...visualField('manage-change-at-scale', 'label6')} className="text-[#39BFF8]">{text('manage-change-at-scale', 'label6')}</span>
                  <span {...visualField('manage-change-at-scale', 'label7')} className="text-gray-400">{text('manage-change-at-scale', 'label7')}</span>
                </div>
              </div>

            </div>
          </div>
        </section>
    ),
    'draft-review-and-publish': (
      <section id="draft-review-and-publish" className="py-20 sm:py-28">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="max-w-3xl mb-16 text-start"
            >
              <span {...visualField('draft-review-and-publish', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('draft-review-and-publish', 'label')}
              </span>
              <h2 {...visualField('draft-review-and-publish', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('draft-review-and-publish', 'heading')}
              </h2>
              <p {...visualField('draft-review-and-publish', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('draft-review-and-publish', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {workflowStages.map((stage, sIdx) => (
                <div 
                  key={stage.step} 
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay={sIdx * 120}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between text-start"
                >
                  <div>
                    <span className="text-3xl font-extrabold text-[#1267E5] font-mono block mb-6">{stage.step}</span>
                    <h3 {...visualMember(stage, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                      {stage.title}
                    </h3>
                    <p {...visualMember(stage, "text")} className="text-xs text-gray-600 leading-relaxed">
                      {stage.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div 
              data-aos="zoom-in-up"
              data-aos-duration="650"
              className="bg-white/80 border border-[#1267E5]/20 p-6 rounded-2xl max-w-3xl mx-auto text-center backdrop-blur-sm shadow-xs"
            >
              <p {...visualField('draft-review-and-publish', 'body2')} className="text-xs sm:text-sm text-gray-700 leading-relaxed italic font-medium">
                {text('draft-review-and-publish', 'body2')}
              </p>
            </div>

          </div>
        </section>
    ),
    'workflow': (
      <FlightSchedulingWorkflowSelector stages={connectedStages} section={saved.get('workflow')} />
    ),
    'planning-visibility': (
      <section id="planning-visibility" className="py-20 sm:py-28">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="max-w-3xl mb-16 text-start"
            >
              <span {...visualField('planning-visibility', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                {text('planning-visibility', 'label')}
              </span>
              <h2 {...visualField('planning-visibility', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('planning-visibility', 'heading')}
              </h2>
              <p {...visualField('planning-visibility', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('planning-visibility', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibilityCards.map((card, cIdx) => (
                <div 
                  key={cIdx}
                  data-aos="fade-up"
                  data-aos-duration="650"
                  data-aos-delay={cIdx * 90}
                  className="bg-white/70 backdrop-blur-md p-6 rounded-xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between text-start"
                >
                  <div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-base mb-3">
                      {card.title}
                    </h3>
                    <p {...visualMember(card, "text")} className="text-xs text-gray-600 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'built-around-your-planning-process': (
      <section id="built-around-your-planning-process" className="py-20 sm:py-28">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="max-w-3xl mb-16 text-start"
            >
              <span {...visualField('built-around-your-planning-process', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                {text('built-around-your-planning-process', 'label')}
              </span>
              <h2 {...visualField('built-around-your-planning-process', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('built-around-your-planning-process', 'heading')}
              </h2>
              <p {...visualField('built-around-your-planning-process', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('built-around-your-planning-process', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {configurationPoints.map((point, index) => (
                <div 
                  key={index}
                  data-aos="fade-up"
                  data-aos-duration="650"
                  data-aos-delay={index * 90}
                  className="flex flex-col text-start bg-white/80 backdrop-blur-md p-6 rounded-xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#1267E5] text-white flex items-center justify-center font-bold text-xs mb-4">
                    <span {...visualField('built-around-your-planning-process', 'label2')}>{text('built-around-your-planning-process', 'label2')}</span>{index + 1}
                  </span>
                  <h3 {...visualMember(point, "title")} className="font-bold text-gray-900 text-base mb-2">
                    {point.title}
                  </h3>
                  <p {...visualMember(point, "text")} className="text-xs text-gray-600 leading-relaxed">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="text-center pt-4"
            >
              <Link {...visualField('built-around-your-planning-process', 'link')}
                to="/contact?intent=customization&module=flight-scheduling"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold rounded-lg text-sm sm:text-base transition-colors group shadow-lg shadow-[#1267E5]/25 focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {text('built-around-your-planning-process', 'link')}
                <ArrowRight size={16} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>

          </div>
        </section>
    ),
    'product-visual': (
      <section id="product-visual" className="py-20 sm:py-28">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              className="max-w-3xl mb-16 text-start mx-auto text-center"
            >
              <span {...visualField('product-visual', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                {text('product-visual', 'label')}
              </span>
              <h2 {...visualField('product-visual', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('product-visual', 'heading')}
              </h2>
              <p {...visualField('product-visual', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('product-visual', 'body')}
              </p>
            </div>

            <div 
              data-aos="zoom-in"
              data-aos-duration="850"
              className="max-w-5xl mx-auto"
            >
              <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden p-6">
                <div className="flex justify-between items-center border-b border-gray-200 pb-3.5 mb-6">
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
                  id={visuals.workspace.id}
                  title={visuals.workspace.title}
                  description={visuals.workspace.description}
                  aspectRatio={visuals.workspace.aspectRatio}
                  alt={visuals.workspace.alt}
                  binding={visualImage(visuals.workspace)} imageUrl={visuals.workspace.imageUrl}
                  width={visuals.workspace.width}
                  height={visuals.workspace.height}
                />
              </div>
            </div>

          </div>
        </section>
    ),
    'flight-scheduling-cta-section': (
      <section id="flight-scheduling-cta-section" className="py-20 sm:py-28 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-5xl mx-auto w-full">
            <div 
              className="aviation-cta-bg relative overflow-hidden rounded-3xl p-8 sm:p-14 text-white border border-[#1267E5]/30 shadow-2xl text-center"
            >
              {/* Background glowing decorations */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#39BFF8]/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1267E5]/25 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-3xl mx-auto">
                <span {...visualField('flight-scheduling-cta-section', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/30 text-[#39BFF8] border border-[#1267E5]/40 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono">
                  <Sparkles size={12} className="text-[#39BFF8]" aria-hidden="true" />{text('flight-scheduling-cta-section', 'label')}
                </span>

                <h2 {...visualField('flight-scheduling-cta-section', 'heading')} className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                  {text('flight-scheduling-cta-section', 'heading')}
                </h2>
                <p {...visualField('flight-scheduling-cta-section', 'body')} className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed mb-10">
                  {text('flight-scheduling-cta-section', 'body')}
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 w-full sm:max-w-md mx-auto mb-8">
                  <Link {...visualField('flight-scheduling-cta-section', 'link')}
                    to="/contact?intent=demo&module=flight-scheduling"
                    className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-3.5 rounded-lg text-sm sm:text-base shadow-lg shadow-[#EE1C25]/25 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none"
                  >
                    {text('flight-scheduling-cta-section', 'link')}
                  </Link>
                </div>

                <p {...visualField('flight-scheduling-cta-section', 'body2')} className="text-xs text-gray-300 font-medium tracking-wide">
                  {text('flight-scheduling-cta-section', 'body2')}
                </p>
              </div>
            </div>
          </div>
        </section>
    ),
  };
  const order = new Set([...saved.keys(), ...productContent.sections.map(({ id }) => id)]);

  return (
    <div className="w-full pointer-events-auto min-h-screen font-sans text-gray-900">
        {[...order].filter((id) => Object.hasOwn(blocks, id) && saved.get(id)?.visible !== false).map((id) => (
          <Fragment key={id}>{blocks[id]}</Fragment>
        ))}
      </div>
  );
}
