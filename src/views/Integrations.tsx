/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { visualField, visualMember, visualFields, visualImageCopy } from '../content/visual-binding';
import { productUi } from '../content/product-ui';
import { Fragment, type ReactNode as ProductBlock } from 'react';
import { PRODUCT_CONTENT as productContent } from '../content/product-pages/integrations';
import { productText } from '../content/product-copy';
import type { ContentDocument, ImageContent } from '../content/site-contract';
import { ReactNode } from 'react';
import Link from '../components/RouterLink';
import { IntegrationHeroSelector } from '../components/IntegrationHeroSelector';
import { HeroBackground } from '../components/HeroBackground';
import {
  ChevronRight,
  Check,
  ArrowRight,
  Cloud,
  Settings,
  Layers,
  Users,
  Activity,
  Lock,
  Database,
  Radio,
  Sparkles,
  Cpu,
  Globe,
  Workflow,
  ShieldCheck,
  Cable,
  Server
} from 'lucide-react';

interface ProductVisualFrameProps {
  binding?: ReturnType<typeof visualField>;
  locale?: 'en' | 'fa';
  id: string;
  title: string;
  description: string;
  aspectRatio: "16:9" | "16:10";
  alt: string;
  children?: ReactNode;
  image?: ImageContent;
}

export function ProductVisualFrame({
  binding,
  id,
  title,
  description,
  aspectRatio,
  alt,
  image,
  children,
  locale = 'en',
}: ProductVisualFrameProps) {
  const ui = (value: string) => productUi(value, locale);
  const aspectClass = aspectRatio === "16:9" ? "aspect-[16/9]" : "aspect-[16/10]";
  if (image) {
    return (
      <img {...binding} id={id} src={image.src} alt={image.alt} width={image.width} height={image.height}
        loading="lazy" decoding="async" className={`w-full rounded-[24px] object-cover ${aspectClass}`} />
    );
  }

  return (
    <div
      id={id}
      {...binding}
      data-visual-kind={binding ? "image" : undefined}
      role="img"
      aria-label={alt}
      className={`relative w-full overflow-hidden rounded-[24px] border border-[#1267E5]/25 bg-gradient-to-b from-[#071B33] to-[#040E1A] p-6 flex flex-col justify-between text-white shadow-xl ${aspectClass}`}
    >
      <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/15 to-transparent pointer-events-none" />
      
      {/* Top Bar */}
      <div className="z-10 flex justify-between items-start border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-bold">
            {ui("JOYA INTEGRATION ENGINE • LIVE BRIDGE")}
          </span>
          <h4 {...visualImageCopy(binding, 'title')} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
            {title}
          </h4>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1267E5]/20 border border-[#1267E5]/40 text-[#39BFF8] font-mono text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8] animate-pulse" />
          <span>{ui("BRIDGE ACTIVE")}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
        <p {...visualImageCopy(binding, 'description')} className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed max-w-sm">
          {description}
        </p>
        {children ? (
          children
        ) : (
          <div className="space-y-2 pt-2">
            <div className="h-1.5 w-11/12 bg-white/10 rounded-full" />
            <div className="h-1.5 w-8/12 bg-[#1267E5]/40 rounded-full" />
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[10px] text-gray-400 font-mono z-10">
        <span className="flex items-center gap-1.5">
          <Cable size={12} className="text-[#39BFF8]" />
          <span>{ui("PROTOCOL: SECURE REST / WEBSOCKET")}</span>
        </span>
        <span>{ui("CONFIGURED CONNECTION CONTEXT")}</span>
      </div>
    </div>
  );
}

// Data models
interface ChallengeCard {
  title: string;
  text: string;
  icon: ReactNode;
}

interface ApproachStage {
  step: string;
  title: string;
  text: string;
}

interface EcosystemCard {
  category: string;
  title: string;
  description: string;
  supportingText: string;
  statusLabel: string;
  icon: ReactNode;
}

interface CapabilityItem {
  title: string;
  text: string;
}

interface SkyputerValueItem {
  title: string;
  text: string;
}

interface ChannelData {
  title: string;
  description: string;
  labels: string[];
  note: string;
}

interface WeatherContextCard {
  title: string;
  text: string;
}

interface AccountingArea {
  title: string;
  text: string;
}

interface ControlCard {
  title: string;
  text: string;
}

interface AccessCard {
  title: string;
  text: string;
}

interface CustomDevCard {
  title: string;
  text: string;
}

interface RegionalCard {
  title: string;
  text: string;
}

interface ConnectedModule {
  title: string;
  text: string;
  destination: string;
}

export default function Integrations({ document = productContent, locale = 'en' }: { document?: ContentDocument; locale?: 'en' | 'fa' }) {
  const ui = (value: string) => productUi(value, locale);
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const text = (id: string, key: string) => productText(saved.get(id), productContent, id, key);
  // Section 2: Challenge Cards
  const challengeCards: ChallengeCard[] = [
    {
      title: text('the-integration-challenge', 'challengeCards.1.title'),
      text: text('the-integration-challenge', 'challengeCards.1.text'),
      icon: <Activity size={20} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['the-integration-challenge', 'challengeCards.1.title'], "text": ['the-integration-challenge', 'challengeCards.1.text'] }), },
    {
      title: text('the-integration-challenge', 'challengeCards.2.title'),
      text: text('the-integration-challenge', 'challengeCards.2.text'),
      icon: <Layers size={20} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['the-integration-challenge', 'challengeCards.2.title'], "text": ['the-integration-challenge', 'challengeCards.2.text'] }), },
    {
      title: text('the-integration-challenge', 'challengeCards.3.title'),
      text: text('the-integration-challenge', 'challengeCards.3.text'),
      icon: <Settings size={20} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['the-integration-challenge', 'challengeCards.3.title'], "text": ['the-integration-challenge', 'challengeCards.3.text'] }), }
  ];

  // Section 3: Approach Stages
  const approachStages: ApproachStage[] = [
    {
      step: "01",
      title: text('integration-approach', 'approachStages.1.title'),
      text: text('integration-approach', 'approachStages.1.text')
    , ...visualFields({ "title": ['integration-approach', 'approachStages.1.title'], "text": ['integration-approach', 'approachStages.1.text'] }), },
    {
      step: "02",
      title: text('integration-approach', 'approachStages.2.title'),
      text: text('integration-approach', 'approachStages.2.text')
    , ...visualFields({ "title": ['integration-approach', 'approachStages.2.title'], "text": ['integration-approach', 'approachStages.2.text'] }), },
    {
      step: "03",
      title: text('integration-approach', 'approachStages.3.title'),
      text: text('integration-approach', 'approachStages.3.text')
    , ...visualFields({ "title": ['integration-approach', 'approachStages.3.title'], "text": ['integration-approach', 'approachStages.3.text'] }), },
    {
      step: "04",
      title: text('integration-approach', 'approachStages.4.title'),
      text: text('integration-approach', 'approachStages.4.text')
    , ...visualFields({ "title": ['integration-approach', 'approachStages.4.title'], "text": ['integration-approach', 'approachStages.4.text'] }), }
  ];

  // Section 4: Configurable Integration Options
  const ecosystemCards: EcosystemCard[] = [
    {
      category: ui("AVIATION ADD-ON"),
      title: text('supported-integrations', 'ecosystemCards.1.title'),
      description: text('supported-integrations', 'ecosystemCards.1.description'),
      supportingText: "Scope depends on available technical interfaces and the approved operational requirement.",
      statusLabel: text('supported-integrations', 'ecosystemCards.1.statusLabel'),
      icon: <Settings size={18} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['supported-integrations', 'ecosystemCards.1.title'], "description": ['supported-integrations', 'ecosystemCards.1.description'], "statusLabel": ['supported-integrations', 'ecosystemCards.1.statusLabel'] }), },
    {
      category: ui("REGIONAL AVIATION ADD-ON"),
      title: text('supported-integrations', 'ecosystemCards.2.title'),
      description: text('supported-integrations', 'ecosystemCards.2.description'),
      supportingText: "Available workflows and information exchange are defined during operational and technical assessment.",
      statusLabel: text('supported-integrations', 'ecosystemCards.2.statusLabel'),
      icon: <Database size={18} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['supported-integrations', 'ecosystemCards.2.title'], "description": ['supported-integrations', 'ecosystemCards.2.description'], "statusLabel": ['supported-integrations', 'ecosystemCards.2.statusLabel'] }), },
    {
      category: ui("COMMUNICATION CHANNEL"),
      title: text('supported-integrations', 'ecosystemCards.3.title'),
      description: text('supported-integrations', 'ecosystemCards.3.description'),
      supportingText: "Provider, recipients, message scope and delivery behavior depend on the approved implementation.",
      statusLabel: text('supported-integrations', 'ecosystemCards.3.statusLabel'),
      icon: <Radio size={18} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['supported-integrations', 'ecosystemCards.3.title'], "description": ['supported-integrations', 'ecosystemCards.3.description'], "statusLabel": ['supported-integrations', 'ecosystemCards.3.statusLabel'] }), },
    {
      category: ui("COMMUNICATION CHANNEL"),
      title: text('supported-integrations', 'ecosystemCards.4.title'),
      description: text('supported-integrations', 'ecosystemCards.4.description'),
      supportingText: "Templates, recipients and delivery behavior depend on the approved implementation.",
      statusLabel: text('supported-integrations', 'ecosystemCards.4.statusLabel'),
      icon: <Users size={18} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['supported-integrations', 'ecosystemCards.4.title'], "description": ['supported-integrations', 'ecosystemCards.4.description'], "statusLabel": ['supported-integrations', 'ecosystemCards.4.statusLabel'] }), },
    {
      category: ui("CUSTOM OPERATIONAL INTEGRATION"),
      title: text('supported-integrations', 'ecosystemCards.5.title'),
      description: text('supported-integrations', 'ecosystemCards.5.description'),
      supportingText: "Availability depends on the selected provider, interface access and agreed implementation scope.",
      statusLabel: text('supported-integrations', 'ecosystemCards.5.statusLabel'),
      icon: <Cloud size={18} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['supported-integrations', 'ecosystemCards.5.title'], "description": ['supported-integrations', 'ecosystemCards.5.description'], "statusLabel": ['supported-integrations', 'ecosystemCards.5.statusLabel'] }), },
    {
      category: ui("CUSTOM BUSINESS INTEGRATION"),
      title: text('supported-integrations', 'ecosystemCards.6.title'),
      description: text('supported-integrations', 'ecosystemCards.6.description'),
      supportingText: "Data scope, direction and responsibilities are defined during integration discovery.",
      statusLabel: text('supported-integrations', 'ecosystemCards.6.statusLabel'),
      icon: <Layers size={18} aria-hidden="true" className="text-[#1267E5]" />
    , ...visualFields({ "title": ['supported-integrations', 'ecosystemCards.6.title'], "description": ['supported-integrations', 'ecosystemCards.6.description'], "statusLabel": ['supported-integrations', 'ecosystemCards.6.statusLabel'] }), }
  ];

  // Section 5: CAO IRI Capability Items
  const caoCapabilities: CapabilityItem[] = [
    {
      title: text('cao-iri-operational-integration', 'caoCapabilities.1.title'),
      text: text('cao-iri-operational-integration', 'caoCapabilities.1.text')
    , ...visualFields({ "title": ['cao-iri-operational-integration', 'caoCapabilities.1.title'], "text": ['cao-iri-operational-integration', 'caoCapabilities.1.text'] }), },
    {
      title: text('cao-iri-operational-integration', 'caoCapabilities.2.title'),
      text: text('cao-iri-operational-integration', 'caoCapabilities.2.text')
    , ...visualFields({ "title": ['cao-iri-operational-integration', 'caoCapabilities.2.title'], "text": ['cao-iri-operational-integration', 'caoCapabilities.2.text'] }), },
    {
      title: text('cao-iri-operational-integration', 'caoCapabilities.3.title'),
      text: text('cao-iri-operational-integration', 'caoCapabilities.3.text')
    , ...visualFields({ "title": ['cao-iri-operational-integration', 'caoCapabilities.3.title'], "text": ['cao-iri-operational-integration', 'caoCapabilities.3.text'] }), },
    {
      title: text('cao-iri-operational-integration', 'caoCapabilities.4.title'),
      text: text('cao-iri-operational-integration', 'caoCapabilities.4.text')
    , ...visualFields({ "title": ['cao-iri-operational-integration', 'caoCapabilities.4.title'], "text": ['cao-iri-operational-integration', 'caoCapabilities.4.text'] }), }
  ];

  // Section 6: Skyputer Value Items
  const skyputerItems: SkyputerValueItem[] = [
    {
      title: text('skyputer-connection', 'skyputerItems.1.title'),
      text: text('skyputer-connection', 'skyputerItems.1.text')
    , ...visualFields({ "title": ['skyputer-connection', 'skyputerItems.1.title'], "text": ['skyputer-connection', 'skyputerItems.1.text'] }), },
    {
      title: text('skyputer-connection', 'skyputerItems.2.title'),
      text: text('skyputer-connection', 'skyputerItems.2.text')
    , ...visualFields({ "title": ['skyputer-connection', 'skyputerItems.2.title'], "text": ['skyputer-connection', 'skyputerItems.2.text'] }), },
    {
      title: text('skyputer-connection', 'skyputerItems.3.title'),
      text: text('skyputer-connection', 'skyputerItems.3.text')
    , ...visualFields({ "title": ['skyputer-connection', 'skyputerItems.3.title'], "text": ['skyputer-connection', 'skyputerItems.3.text'] }), }
  ];

  // Section 7: Channels
  const channelSMS: ChannelData = {
    title: ui("SMS Gateway"),
    description: ui("Support selected crew, schedule and operational notification workflows through a configured SMS service."),
    labels: [
      ui("Selected notifications & alerts"),
      ui("Configured recipients & crew lists"),
      ui("Approved regional SMS providers"),
      ui("Implementation-specific message templates")
    ],
    note: "Provider, delivery behavior and message scope depend on the configured service."
  };

  const channelEmail: ChannelData = {
    title: ui("Email Dispatch"),
    description: ui("Support selected user, crew, operational and system-notification workflows through a configured email service."),
    labels: [
      ui("Selected briefing & schedule notifications"),
      ui("Configured operational recipients"),
      ui("Approved SMTP / API email service"),
      ui("Standardized airline email templates")
    ],
    note: "Email configuration and delivery behavior depend on the approved implementation environment."
  };

  // Section 8: Weather Context Cards
  const weatherContextCards: WeatherContextCard[] = [
    {
      title: text('weather-services', 'weatherContextCards.1.title'),
      text: text('weather-services', 'weatherContextCards.1.text')
    , ...visualFields({ "title": ['weather-services', 'weatherContextCards.1.title'], "text": ['weather-services', 'weatherContextCards.1.text'] }), },
    {
      title: text('weather-services', 'weatherContextCards.2.title'),
      text: text('weather-services', 'weatherContextCards.2.text')
    , ...visualFields({ "title": ['weather-services', 'weatherContextCards.2.title'], "text": ['weather-services', 'weatherContextCards.2.text'] }), },
    {
      title: text('weather-services', 'weatherContextCards.3.title'),
      text: text('weather-services', 'weatherContextCards.3.text')
    , ...visualFields({ "title": ['weather-services', 'weatherContextCards.3.title'], "text": ['weather-services', 'weatherContextCards.3.text'] }), },
    {
      title: text('weather-services', 'weatherContextCards.4.title'),
      text: text('weather-services', 'weatherContextCards.4.text')
    , ...visualFields({ "title": ['weather-services', 'weatherContextCards.4.title'], "text": ['weather-services', 'weatherContextCards.4.text'] }), }
  ];

  // Section 9: Accounting Areas
  const accountingAreas: AccountingArea[] = [
    {
      title: text('accounting-integration', 'accountingAreas.1.title'),
      text: text('accounting-integration', 'accountingAreas.1.text')
    , ...visualFields({ "title": ['accounting-integration', 'accountingAreas.1.title'], "text": ['accounting-integration', 'accountingAreas.1.text'] }), },
    {
      title: text('accounting-integration', 'accountingAreas.2.title'),
      text: text('accounting-integration', 'accountingAreas.2.text')
    , ...visualFields({ "title": ['accounting-integration', 'accountingAreas.2.title'], "text": ['accounting-integration', 'accountingAreas.2.text'] }), },
    {
      title: text('accounting-integration', 'accountingAreas.3.title'),
      text: text('accounting-integration', 'accountingAreas.3.text')
    , ...visualFields({ "title": ['accounting-integration', 'accountingAreas.3.title'], "text": ['accounting-integration', 'accountingAreas.3.text'] }), },
    {
      title: text('accounting-integration', 'accountingAreas.4.title'),
      text: text('accounting-integration', 'accountingAreas.4.text')
    , ...visualFields({ "title": ['accounting-integration', 'accountingAreas.4.title'], "text": ['accounting-integration', 'accountingAreas.4.text'] }), }
  ];

  // Section 10: Controls
  const controlCards: ControlCard[] = [
    {
      title: text('integration-visibility-and-operational-control', 'controlCards.1.title'),
      text: text('integration-visibility-and-operational-control', 'controlCards.1.text')
    , ...visualFields({ "title": ['integration-visibility-and-operational-control', 'controlCards.1.title'], "text": ['integration-visibility-and-operational-control', 'controlCards.1.text'] }), },
    {
      title: text('integration-visibility-and-operational-control', 'controlCards.2.title'),
      text: text('integration-visibility-and-operational-control', 'controlCards.2.text')
    , ...visualFields({ "title": ['integration-visibility-and-operational-control', 'controlCards.2.title'], "text": ['integration-visibility-and-operational-control', 'controlCards.2.text'] }), },
    {
      title: text('integration-visibility-and-operational-control', 'controlCards.3.title'),
      text: text('integration-visibility-and-operational-control', 'controlCards.3.text')
    , ...visualFields({ "title": ['integration-visibility-and-operational-control', 'controlCards.3.title'], "text": ['integration-visibility-and-operational-control', 'controlCards.3.text'] }), },
    {
      title: text('integration-visibility-and-operational-control', 'controlCards.4.title'),
      text: text('integration-visibility-and-operational-control', 'controlCards.4.text')
    , ...visualFields({ "title": ['integration-visibility-and-operational-control', 'controlCards.4.title'], "text": ['integration-visibility-and-operational-control', 'controlCards.4.text'] }), }
  ];

  // Section 11: Access
  const accessCards: AccessCard[] = [
    {
      title: text('controlled-access-and-configuration', 'accessCards.1.title'),
      text: text('controlled-access-and-configuration', 'accessCards.1.text')
    , ...visualFields({ "title": ['controlled-access-and-configuration', 'accessCards.1.title'], "text": ['controlled-access-and-configuration', 'accessCards.1.text'] }), },
    {
      title: text('controlled-access-and-configuration', 'accessCards.2.title'),
      text: text('controlled-access-and-configuration', 'accessCards.2.text')
    , ...visualFields({ "title": ['controlled-access-and-configuration', 'accessCards.2.title'], "text": ['controlled-access-and-configuration', 'accessCards.2.text'] }), },
    {
      title: text('controlled-access-and-configuration', 'accessCards.3.title'),
      text: text('controlled-access-and-configuration', 'accessCards.3.text')
    , ...visualFields({ "title": ['controlled-access-and-configuration', 'accessCards.3.title'], "text": ['controlled-access-and-configuration', 'accessCards.3.text'] }), }
  ];

  // Section 12: Custom Dev
  const customDevCards: CustomDevCard[] = [
    {
      title: text('tailored-integration-development', 'customDevCards.1.title'),
      text: text('tailored-integration-development', 'customDevCards.1.text')
    , ...visualFields({ "title": ['tailored-integration-development', 'customDevCards.1.title'], "text": ['tailored-integration-development', 'customDevCards.1.text'] }), },
    {
      title: text('tailored-integration-development', 'customDevCards.2.title'),
      text: text('tailored-integration-development', 'customDevCards.2.text')
    , ...visualFields({ "title": ['tailored-integration-development', 'customDevCards.2.title'], "text": ['tailored-integration-development', 'customDevCards.2.text'] }), },
    {
      title: text('tailored-integration-development', 'customDevCards.3.title'),
      text: text('tailored-integration-development', 'customDevCards.3.text')
    , ...visualFields({ "title": ['tailored-integration-development', 'customDevCards.3.title'], "text": ['tailored-integration-development', 'customDevCards.3.text'] }), },
    {
      title: text('tailored-integration-development', 'customDevCards.4.title'),
      text: text('tailored-integration-development', 'customDevCards.4.text')
    , ...visualFields({ "title": ['tailored-integration-development', 'customDevCards.4.title'], "text": ['tailored-integration-development', 'customDevCards.4.text'] }), }
  ];

  // Section 13: Regional
  const regionalCards: RegionalCard[] = [
    {
      title: text('regional-expertise-international-direction', 'regionalCards.1.title'),
      text: text('regional-expertise-international-direction', 'regionalCards.1.text')
    , ...visualFields({ "title": ['regional-expertise-international-direction', 'regionalCards.1.title'], "text": ['regional-expertise-international-direction', 'regionalCards.1.text'] }), },
    {
      title: text('regional-expertise-international-direction', 'regionalCards.2.title'),
      text: text('regional-expertise-international-direction', 'regionalCards.2.text')
    , ...visualFields({ "title": ['regional-expertise-international-direction', 'regionalCards.2.title'], "text": ['regional-expertise-international-direction', 'regionalCards.2.text'] }), },
    {
      title: text('regional-expertise-international-direction', 'regionalCards.3.title'),
      text: text('regional-expertise-international-direction', 'regionalCards.3.text')
    , ...visualFields({ "title": ['regional-expertise-international-direction', 'regionalCards.3.title'], "text": ['regional-expertise-international-direction', 'regionalCards.3.text'] }), }
  ];

  // Section 14: Connected modules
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
      destination: "/products/fleet-maintenance"
    , ...visualFields({ "title": ['connected-across-the-platform', 'connectedModules.4.title'], "text": ['connected-across-the-platform', 'connectedModules.4.text'] }), },
    {
      title: text('connected-across-the-platform', 'connectedModules.5.title'),
      text: text('connected-across-the-platform', 'connectedModules.5.text'),
      destination: "/products/reporting-analytics"
    , ...visualFields({ "title": ['connected-across-the-platform', 'connectedModules.5.title'], "text": ['connected-across-the-platform', 'connectedModules.5.text'] }), }
  ];

  const blocks: Record<string, ProductBlock> = {
    'hero': (
      <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0">
          <HeroBackground />

          {/* BREADCRUMB */}
          <div 
            data-aos="fade-down"
            data-aos-duration="600"
            className="mb-8 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative z-20"
          >
            <nav 
              aria-label={ui("Breadcrumb")}
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs"
            >
              <Link {...visualField('hero', 'link')} to="/products" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
              <ChevronRight size={10} aria-hidden="true" className="rtl:rotate-180 text-blue-300" />
              <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
            </nav>
          </div>

          <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative isolate z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              {/* Hero Text Card */}
              <div 
                data-aos="fade-right"
                data-aos-duration="800"
                className="lg:col-span-7 flex flex-col items-start text-start bg-white/95 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 rounded-3xl border border-white/80 shadow-2xl shadow-[#071E3D]/40 text-gray-900"
              >
                <div>
                  <span {...visualField('hero', 'label2')}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-5 font-mono"
                  >
                    <Sparkles size={12} aria-hidden="true" className="text-[#1267E5]" />{text('hero', 'label2')}
                  </span>
                  
                  <h1 {...visualField('hero', 'heading')}
                    className="text-4xl sm:text-6xl font-bold text-gray-950 tracking-tight leading-[1.1] mb-2"
                  >
                    {text('hero', 'heading')}
                  </h1>
                  <h2 {...visualField('hero', 'heading2')}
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
                </div>
                
                <div className="w-full">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-6">
                    <Link {...visualField('hero', 'link2')}
                      to="/contact?intent=customization&module=integrations"
                      className="bg-[#1267E5] hover:bg-[#0E54BD] text-white text-center font-bold px-8 py-3.5 rounded-lg text-base transition-all shadow-lg shadow-[#1267E5]/25 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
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
                    {[ui("Skyputer Add-on"), ui("CAO IRI Add-on"), ui("SMS Gateway"), ui("Operational Email"), ui("Weather Services"), ui("Accounting Bridge")].map((tag) => (
                      <span key={tag} className="text-xs text-[#1267E5] font-semibold tracking-wide font-mono uppercase bg-[#1267E5]/5 px-2.5 py-0.5 rounded-md border border-[#1267E5]/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <IntegrationHeroSelector />

            </div>
          </div>
        </section>
    ),
    'the-integration-challenge': (
      <section id="the-integration-challenge" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('the-integration-challenge', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Workflow size={12} className="text-[#1267E5]" />{text('the-integration-challenge', 'label')}
              </span>
              <h2 {...visualField('the-integration-challenge', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('the-integration-challenge', 'heading')}
              </h2>
              <p {...visualField('the-integration-challenge', 'body')} className="text-lg text-gray-700 leading-relaxed mb-4">
                {text('the-integration-challenge', 'body')}
              </p>
              <p {...visualField('the-integration-challenge', 'body2')} className="text-base text-gray-600 leading-relaxed">
                {text('the-integration-challenge', 'body2')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {challengeCards.map((card, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 50}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl w-fit mb-6 text-[#1267E5]">
                      {card.icon}
                    </div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-950 text-lg sm:text-xl mb-3">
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
    'integration-approach': (
      <section id="integration-approach" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('integration-approach', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Cpu size={12} className="text-[#1267E5]" />{text('integration-approach', 'label')}
              </span>
              <h2 {...visualField('integration-approach', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('integration-approach', 'heading')}
              </h2>
              <p {...visualField('integration-approach', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('integration-approach', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {approachStages.map((stage, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 40}
                  className="relative flex flex-col justify-between bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#1267E5] uppercase tracking-wider block mb-6">
                      <span {...visualField('integration-approach', 'label2')}>{text('integration-approach', 'label2')}</span>{stage.step}
                    </span>
                    <h3 {...visualMember(stage, "title")} className="font-bold text-gray-950 text-lg mb-3">{stage.title}</h3>
                    <p {...visualMember(stage, "text")} className="text-sm text-gray-600 leading-relaxed">{stage.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="400"
              className="mt-12 p-6 bg-white/80 backdrop-blur-md rounded-2xl border-s-4 border-[#1267E5] border border-[#1267E5]/20 shadow-xs max-w-4xl mx-auto"
            >
              <p className="text-sm font-semibold text-gray-800">
                {approachStages[3].text} — <span {...visualField('integration-approach', 'label3')} className="text-gray-600 font-normal">{text('integration-approach', 'label3')}</span>
              </p>
            </div>
          </div>
        </section>
    ),
    'supported-integrations': (
      <section id="supported-integrations" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('supported-integrations', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Layers size={12} className="text-[#1267E5]" />{text('supported-integrations', 'label')}
              </span>
              <h2 {...visualField('supported-integrations', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('supported-integrations', 'heading')}
              </h2>
              <p {...visualField('supported-integrations', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('supported-integrations', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ecosystemCards.map((card, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 40}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-[#1267E5] uppercase bg-[#1267E5]/10 border border-[#1267E5]/20 px-2.5 py-1 rounded">
                        {card.category}
                      </span>
                      <div className="p-2.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl text-[#1267E5]">
                        {card.icon}
                      </div>
                    </div>
                    
                    <h3 {...visualMember(card, "title")} className="text-xl font-bold text-gray-950 mb-3">{card.title}</h3>
                    <p {...visualMember(card, "description")} className="text-sm text-gray-800 mb-4 font-medium leading-relaxed">{card.description}</p>
                    <p className="text-xs text-gray-500 leading-relaxed mb-6">{ui(card.supportingText)}</p>
                  </div>
                  
                  <div className="border-t border-[#1267E5]/15 pt-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#1267E5]" />
                    <span {...visualMember(card, "statusLabel")} className="text-[10px] font-mono font-bold text-[#1267E5] tracking-wider uppercase">
                      {card.statusLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
    ),
    'cao-iri-operational-integration': (
      <section id="cao-iri-operational-integration" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-6 flex flex-col items-start text-start">
                <span {...visualField('cao-iri-operational-integration', 'label')}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono"
                >
                  <Database size={12} aria-hidden="true" className="text-[#1267E5]" />{text('cao-iri-operational-integration', 'label')}
                </span>
                
                <h2 {...visualField('cao-iri-operational-integration', 'heading')}
                  data-aos="fade-up"
                  data-aos-duration="450"
                  className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight leading-tight mb-6"
                >
                  {text('cao-iri-operational-integration', 'heading')}
                </h2>
                
                <p {...visualField('cao-iri-operational-integration', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
                  {text('cao-iri-operational-integration', 'body')}
                </p>

                {/* Capabilities grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
                  {caoCapabilities.map((cap, idx) => (
                    <div 
                      key={idx}
                      data-aos="fade-up"
                      data-aos-duration="400"
                      data-aos-delay={idx * 40}
                      className="border-s-4 border-[#1267E5] bg-white/80 backdrop-blur-md p-4 rounded-r-xl border-y border-r border-[#1267E5]/15 shadow-xs"
                    >
                      <h4 {...visualMember(cap, "title")} className="font-bold text-gray-950 text-sm mb-1">{cap.title}</h4>
                      <p {...visualMember(cap, "text")} className="text-xs text-gray-600 leading-relaxed">{cap.text}</p>
                    </div>
                  ))}
                </div>

                {/* Notice Box */}
                <div 
                  data-aos="fade-up"
                  data-aos-duration="400"
                  className="p-6 bg-white/80 backdrop-blur-md rounded-2xl border-s-4 border-[#1267E5] border border-[#1267E5]/20 shadow-xs w-full"
                >
                  <h4 {...visualField('cao-iri-operational-integration', 'cardTitle')} className="font-bold text-sm text-gray-950 mb-1 flex items-center gap-2">
                    <ShieldCheck size={16} className="text-[#1267E5]" />
                    {text('cao-iri-operational-integration', 'cardTitle')}
                  </h4>
                  <p {...visualField('cao-iri-operational-integration', 'body2')} className="text-xs text-gray-600 leading-relaxed">
                    {text('cao-iri-operational-integration', 'body2')}
                  </p>
                </div>
              </div>

              {/* Product Visual */}
              <div className="lg:col-span-6">
                <ProductVisualFrame
                  locale={locale}
                  binding={visualField("cao-iri-operational-integration", "visual-cao-iri-workspace")} id="cao-iri-workspace"
                  title={text('cao-iri-operational-integration', 'visual-cao-iri-workspace.title')}
                  description={text('cao-iri-operational-integration', 'visual-cao-iri-workspace.description')}
                  aspectRatio="16:9"
                  alt={text('cao-iri-operational-integration', 'visual-cao-iri-workspace.alt')}
                image={saved.get('cao-iri-operational-integration')?.images['visual-cao-iri-workspace']}>
                  <div className="space-y-2.5 pt-2 font-mono text-[10px]">
                    <div className="bg-white/5 p-3 rounded-lg border border-white/10 flex justify-between items-center">
                      <span {...visualField('cao-iri-operational-integration', 'label2')} className="font-bold tracking-wide text-gray-200">{text('cao-iri-operational-integration', 'label2')}</span>
                      <span {...visualField('cao-iri-operational-integration', 'label3')} className="text-[#39BFF8] font-bold">{text('cao-iri-operational-integration', 'label3')}</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg border border-white/10 flex justify-between items-center">
                      <span {...visualField('cao-iri-operational-integration', 'label4')} className="font-bold tracking-wide text-gray-200">{text('cao-iri-operational-integration', 'label4')}</span>
                      <span {...visualField('cao-iri-operational-integration', 'label5')} className="text-emerald-400 font-bold">{text('cao-iri-operational-integration', 'label5')}</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg border border-white/10 flex justify-between items-center">
                      <span {...visualField('cao-iri-operational-integration', 'label6')} className="font-bold tracking-wide text-gray-200">{text('cao-iri-operational-integration', 'label6')}</span>
                      <span {...visualField('cao-iri-operational-integration', 'label7')} className="text-gray-400">{text('cao-iri-operational-integration', 'label7')}</span>
                    </div>
                  </div>
                </ProductVisualFrame>
              </div>

            </div>
          </div>
        </section>
    ),
    'skyputer-connection': (
      <section id="skyputer-connection" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-6 lg:order-2 flex flex-col items-start text-start">
                <span {...visualField('skyputer-connection', 'label')}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono"
                >
                  <Settings size={12} aria-hidden="true" className="text-[#1267E5]" />{text('skyputer-connection', 'label')}
                </span>
                
                <h2 {...visualField('skyputer-connection', 'heading')}
                  data-aos="fade-up"
                  data-aos-duration="450"
                  className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight leading-tight mb-6"
                >
                  {text('skyputer-connection', 'heading')}
                </h2>
                
                <p {...visualField('skyputer-connection', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
                  {text('skyputer-connection', 'body')}
                </p>

                <div className="space-y-6 w-full mb-8">
                  {skyputerItems.map((item, idx) => (
                    <div 
                      key={idx}
                      data-aos="fade-up"
                      data-aos-duration="400"
                      data-aos-delay={idx * 50}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-lg bg-[#1267E5] text-white font-mono text-xs font-bold shadow-md shadow-[#1267E5]/30">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 {...visualMember(item, "title")} className="font-bold text-gray-950 text-base mb-1">{item.title}</h4>
                        <p {...visualMember(item, "text")} className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p {...visualField('skyputer-connection', 'body2')}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  className="text-xs text-[#1267E5] font-mono font-bold tracking-wide uppercase bg-[#1267E5]/10 px-3 py-1.5 rounded-md border border-[#1267E5]/20"
                >
                  {text('skyputer-connection', 'body2')}
                </p>
              </div>

              {/* Product Visual */}
              <div className="lg:col-span-6 lg:order-1">
                <ProductVisualFrame
                  locale={locale}
                  binding={visualField("skyputer-connection", "visual-skyputer-view")} id="skyputer-view"
                  title={text('skyputer-connection', 'visual-skyputer-view.title')}
                  description={text('skyputer-connection', 'visual-skyputer-view.description')}
                  aspectRatio="16:10"
                  alt={text('skyputer-connection', 'visual-skyputer-view.alt')}
                image={saved.get('skyputer-connection')?.images['visual-skyputer-view']}>
                  <div className="space-y-2 pt-2 font-mono text-[9px] text-gray-300">
                    <div className="flex justify-between border-b border-white/10 pb-1.5 font-bold text-white">
                      <span {...visualField('skyputer-connection', 'label2')}>{text('skyputer-connection', 'label2')}</span>
                      <span {...visualField('skyputer-connection', 'label3')}>{text('skyputer-connection', 'label3')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span {...visualField('skyputer-connection', 'label4')}>{text('skyputer-connection', 'label4')}</span>
                      <span {...visualField('skyputer-connection', 'label5')} className="text-[#39BFF8]">{text('skyputer-connection', 'label5')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span {...visualField('skyputer-connection', 'label6')}>{text('skyputer-connection', 'label6')}</span>
                      <span {...visualField('skyputer-connection', 'label7')} className="text-emerald-400">{text('skyputer-connection', 'label7')}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span {...visualField('skyputer-connection', 'label8')}>{text('skyputer-connection', 'label8')}</span>
                      <span {...visualField('skyputer-connection', 'label9')} className="text-gray-300">{text('skyputer-connection', 'label9')}</span>
                    </div>
                  </div>
                </ProductVisualFrame>
              </div>

            </div>
          </div>
        </section>
    ),
    'communications': (
      <section id="communications" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('communications', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Radio size={12} className="text-[#1267E5]" />{text('communications', 'label')}
              </span>
              <h2 {...visualField('communications', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('communications', 'heading')}
              </h2>
              <p {...visualField('communications', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('communications', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* SMS Channel */}
              <div 
                data-aos="fade-up"
                data-aos-duration="400"
                data-aos-delay="40"
                className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-[#1267E5]/20 flex flex-col justify-between shadow-xl hover:border-[#1267E5]/50 transition-all"
              >
                <div>
                  <div className="p-3.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-2xl w-fit mb-6 text-[#1267E5]">
                    <Radio size={24} aria-hidden="true" />
                  </div>
                  <h3 {...visualMember(channelSMS, "title")} className="text-2xl font-bold text-gray-950 mb-4">{channelSMS.title}</h3>
                  <p {...visualMember(channelSMS, "description")} className="text-base text-gray-700 mb-6 leading-relaxed">{channelSMS.description}</p>
                  
                  <div className="space-y-2.5 mb-8">
                    {channelSMS.labels.map((lbl) => (
                      <div key={lbl} className="flex items-center gap-2.5 text-sm font-semibold text-gray-800">
                        <Check size={14} aria-hidden="true" className="text-[#1267E5]" />
                        <span>{lbl}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-[#1267E5]/15 pt-4 text-xs text-gray-500 italic font-medium">
                  {ui(channelSMS.note)}
                </div>
              </div>

              {/* Email Channel */}
              <div 
                data-aos="fade-up"
                data-aos-duration="400"
                data-aos-delay="80"
                className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-[#1267E5]/20 flex flex-col justify-between shadow-xl hover:border-[#1267E5]/50 transition-all"
              >
                <div>
                  <div className="p-3.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-2xl w-fit mb-6 text-[#1267E5]">
                    <Users size={24} aria-hidden="true" />
                  </div>
                  <h3 {...visualMember(channelEmail, "title")} className="text-2xl font-bold text-gray-950 mb-4">{channelEmail.title}</h3>
                  <p {...visualMember(channelEmail, "description")} className="text-base text-gray-700 mb-6 leading-relaxed">{channelEmail.description}</p>
                  
                  <div className="space-y-2.5 mb-8">
                    {channelEmail.labels.map((lbl) => (
                      <div key={lbl} className="flex items-center gap-2.5 text-sm font-semibold text-gray-800">
                        <Check size={14} aria-hidden="true" className="text-[#1267E5]" />
                        <span>{lbl}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-[#1267E5]/15 pt-4 text-xs text-gray-500 italic font-medium">
                  {ui(channelEmail.note)}
                </div>
              </div>
            </div>
          </div>
        </section>
    ),
    'weather-services': (
      <section id="weather-services" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('weather-services', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Cloud size={12} className="text-[#1267E5]" />{text('weather-services', 'label')}
              </span>
              <h2 {...visualField('weather-services', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('weather-services', 'heading')}
              </h2>
              <p {...visualField('weather-services', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('weather-services', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {weatherContextCards.map((card, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 40}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="p-2.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl w-fit mb-4 text-[#1267E5]">
                      <Cloud size={18} aria-hidden="true" />
                    </div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-950 text-base mb-2">{card.title}</h3>
                    <p {...visualMember(card, "text")} className="text-xs text-gray-600 leading-relaxed">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
    ),
    'accounting-integration': (
      <section id="accounting-integration" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('accounting-integration', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Layers size={12} className="text-[#1267E5]" />{text('accounting-integration', 'label')}
              </span>
              <h2 {...visualField('accounting-integration', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('accounting-integration', 'heading')}
              </h2>
              <p {...visualField('accounting-integration', 'body')} className="text-lg text-gray-700 leading-relaxed mb-4">
                {text('accounting-integration', 'body')}
              </p>
              <p {...visualField('accounting-integration', 'body2')} className="text-xs font-mono font-semibold text-[#1267E5] bg-[#1267E5]/10 p-3 rounded-lg border border-[#1267E5]/20 inline-block">
                {text('accounting-integration', 'body2')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {accountingAreas.map((area, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 40}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs"
                >
                  <div className="p-2.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl w-fit mb-4 text-[#1267E5]">
                    <Layers size={18} aria-hidden="true" />
                  </div>
                  <h3 {...visualMember(area, "title")} className="font-bold text-gray-950 text-base mb-2">{area.title}</h3>
                  <p {...visualMember(area, "text")} className="text-xs text-gray-600 leading-relaxed">{area.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
    ),
    'integration-visibility-and-operational-control': (
      <section id="integration-visibility-and-operational-control" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('integration-visibility-and-operational-control', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Activity size={12} className="text-[#1267E5]" />{text('integration-visibility-and-operational-control', 'label')}
              </span>
              <h2 {...visualField('integration-visibility-and-operational-control', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('integration-visibility-and-operational-control', 'heading')}
              </h2>
              <p {...visualField('integration-visibility-and-operational-control', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('integration-visibility-and-operational-control', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {controlCards.map((card, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 40}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="p-2.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl w-fit mb-4 text-[#1267E5]">
                      <Activity size={18} aria-hidden="true" />
                    </div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-950 text-base mb-2">{card.title}</h3>
                    <p {...visualMember(card, "text")} className="text-xs text-gray-600 leading-relaxed">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div {...visualField('integration-visibility-and-operational-control', 'text')} className="mt-12 text-center text-xs text-gray-500 italic max-w-2xl mx-auto font-mono">
              {text('integration-visibility-and-operational-control', 'text')}
            </div>
          </div>
        </section>
    ),
    'controlled-access-and-configuration': (
      <section id="controlled-access-and-configuration" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('controlled-access-and-configuration', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Lock size={12} className="text-[#1267E5]" />{text('controlled-access-and-configuration', 'label')}
              </span>
              <h2 {...visualField('controlled-access-and-configuration', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('controlled-access-and-configuration', 'heading')}
              </h2>
              <p {...visualField('controlled-access-and-configuration', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('controlled-access-and-configuration', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {accessCards.map((card, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 50}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-xl w-fit mb-4 text-[#1267E5]">
                      <Lock size={18} aria-hidden="true" />
                    </div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-950 text-lg mb-2">{card.title}</h3>
                    <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
    ),
    'tailored-integration-development': (
      <section id="tailored-integration-development" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('tailored-integration-development', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Settings size={12} className="text-[#1267E5]" />{text('tailored-integration-development', 'label')}
              </span>
              <h2 {...visualField('tailored-integration-development', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('tailored-integration-development', 'heading')}
              </h2>
              <p {...visualField('tailored-integration-development', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('tailored-integration-development', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {customDevCards.map((card, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 40}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#1267E5] uppercase tracking-wider block mb-4">
                      <span {...visualField('tailored-integration-development', 'label2')}>{text('tailored-integration-development', 'label2')}</span>{idx + 1}
                    </span>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-950 text-base mb-2">{card.title}</h3>
                    <p {...visualMember(card, "text")} className="text-xs text-gray-600 leading-relaxed">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div 
              data-aos="zoom-in"
              data-aos-duration="400"
              className="flex flex-col items-center justify-center gap-4 text-center"
            >
              <Link {...visualField('tailored-integration-development', 'link')}
                to="/contact?intent=customization&module=integrations"
                className="inline-flex items-center gap-2 bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold px-8 py-3.5 rounded-lg text-sm transition-all shadow-lg shadow-[#1267E5]/25 focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {text('tailored-integration-development', 'link')}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
              <p {...visualField('tailored-integration-development', 'body2')} className="text-xs text-gray-500 font-mono">
                {text('tailored-integration-development', 'body2')}
              </p>
            </div>
          </div>
        </section>
    ),
    'regional-expertise-international-direction': (
      <section id="regional-expertise-international-direction" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('regional-expertise-international-direction', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Globe size={12} className="text-[#1267E5]" />{text('regional-expertise-international-direction', 'label')}
              </span>
              <h2 {...visualField('regional-expertise-international-direction', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('regional-expertise-international-direction', 'heading')}
              </h2>
              <p {...visualField('regional-expertise-international-direction', 'body')} className="text-lg text-gray-700 leading-relaxed mb-4">
                {text('regional-expertise-international-direction', 'body')}
              </p>
              <p {...visualField('regional-expertise-international-direction', 'body2')} className="text-base text-gray-600 leading-relaxed">
                {text('regional-expertise-international-direction', 'body2')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {regionalCards.map((card, idx) => (
                <div 
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 50}
                  className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-950 text-lg mb-2">{card.title}</h3>
                    <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">{card.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
    ),
    'connected-across-the-platform': (
      <section id="connected-across-the-platform" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div data-aos="fade-up" data-aos-duration="450" className="max-w-3xl mb-16 text-start">
              <span {...visualField('connected-across-the-platform', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Workflow size={12} className="text-[#1267E5]" />{text('connected-across-the-platform', 'label')}
              </span>
              <h2 {...visualField('connected-across-the-platform', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('connected-across-the-platform', 'heading')}
              </h2>
              <p {...visualField('connected-across-the-platform', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('connected-across-the-platform', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {connectedModules.map((mod, idx) => (
                <Link
                  to={mod.destination}
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration="400"
                  data-aos-delay={idx * 40}
                  className="group bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-[#1267E5]/15 hover:border-[#1267E5]/50 transition-all shadow-xs flex flex-col justify-between focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#1267E5] uppercase tracking-wider block mb-4">
                      <span {...visualField('connected-across-the-platform', 'label2')}>{text('connected-across-the-platform', 'label2')}</span>{idx + 1}
                    </span>
                    <h3 {...visualMember(mod, "title")} className="font-bold text-gray-950 text-lg group-hover:text-[#1267E5] transition-colors mb-2">{mod.title}</h3>
                    <p {...visualMember(mod, "text")} className="text-sm text-gray-600 leading-relaxed mb-6">{mod.text}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1267E5] mt-4 font-mono">
                    <span {...visualField('connected-across-the-platform', 'label3')}>{text('connected-across-the-platform', 'label3')}</span>
                    <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
    ),
    'product-visual': (
      <section id="product-visual" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-5xl mx-auto w-full text-center">
            
            <div data-aos="fade-up" data-aos-duration="450">
              <span {...visualField('product-visual', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Server size={12} className="text-[#1267E5]" />{text('product-visual', 'label')}
              </span>
              <h2 {...visualField('product-visual', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                {text('product-visual', 'heading')}
              </h2>
              <p {...visualField('product-visual', 'body')} className="text-lg text-gray-700 leading-relaxed mb-12 max-w-3xl mx-auto">
                {text('product-visual', 'body')}
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-6 rounded-[32px] border border-[#1267E5]/20 shadow-xl overflow-hidden max-w-5xl mx-auto">
              <div className="flex justify-between items-center border-b border-gray-200/80 pb-3.5 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span {...visualField('product-visual', 'label2')} className="text-[10px] font-mono tracking-widest text-gray-900 uppercase font-bold">
                  {text('product-visual', 'label2')}
                </span>
                <span {...visualField('product-visual', 'label3')} className="text-[10px] font-mono text-[#1267E5] bg-[#1267E5]/10 px-2 py-0.5 rounded border border-[#1267E5]/20">
                  {text('product-visual', 'label3')}
                </span>
              </div>

              <ProductVisualFrame
                locale={locale}
                id="integrations-workspace"
                title={ui("Joya Fleet Integrations Workspace")}
                description={ui("A configurable workspace concept for approved add-ons, communication channels and separately assessed integrations.")}
                aspectRatio="16:9"
                alt={ui("Diagram of configurable aviation add-ons and communication channels")}
              />
            </div>
          </div>
        </section>
    ),
    'integrations-cta-section': (
      <section id="integrations-cta-section" className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto w-full relative isolate overflow-hidden">
          <div className="aviation-cta-bg rounded-3xl p-8 sm:p-16 text-white text-center relative overflow-hidden flex flex-col items-center shadow-2xl border border-[#1267E5]/30">
            <div className="relative z-10 max-w-3xl flex flex-col items-center">
              <span {...visualField('integrations-cta-section', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/20 text-[#39BFF8] border border-[#1267E5]/40 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono">
                <Sparkles size={12} />{text('integrations-cta-section', 'label')}
              </span>

              <h2 {...visualField('integrations-cta-section', 'heading')}
                className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-6 max-w-4xl text-white"
              >
                {text('integrations-cta-section', 'heading')}
              </h2>
              
              <p {...visualField('integrations-cta-section', 'body')} className="text-base sm:text-lg text-[#D7E5F3] leading-relaxed mb-10 max-w-2xl">
                {text('integrations-cta-section', 'body')}
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-10">
                <Link {...visualField('integrations-cta-section', 'link')}
                  to="/contact?intent=demo&module=integrations"
                  className="bg-[#EE1C25] hover:bg-[#D4151D] border border-[#EE1C25] text-white font-bold px-8 py-3.5 rounded-lg text-sm shadow-xl shadow-[#EE1C25]/25 text-center focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none"
                >
                  {text('integrations-cta-section', 'link')}
                </Link>
              </div>
              
              <p {...visualField('integrations-cta-section', 'body2')} className="text-xs text-blue-200/80 font-medium tracking-wide">
                {text('integrations-cta-section', 'body2')}
              </p>
            </div>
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
