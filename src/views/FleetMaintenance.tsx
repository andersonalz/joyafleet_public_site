import { visualField, visualMember, visualFields, visualImage, visualImageCopy } from '../content/visual-binding';
import { productUi } from '../content/product-ui';
import { Fragment, type ReactNode as ProductBlock } from 'react';
import { PRODUCT_CONTENT as productContent } from '../content/product-pages/fleet-maintenance';
import { productVisuals, productText } from '../content/product-copy';
import type { ContentDocument } from '../content/site-contract';
import React from 'react';
import Image from 'next/image';
import Link from '../components/RouterLink';
import { FleetHeroSelector } from '../components/FleetHeroSelector';
import { HeroBackground } from '../components/HeroBackground';
import {
  Plane,
  ChevronRight,
  Check,
  ArrowRight,
  Layers,
  Wrench,
  Activity,
  Calendar,
  AlertTriangle,
  Clock,
  Users,
  Sliders,
  Sparkles,
  Radio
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
    return <Image {...binding} id={id} src={imageUrl} alt={alt} width={width ?? 1200} height={height ?? 750} sizes="(max-width: 1024px) calc(100vw - 4rem), 58vw" className={`h-auto w-full object-cover rounded-xl border border-gray-200/80 shadow-md ${aspectClass}`} />;
  }

  if (imageUrl) {
    return (
      <img
        {...binding}
        id={id}
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-auto object-cover rounded-xl border border-gray-200/80 shadow-md ${aspectClass}`}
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
      className={`relative w-full overflow-hidden rounded-xl border border-[#1267E5]/30 bg-gradient-to-b from-[#071B33] to-[#0A2240] p-6 flex flex-col justify-between text-white shadow-inner ${aspectClass}`}
    >
      <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
      
      <div className="z-10">
        <span className="text-[11px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-1 font-semibold">{ui("JOYA FLEET PRODUCT WORKSPACE")}</span>
        <h4 {...visualImageCopy(binding, 'title')} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
          {title}
        </h4>
      </div>

      <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
        <p {...visualImageCopy(binding, 'description')} className="text-[11px] text-gray-200 font-medium leading-relaxed max-w-sm">
          {description}
        </p>
        {children ? (
          children
        ) : (
          <div className="space-y-1.5 pt-2">
            <div className="h-1.5 w-11/12 bg-[#1267E5]/60 rounded" />
            <div className="h-1.5 w-8/12 bg-[#39BFF8]/40 rounded" />
          </div>
        )}
      </div>

      <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[10px] text-[#39BFF8] font-mono z-10">
        <span>{ui("JOYA FLEET PRODUCT WORKSPACE")}</span>
        <span>{ui("CONNECTED FLEET PLANNING CONTEXT")}</span>
      </div>
    </div>
  );
}

const FLEET_MAINTENANCE_VISUALS: Record<string, ProductVisual> = {
  identity: {
    id: "fleet-identity-view",
    title: "Aircraft Identity & Structure",
    description: "Aircraft identity, type, registration and home-base information within a structured operational profile.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the Joya Fleet aircraft profiles and fleet structure interface",
  },
  capacity: {
    id: "fleet-capacity-view",
    title: "Operational Aircraft Information",
    description: "Selected aircraft characteristics and supporting reference information for fleet planning.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the Joya Fleet operational aircraft information interface",
  },
  performance: {
    id: "fleet-performance-view",
    title: "Aircraft Planning Context",
    description: "Aircraft status, planned activity and supporting records available during operational coordination.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the Joya Fleet aircraft planning context interface",
  },
  defaults: {
    id: "fleet-defaults-view",
    title: "Aircraft Operational Defaults",
    description: "Selected planning defaults and operational settings configured around documented airline procedures.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the Joya Fleet aircraft operational defaults interface",
  },
  workspace: {
    id: "fleet-workspace-view",
    title: "Fleet & Maintenance Planning Workspace",
    description: "Aircraft profiles, status, planned flights, scheduled maintenance, AOG periods and work-order information in one connected workspace.",
    aspectRatio: "16:9",
    alt: "Product visual reserved for the Joya Fleet fleet and maintenance planning workspace interface",
    imageUrl: "/images/fleet-maintenance-interface.png",
    width: 1920,
    height: 902,
  }
};

interface CapabilityBlock {
  title: string;
  description: string;
  points: string[];
  visual: ProductVisual;
}

interface ValueCard {
  title: string;
  text: string;
  icon: React.ReactNode;
}

interface ActivityCard {
  title: string;
  text: string;
}

interface WorkflowStage {
  step: string;
  title: string;
  text: string;
}

interface RoleCard {
  title: string;
  description: string;
  areas: string[];
}

interface ConnectedModule {
  title: string;
  text: string;
  destination: string;
}

export default function FleetMaintenance({ document = productContent, locale = 'en' }: { document?: ContentDocument; locale?: 'en' | 'fa' }) {
  const ui = (value: string) => productUi(value, locale);
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const visuals = productVisuals(FLEET_MAINTENANCE_VISUALS, saved.get('product-visual'), productContent.sections.find((section) => section.id === 'product-visual'), locale);
  const text = (id: string, key: string) => productText(saved.get(id), productContent, id, key);
  // Section 2 Data
  const challengeCards: ValueCard[] = [
    {
      title: text('the-fleet-planning-challenge', 'challengeCards.1.title'),
      text: text('the-fleet-planning-challenge', 'challengeCards.1.text'),
      icon: <Plane size={20} className="text-gray-950" />
    , ...visualFields({ "title": ['the-fleet-planning-challenge', 'challengeCards.1.title'], "text": ['the-fleet-planning-challenge', 'challengeCards.1.text'] }), },
    {
      title: text('the-fleet-planning-challenge', 'challengeCards.2.title'),
      text: text('the-fleet-planning-challenge', 'challengeCards.2.text'),
      icon: <Layers size={20} className="text-gray-950" />
    , ...visualFields({ "title": ['the-fleet-planning-challenge', 'challengeCards.2.title'], "text": ['the-fleet-planning-challenge', 'challengeCards.2.text'] }), },
    {
      title: text('the-fleet-planning-challenge', 'challengeCards.3.title'),
      text: text('the-fleet-planning-challenge', 'challengeCards.3.text'),
      icon: <Wrench size={20} className="text-gray-950" />
    , ...visualFields({ "title": ['the-fleet-planning-challenge', 'challengeCards.3.title'], "text": ['the-fleet-planning-challenge', 'challengeCards.3.text'] }), }
  ];

  // Section 3 Data
  const capabilities: CapabilityBlock[] = [
    {
      title: text('operational-aircraft-profiles', 'capabilities.1.title'),
      description: text('operational-aircraft-profiles', 'capabilities.1.description'),
      points: [
        text('operational-aircraft-profiles', 'capabilities.1.points.1'),
        text('operational-aircraft-profiles', 'capabilities.1.points.2'),
        text('operational-aircraft-profiles', 'capabilities.1.points.3'),
        text('operational-aircraft-profiles', 'capabilities.1.points.4')
      ],
      visual: visuals.identity
    , ...visualFields({ "title": ['operational-aircraft-profiles', 'capabilities.1.title'], "description": ['operational-aircraft-profiles', 'capabilities.1.description'] , "points.0": ['operational-aircraft-profiles', 'capabilities.1.points.1'], "points.1": ['operational-aircraft-profiles', 'capabilities.1.points.2'], "points.2": ['operational-aircraft-profiles', 'capabilities.1.points.3'], "points.3": ['operational-aircraft-profiles', 'capabilities.1.points.4'] }), },
    {
      title: text('operational-aircraft-profiles', 'capabilities.2.title'),
      description: text('operational-aircraft-profiles', 'capabilities.2.description'),
      points: [
        text('operational-aircraft-profiles', 'capabilities.2.points.1'),
        text('operational-aircraft-profiles', 'capabilities.2.points.2'),
        text('operational-aircraft-profiles', 'capabilities.2.points.3'),
        text('operational-aircraft-profiles', 'capabilities.2.points.4')
      ],
      visual: visuals.capacity
    , ...visualFields({ "title": ['operational-aircraft-profiles', 'capabilities.2.title'], "description": ['operational-aircraft-profiles', 'capabilities.2.description'] , "points.0": ['operational-aircraft-profiles', 'capabilities.2.points.1'], "points.1": ['operational-aircraft-profiles', 'capabilities.2.points.2'], "points.2": ['operational-aircraft-profiles', 'capabilities.2.points.3'], "points.3": ['operational-aircraft-profiles', 'capabilities.2.points.4'] }), },
    {
      title: text('operational-aircraft-profiles', 'capabilities.3.title'),
      description: text('operational-aircraft-profiles', 'capabilities.3.description'),
      points: [
        text('operational-aircraft-profiles', 'capabilities.3.points.1'),
        text('operational-aircraft-profiles', 'capabilities.3.points.2'),
        text('operational-aircraft-profiles', 'capabilities.3.points.3'),
        text('operational-aircraft-profiles', 'capabilities.3.points.4')
      ],
      visual: visuals.performance
    , ...visualFields({ "title": ['operational-aircraft-profiles', 'capabilities.3.title'], "description": ['operational-aircraft-profiles', 'capabilities.3.description'] , "points.0": ['operational-aircraft-profiles', 'capabilities.3.points.1'], "points.1": ['operational-aircraft-profiles', 'capabilities.3.points.2'], "points.2": ['operational-aircraft-profiles', 'capabilities.3.points.3'], "points.3": ['operational-aircraft-profiles', 'capabilities.3.points.4'] }), },
    {
      title: text('operational-aircraft-profiles', 'capabilities.4.title'),
      description: text('operational-aircraft-profiles', 'capabilities.4.description'),
      points: [
        text('operational-aircraft-profiles', 'capabilities.4.points.1'),
        text('operational-aircraft-profiles', 'capabilities.4.points.2'),
        text('operational-aircraft-profiles', 'capabilities.4.points.3'),
        text('operational-aircraft-profiles', 'capabilities.4.points.4')
      ],
      visual: visuals.defaults
    , ...visualFields({ "title": ['operational-aircraft-profiles', 'capabilities.4.title'], "description": ['operational-aircraft-profiles', 'capabilities.4.description'] , "points.0": ['operational-aircraft-profiles', 'capabilities.4.points.1'], "points.1": ['operational-aircraft-profiles', 'capabilities.4.points.2'], "points.2": ['operational-aircraft-profiles', 'capabilities.4.points.3'], "points.3": ['operational-aircraft-profiles', 'capabilities.4.points.4'] }), }
  ];

  // Section 4 Data
  const availabilityCards: ActivityCard[] = [
    {
      title: text('aircraft-availability-in-context', 'availabilityCards.1.title'),
      text: text('aircraft-availability-in-context', 'availabilityCards.1.text')
    , ...visualFields({ "title": ['aircraft-availability-in-context', 'availabilityCards.1.title'], "text": ['aircraft-availability-in-context', 'availabilityCards.1.text'] }), },
    {
      title: text('aircraft-availability-in-context', 'availabilityCards.2.title'),
      text: text('aircraft-availability-in-context', 'availabilityCards.2.text')
    , ...visualFields({ "title": ['aircraft-availability-in-context', 'availabilityCards.2.title'], "text": ['aircraft-availability-in-context', 'availabilityCards.2.text'] }), },
    {
      title: text('aircraft-availability-in-context', 'availabilityCards.3.title'),
      text: text('aircraft-availability-in-context', 'availabilityCards.3.text')
    , ...visualFields({ "title": ['aircraft-availability-in-context', 'availabilityCards.3.title'], "text": ['aircraft-availability-in-context', 'availabilityCards.3.text'] }), },
    {
      title: text('aircraft-availability-in-context', 'availabilityCards.4.title'),
      text: text('aircraft-availability-in-context', 'availabilityCards.4.text')
    , ...visualFields({ "title": ['aircraft-availability-in-context', 'availabilityCards.4.title'], "text": ['aircraft-availability-in-context', 'availabilityCards.4.text'] }), }
  ];

  // Section 5 Data - Maintenance Planning Capabilities
  const maintenanceCapabilities = [
    {
      title: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.1.title'),
      description: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.1.description'),
      labels: [ui("Planned start"), ui("Planned end"), ui("Aircraft"), ui("Planning status")]
    , ...visualFields({ "title": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.1.title'], "description": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.1.description'] }), },
    {
      title: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.2.title'),
      description: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.2.description'),
      labels: [ui("Work-order information"), ui("Open status"), ui("Completed status"), ui("Supporting notes")]
    , ...visualFields({ "title": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.2.title'], "description": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.2.description'] }), },
    {
      title: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.3.title'),
      description: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.3.description'),
      labels: [ui("Maintenance location"), ui("Planning information"), ui("Aircraft context"), ui("Supporting records")]
    , ...visualFields({ "title": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.3.title'], "description": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.3.description'] }), },
    {
      title: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.4.title'),
      description: text('maintenance-planning-alongside-operations', 'maintenanceCapabilities.4.description'),
      labels: [ui("Notes"), ui("Tags"), ui("Attachments"), ui("Supporting documents")]
    , ...visualFields({ "title": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.4.title'], "description": ['maintenance-planning-alongside-operations', 'maintenanceCapabilities.4.description'] }), }
  ];

  // Section 6 Data - AOG
  const aogItems = [
    {
      title: text('aog-visibility', 'aogItems.1.title'),
      text: text('aog-visibility', 'aogItems.1.text')
    , ...visualFields({ "title": ['aog-visibility', 'aogItems.1.title'], "text": ['aog-visibility', 'aogItems.1.text'] }), },
    {
      title: text('aog-visibility', 'aogItems.2.title'),
      text: text('aog-visibility', 'aogItems.2.text')
    , ...visualFields({ "title": ['aog-visibility', 'aogItems.2.title'], "text": ['aog-visibility', 'aogItems.2.text'] }), },
    {
      title: text('aog-visibility', 'aogItems.3.title'),
      text: text('aog-visibility', 'aogItems.3.text')
    , ...visualFields({ "title": ['aog-visibility', 'aogItems.3.title'], "text": ['aog-visibility', 'aogItems.3.text'] }), }
  ];

  // Section 7 Data - Maintenance status and limits
  const limitCards = [
    {
      title: text('maintenance-status-and-limit-context', 'limitCards.1.title'),
      text: text('maintenance-status-and-limit-context', 'limitCards.1.text')
    , ...visualFields({ "title": ['maintenance-status-and-limit-context', 'limitCards.1.title'], "text": ['maintenance-status-and-limit-context', 'limitCards.1.text'] }), },
    {
      title: text('maintenance-status-and-limit-context', 'limitCards.2.title'),
      text: text('maintenance-status-and-limit-context', 'limitCards.2.text')
    , ...visualFields({ "title": ['maintenance-status-and-limit-context', 'limitCards.2.title'], "text": ['maintenance-status-and-limit-context', 'limitCards.2.text'] }), },
    {
      title: text('maintenance-status-and-limit-context', 'limitCards.3.title'),
      text: text('maintenance-status-and-limit-context', 'limitCards.3.text')
    , ...visualFields({ "title": ['maintenance-status-and-limit-context', 'limitCards.3.title'], "text": ['maintenance-status-and-limit-context', 'limitCards.3.text'] }), },
    {
      title: text('maintenance-status-and-limit-context', 'limitCards.4.title'),
      text: text('maintenance-status-and-limit-context', 'limitCards.4.text')
    , ...visualFields({ "title": ['maintenance-status-and-limit-context', 'limitCards.4.title'], "text": ['maintenance-status-and-limit-context', 'limitCards.4.text'] }), }
  ];

  // Section 8 Data - Stages
  const workflowStages: WorkflowStage[] = [
    {
      step: "01",
      title: text('connected-to-flight-planning', 'workflowStages.1.title'),
      text: text('connected-to-flight-planning', 'workflowStages.1.text')
    , ...visualFields({ "title": ['connected-to-flight-planning', 'workflowStages.1.title'], "text": ['connected-to-flight-planning', 'workflowStages.1.text'] }), },
    {
      step: "02",
      title: text('connected-to-flight-planning', 'workflowStages.2.title'),
      text: text('connected-to-flight-planning', 'workflowStages.2.text')
    , ...visualFields({ "title": ['connected-to-flight-planning', 'workflowStages.2.title'], "text": ['connected-to-flight-planning', 'workflowStages.2.text'] }), },
    {
      step: "03",
      title: text('connected-to-flight-planning', 'workflowStages.3.title'),
      text: text('connected-to-flight-planning', 'workflowStages.3.text')
    , ...visualFields({ "title": ['connected-to-flight-planning', 'workflowStages.3.title'], "text": ['connected-to-flight-planning', 'workflowStages.3.text'] }), },
    {
      step: "04",
      title: text('connected-to-flight-planning', 'workflowStages.4.title'),
      text: text('connected-to-flight-planning', 'workflowStages.4.text')
    , ...visualFields({ "title": ['connected-to-flight-planning', 'workflowStages.4.title'], "text": ['connected-to-flight-planning', 'workflowStages.4.text'] }), },
    {
      step: "05",
      title: text('connected-to-flight-planning', 'workflowStages.5.title'),
      text: text('connected-to-flight-planning', 'workflowStages.5.text')
    , ...visualFields({ "title": ['connected-to-flight-planning', 'workflowStages.5.title'], "text": ['connected-to-flight-planning', 'workflowStages.5.text'] }), }
  ];

  // Section 9 Data - Role-based
  const roleCards: RoleCard[] = [
    {
      title: text('fleet-visibility-for-different-roles', 'roleCards.1.title'),
      description: text('fleet-visibility-for-different-roles', 'roleCards.1.description'),
      areas: [ui("Fleet visibility"), ui("Aircraft status"), ui("Reports")]
    , ...visualFields({ "title": ['fleet-visibility-for-different-roles', 'roleCards.1.title'], "description": ['fleet-visibility-for-different-roles', 'roleCards.1.description'] }), },
    {
      title: text('fleet-visibility-for-different-roles', 'roleCards.2.title'),
      description: text('fleet-visibility-for-different-roles', 'roleCards.2.description'),
      areas: [ui("Aircraft assignment"), ui("Availability context"), ui("Flight scheduling")]
    , ...visualFields({ "title": ['fleet-visibility-for-different-roles', 'roleCards.2.title'], "description": ['fleet-visibility-for-different-roles', 'roleCards.2.description'] }), },
    {
      title: text('fleet-visibility-for-different-roles', 'roleCards.3.title'),
      description: text('fleet-visibility-for-different-roles', 'roleCards.3.description'),
      areas: [ui("Aircraft status"), ui("Operational records"), ui("Maintenance visibility")]
    , ...visualFields({ "title": ['fleet-visibility-for-different-roles', 'roleCards.3.title'], "description": ['fleet-visibility-for-different-roles', 'roleCards.3.description'] }), },
    {
      title: text('fleet-visibility-for-different-roles', 'roleCards.4.title'),
      description: text('fleet-visibility-for-different-roles', 'roleCards.4.description'),
      areas: [ui("Maintenance activity"), ui("AOG periods"), ui("Work orders")]
    , ...visualFields({ "title": ['fleet-visibility-for-different-roles', 'roleCards.4.title'], "description": ['fleet-visibility-for-different-roles', 'roleCards.4.description'] }), }
  ];

  // Section 10 Data
  const connectedModules: ConnectedModule[] = [
    {
      title: text('connected-across-the-platform', 'connectedModules.1.title'),
      text: text('connected-across-the-platform', 'connectedModules.1.text'),
      destination: "/products/flight-scheduling"
    , ...visualFields({ "title": ['connected-across-the-platform', 'connectedModules.1.title'], "text": ['connected-across-the-platform', 'connectedModules.1.text'] }), },
    {
      title: text('connected-across-the-platform', 'connectedModules.2.title'),
      text: text('connected-across-the-platform', 'connectedModules.2.text'),
      destination: "/products/operations-dispatch"
    , ...visualFields({ "title": ['connected-across-the-platform', 'connectedModules.2.title'], "text": ['connected-across-the-platform', 'connectedModules.2.text'] }), },
    {
      title: text('connected-across-the-platform', 'connectedModules.3.title'),
      text: text('connected-across-the-platform', 'connectedModules.3.text'),
      destination: "/products/crew-management-ftl"
    , ...visualFields({ "title": ['connected-across-the-platform', 'connectedModules.3.title'], "text": ['connected-across-the-platform', 'connectedModules.3.text'] }), },
    {
      title: text('connected-across-the-platform', 'connectedModules.4.title'),
      text: text('connected-across-the-platform', 'connectedModules.4.text'),
      destination: "/products/reporting-analytics"
    , ...visualFields({ "title": ['connected-across-the-platform', 'connectedModules.4.title'], "text": ['connected-across-the-platform', 'connectedModules.4.text'] }), },
    {
      title: text('connected-across-the-platform', 'connectedModules.5.title'),
      text: text('connected-across-the-platform', 'connectedModules.5.text'),
      destination: "/products/integrations"
    , ...visualFields({ "title": ['connected-across-the-platform', 'connectedModules.5.title'], "text": ['connected-across-the-platform', 'connectedModules.5.text'] }), }
  ];

  // Section 11 Data
  const customizationCards = [
    {
      title: text('configured-around-your-fleet', 'customizationCards.1.title'),
      text: text('configured-around-your-fleet', 'customizationCards.1.text')
    , ...visualFields({ "title": ['configured-around-your-fleet', 'customizationCards.1.title'], "text": ['configured-around-your-fleet', 'customizationCards.1.text'] }), },
    {
      title: text('configured-around-your-fleet', 'customizationCards.2.title'),
      text: text('configured-around-your-fleet', 'customizationCards.2.text')
    , ...visualFields({ "title": ['configured-around-your-fleet', 'customizationCards.2.title'], "text": ['configured-around-your-fleet', 'customizationCards.2.text'] }), },
    {
      title: text('configured-around-your-fleet', 'customizationCards.3.title'),
      text: text('configured-around-your-fleet', 'customizationCards.3.text')
    , ...visualFields({ "title": ['configured-around-your-fleet', 'customizationCards.3.title'], "text": ['configured-around-your-fleet', 'customizationCards.3.text'] }), },
    {
      title: text('configured-around-your-fleet', 'customizationCards.4.title'),
      text: text('configured-around-your-fleet', 'customizationCards.4.text')
    , ...visualFields({ "title": ['configured-around-your-fleet', 'customizationCards.4.title'], "text": ['configured-around-your-fleet', 'customizationCards.4.text'] }), }
  ];

  const blocks: Record<string, ProductBlock> = {
    'hero': (
      <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0">
          <HeroBackground />
          <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
            
            {/* Elegant Breadcrumb */}
            <nav aria-label={ui("Breadcrumb")} className="inline-flex items-center gap-2 mb-8 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
              <Link {...visualField('hero', 'link')} to="/products" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
              <ChevronRight size={10} aria-hidden="true" className="rtl:rotate-180 text-blue-300" />
              <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              <div className="lg:col-span-7 flex flex-col items-start text-start bg-white/95 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 rounded-3xl border border-white/80 shadow-2xl shadow-[#071E3D]/40 text-gray-900">
                <span {...visualField('hero', 'label2')}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-5 font-mono"
                >
                  <Plane size={12} aria-hidden="true" className="text-[#1267E5]" />{text('hero', 'label2')}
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
                      to="/contact?intent=demo&module=fleet-maintenance"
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
                    {[ui("Aircraft profiles"), ui("Fleet availability"), ui("Maintenance planning"), ui("AOG visibility")].map((tag) => (
                      <span key={tag} className="text-xs text-[#1267E5] font-semibold tracking-wide font-mono uppercase bg-[#1267E5]/5 px-2.5 py-0.5 rounded-md border border-[#1267E5]/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <FleetHeroSelector />

            </div>
          </div>
        </section>
    ),
    'the-fleet-planning-challenge': (
      <section id="the-fleet-planning-challenge" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('the-fleet-planning-challenge', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Plane size={12} className="text-[#1267E5]" aria-hidden="true" />{text('the-fleet-planning-challenge', 'label')}
              </span>
              <h2 {...visualField('the-fleet-planning-challenge', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('the-fleet-planning-challenge', 'heading')}
              </h2>
              <p {...visualField('the-fleet-planning-challenge', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-3">
                {text('the-fleet-planning-challenge', 'body')}
              </p>
              <p {...visualField('the-fleet-planning-challenge', 'body2')} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {text('the-fleet-planning-challenge', 'body2')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {challengeCards.map((card, idx) => (
                <div key={idx} className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 flex items-center justify-center text-[#1267E5] mb-5 border border-[#1267E5]/20">
                      {card.icon}
                    </div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                      {card.title}
                    </h3>
                    <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'operational-aircraft-profiles': (
      <section id="operational-aircraft-profiles" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('operational-aircraft-profiles', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Plane size={12} className="text-[#1267E5]" aria-hidden="true" />{text('operational-aircraft-profiles', 'label')}
              </span>
              <h2 {...visualField('operational-aircraft-profiles', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('operational-aircraft-profiles', 'heading')}
              </h2>
              <p {...visualField('operational-aircraft-profiles', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('operational-aircraft-profiles', 'body')}
              </p>
            </div>

            <div className="space-y-20">
              {capabilities.map((cap, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} flex flex-col items-start text-start`}>
                      <span className="text-xs font-bold text-[#1267E5] font-mono mb-2.5 uppercase tracking-wider"><span {...visualField('operational-aircraft-profiles', 'label2')}>{text('operational-aircraft-profiles', 'label2')}</span>{idx + 1}</span>
                      <h3 {...visualMember(cap, "title")} className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-3">
                        {cap.title}
                      </h3>
                      <p {...visualMember(cap, "description")} className="text-base text-gray-700 leading-relaxed mb-6">
                        {cap.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-6">
                        {cap.points.map((point, pIdx) => (
                          <div key={pIdx} className="flex gap-2.5 items-center text-sm font-semibold text-gray-800">
                            <div className="w-5 h-5 rounded-md bg-[#1267E5]/10 flex items-center justify-center shrink-0 border border-[#1267E5]/20 text-[#1267E5]">
                              <Check size={12} aria-hidden="true" />
                            </div>
                            <span {...visualMember(cap, "points." + pIdx)}>{point}</span>
                          </div>
                        ))}
                      </div>

                      <div {...visualField('operational-aircraft-profiles', 'text')} className="px-4 py-2.5 bg-white/80 backdrop-blur-md border-s-2 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r-lg shadow-2xs">
                        {text('operational-aircraft-profiles', 'text')}
                      </div>
                    </div>

                    {/* Visual Container */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} w-full`}>
                      <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
                        <div className="flex justify-between items-center border-b border-gray-200/80 pb-3 mb-5">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                          </div>
                          <span {...visualField('operational-aircraft-profiles', 'label3')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                            {text('operational-aircraft-profiles', 'label3')}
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

                  </div>
                );
              })}
            </div>

          </div>
        </section>
    ),
    'aircraft-availability-in-context': (
      <section id="aircraft-availability-in-context" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('aircraft-availability-in-context', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Activity size={12} className="text-[#1267E5]" aria-hidden="true" />{text('aircraft-availability-in-context', 'label')}
              </span>
              <h2 {...visualField('aircraft-availability-in-context', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('aircraft-availability-in-context', 'heading')}
              </h2>
              <p {...visualField('aircraft-availability-in-context', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('aircraft-availability-in-context', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {availabilityCards.map((card, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block"><span {...visualField('aircraft-availability-in-context', 'label2')}>{text('aircraft-availability-in-context', 'label2')}</span>{idx + 1}</span>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg mb-2.5">
                      {card.title}
                    </h3>
                    <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="max-w-3xl">
              <div {...visualField('aircraft-availability-in-context', 'text')} className="px-5 py-4 bg-white/80 backdrop-blur-md border-s-4 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r-xl shadow-xs leading-relaxed">
                <span {...visualField('aircraft-availability-in-context', 'label3')} className="font-bold text-gray-900 block mb-1">{text('aircraft-availability-in-context', 'label3')}</span>
                {text('aircraft-availability-in-context', 'text')}
              </div>
            </div>

          </div>
        </section>
    ),
    'maintenance-planning-alongside-operations': (
      <section id="maintenance-planning-alongside-operations" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('maintenance-planning-alongside-operations', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Wrench size={12} className="text-[#1267E5]" aria-hidden="true" />{text('maintenance-planning-alongside-operations', 'label')}
              </span>
              <h2 {...visualField('maintenance-planning-alongside-operations', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('maintenance-planning-alongside-operations', 'heading')}
              </h2>
              <p {...visualField('maintenance-planning-alongside-operations', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('maintenance-planning-alongside-operations', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
              
              <div className="lg:col-span-5 grid grid-cols-1 gap-4 sm:gap-5">
                {maintenanceCapabilities.map((item, index) => (
                  <div key={index} className="flex gap-4 items-start p-5 bg-white/80 backdrop-blur-md rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs">
                    <div className="p-2.5 bg-[#1267E5]/10 rounded-xl text-[#1267E5] shrink-0 border border-[#1267E5]/20">
                      <Wrench size={18} aria-hidden="true" className="text-[#1267E5]" />
                    </div>
                    <div>
                      <h4 {...visualMember(item, "title")} className="font-bold text-gray-900 text-base mb-1.5">{item.title}</h4>
                      <p {...visualMember(item, "description")} className="text-xs text-gray-600 leading-relaxed mb-2.5">{item.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.labels.map((lbl, lIdx) => (
                          <span key={lIdx} className="text-[10px] font-mono bg-[#1267E5]/10 border border-[#1267E5]/20 text-[#1267E5] px-2 py-0.5 rounded font-semibold">
                            {lbl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Maintenance Planning Workspace Visual */}
              <div className="lg:col-span-7">
                <div className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
                  <div className="flex justify-between items-center border-b border-gray-200/80 pb-3 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    </div>
                    <span {...visualField('maintenance-planning-alongside-operations', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                      {text('maintenance-planning-alongside-operations', 'label2')}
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
                  >
                    <div className="grid grid-cols-4 gap-2 pt-2">
                      {Array.from({ length: 4 }).map((_, colIdx) => (
                        <div key={colIdx} className="space-y-1.5">
                          <div className="h-3 bg-white/10 rounded flex items-center justify-center text-[8px] font-mono text-[#39BFF8]">
                            <span {...visualField('maintenance-planning-alongside-operations', 'text')}>{text('maintenance-planning-alongside-operations', 'text')}</span>{colIdx + 1}
                          </div>
                          <div className={`h-6 rounded flex items-center justify-center p-1 ${
                            colIdx === 1 ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300' :
                            colIdx === 2 ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300' :
                            'bg-[#1267E5]/20 border border-[#1267E5]/40 text-[#39BFF8]'
                          }`}>
                            <span className="text-[8px] font-semibold uppercase tracking-widest font-mono text-center">
                              {colIdx === 0 ? ui("PLANNED") :
                               colIdx === 1 ? ui("OPEN") :
                               colIdx === 2 ? ui("COMPLETED") : ui("RECORD")}
                            </span>
                          </div>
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
    'aog-visibility': (
      <section id="aog-visibility" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('aog-visibility', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <AlertTriangle size={12} className="text-[#1267E5]" aria-hidden="true" />{text('aog-visibility', 'label')}
              </span>
              <h2 {...visualField('aog-visibility', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('aog-visibility', 'heading')}
              </h2>
              <p {...visualField('aog-visibility', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('aog-visibility', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {aogItems.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs"
                >
                  <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2.5 block"><span {...visualField('aog-visibility', 'label2')}>{text('aog-visibility', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(item, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                    {item.title}
                  </h3>
                  <p {...visualMember(item, "text")} className="text-sm text-gray-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="max-w-3xl">
              <div {...visualField('aog-visibility', 'text')} className="px-5 py-4 bg-white/80 backdrop-blur-md border-s-4 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r-xl shadow-xs leading-relaxed">
                <span {...visualField('aog-visibility', 'label3')} className="font-bold text-gray-900 block mb-1">{text('aog-visibility', 'label3')}</span>
                {text('aog-visibility', 'text')}
              </div>
            </div>

          </div>
        </section>
    ),
    'maintenance-status-and-limit-context': (
      <section id="maintenance-status-and-limit-context" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('maintenance-status-and-limit-context', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Clock size={12} className="text-[#1267E5]" aria-hidden="true" />{text('maintenance-status-and-limit-context', 'label')}
              </span>
              <h2 {...visualField('maintenance-status-and-limit-context', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('maintenance-status-and-limit-context', 'heading')}
              </h2>
              <p {...visualField('maintenance-status-and-limit-context', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('maintenance-status-and-limit-context', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {limitCards.map((card, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs"
                >
                  <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block"><span {...visualField('maintenance-status-and-limit-context', 'label2')}>{text('maintenance-status-and-limit-context', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg mb-2.5">
                    {card.title}
                  </h3>
                  <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'connected-to-flight-planning': (
      <section id="connected-to-flight-planning" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('connected-to-flight-planning', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Calendar size={12} className="text-[#1267E5]" aria-hidden="true" />{text('connected-to-flight-planning', 'label')}
              </span>
              <h2 {...visualField('connected-to-flight-planning', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('connected-to-flight-planning', 'heading')}
              </h2>
              <p {...visualField('connected-to-flight-planning', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('connected-to-flight-planning', 'body')}
              </p>
            </div>

            {/* Stage Workflow: Horizontal on Desktop, Vertical on Mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-10">
              {workflowStages.map((stage, idx) => (
                <div 
                  key={idx}
                  className="relative bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider"><span {...visualField('connected-to-flight-planning', 'label2')}>{text('connected-to-flight-planning', 'label2')}</span>{stage.step}</span>
                      {idx < 4 && (
                        <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 bg-white p-1 rounded-full border border-[#1267E5]/30 shadow-xs text-[#1267E5] items-center justify-center">
                          <ArrowRight size={12} aria-hidden="true" className="rtl:rotate-180" />
                        </div>
                      )}
                    </div>
                    <h3 {...visualMember(stage, "title")} className="font-bold text-gray-900 text-base mb-2">
                      {stage.title}
                    </h3>
                    <p {...visualMember(stage, "text")} className="text-xs text-gray-600 leading-relaxed">
                      {stage.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/products/flight-scheduling"
                className="bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold px-6 py-3 rounded-lg text-sm transition-all shadow-md shadow-[#1267E5]/20 flex items-center gap-2 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span {...visualField('connected-to-flight-planning', 'label3')}>{text('connected-to-flight-planning', 'label3')}</span>
                <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>

          </div>
        </section>
    ),
    'fleet-visibility-for-different-roles': (
      <section id="fleet-visibility-for-different-roles" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('fleet-visibility-for-different-roles', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Users size={12} className="text-[#1267E5]" aria-hidden="true" />{text('fleet-visibility-for-different-roles', 'label')}
              </span>
              <h2 {...visualField('fleet-visibility-for-different-roles', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('fleet-visibility-for-different-roles', 'heading')}
              </h2>
              <p {...visualField('fleet-visibility-for-different-roles', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('fleet-visibility-for-different-roles', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roleCards.map((role, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span {...visualField('fleet-visibility-for-different-roles', 'label2')} className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block">{text('fleet-visibility-for-different-roles', 'label2')}</span>
                    <h3 {...visualMember(role, "title")} className="font-bold text-gray-900 text-xl mb-2.5">
                      {role.title}
                    </h3>
                    <p {...visualMember(role, "description")} className="text-sm text-gray-600 leading-relaxed mb-5">
                      {role.description}
                    </p>
                  </div>
                  <div>
                    <span {...visualField('fleet-visibility-for-different-roles', 'label3')} className="text-[10px] font-mono tracking-wider uppercase block mb-2.5 text-[#1267E5] font-bold">{text('fleet-visibility-for-different-roles', 'label3')}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {role.areas.map((area, aIdx) => (
                        <span key={aIdx} className="text-xs bg-[#1267E5]/10 text-[#1267E5] font-semibold px-3 py-1 rounded-full border border-[#1267E5]/20">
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
                <Sparkles size={12} className="text-[#1267E5]" aria-hidden="true" />{text('connected-across-the-platform', 'label')}
              </span>
              <h2 {...visualField('connected-across-the-platform', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('connected-across-the-platform', 'heading')}
              </h2>
              <p {...visualField('connected-across-the-platform', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('connected-across-the-platform', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
              {connectedModules.map((module, idx) => (
                <Link
                  key={idx}
                  to={module.destination}
                  className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 hover:shadow-lg transition-all shadow-xs flex flex-col justify-between group focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:outline-none"
                >
                  <div>
                    <h3 {...visualMember(module, "title")} className="font-bold text-gray-900 text-base mb-2 group-hover:text-[#1267E5] transition-colors">
                      {module.title}
                    </h3>
                    <p {...visualMember(module, "text")} className="text-xs text-gray-600 leading-relaxed">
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
    'configured-around-your-fleet': (
      <section id="configured-around-your-fleet" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('configured-around-your-fleet', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Sliders size={12} className="text-[#1267E5]" aria-hidden="true" />{text('configured-around-your-fleet', 'label')}
              </span>
              <h2 {...visualField('configured-around-your-fleet', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('configured-around-your-fleet', 'heading')}
              </h2>
              <p {...visualField('configured-around-your-fleet', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('configured-around-your-fleet', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {customizationCards.map((card, idx) => (
                <div 
                  key={idx}
                  className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/35 hover:shadow-lg transition-all shadow-xs"
                >
                  <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block"><span {...visualField('configured-around-your-fleet', 'label2')}>{text('configured-around-your-fleet', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-2.5">
                    {card.title}
                  </h3>
                  <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
              <Link {...visualField('configured-around-your-fleet', 'link')}
                to="/contact?intent=customization&module=fleet-maintenance"
                className="bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold px-7 py-3.5 rounded-lg text-sm transition-all shadow-lg shadow-[#1267E5]/25 text-center w-full sm:w-auto motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {text('configured-around-your-fleet', 'link')}
              </Link>
            </div>

          </div>
        </section>
    ),
    'product-visual': (
      <section id="product-visual" className="relative isolate py-16 sm:py-24 overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-12 text-start">
              <span {...visualField('product-visual', 'label')} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Plane size={12} className="text-[#1267E5]" aria-hidden="true" />{text('product-visual', 'label')}
              </span>
              <h2 {...visualField('product-visual', 'heading')} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('product-visual', 'heading')}
              </h2>
              <p {...visualField('product-visual', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {text('product-visual', 'body')}
              </p>
            </div>

            {/* Configurable Product Workspace Visual */}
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
                id="fleet-workspace-summary-view"
                title={visuals.workspace.title}
                description={visuals.workspace.description}
                aspectRatio={visuals.workspace.aspectRatio}
                alt={visuals.workspace.alt}
                binding={visualImage(visuals.workspace)} imageUrl={visuals.workspace.imageUrl}
                width={visuals.workspace.width}
                height={visuals.workspace.height}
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
    'fleet-maintenance-cta-section': (
      <section id="fleet-maintenance-cta-section" className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-b from-[#071B33] to-[#040E1A] text-white border-t border-[#1267E5]/30">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#1267E5]/20 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="px-5 sm:px-8 max-w-5xl mx-auto w-full text-center relative z-10">
            <span {...visualField('fleet-maintenance-cta-section', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/20 text-[#39BFF8] border border-[#1267E5]/40 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono">
              <Radio size={12} className="text-[#39BFF8]" aria-hidden="true" />{text('fleet-maintenance-cta-section', 'label')}
            </span>
            
            <h2 {...visualField('fleet-maintenance-cta-section', 'heading')} className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
              {text('fleet-maintenance-cta-section', 'heading')}
            </h2>
            <p {...visualField('fleet-maintenance-cta-section', 'body')} className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
              {text('fleet-maintenance-cta-section', 'body')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-8">
              <Link {...visualField('fleet-maintenance-cta-section', 'link')}
                to="/contact?intent=demo&module=fleet-maintenance"
                className="bg-[#EE1C25] hover:bg-[#D4151D] text-white font-bold px-8 py-3.5 rounded-lg text-sm shadow-xl shadow-[#EE1C25]/25 text-center w-full sm:w-auto whitespace-nowrap focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none"
              >
                {text('fleet-maintenance-cta-section', 'link')}
              </Link>
            </div>

            <p {...visualField('fleet-maintenance-cta-section', 'body2')} className="text-xs text-gray-400 font-medium tracking-wide">
              {text('fleet-maintenance-cta-section', 'body2')}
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
