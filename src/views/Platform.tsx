import { visualField, visualMember, visualFields, visualImage } from '../content/visual-binding';
import { Fragment, type ReactNode as ProductBlock } from 'react';
import { PLATFORM_CONTENT } from '../content/platform';
import { productVisuals, productText } from '../content/product-copy';
import type { ContentDocument } from '../content/site-contract';
import Link from '../components/RouterLink';
import {
  Calendar,
  Radio,
  Users,
  BarChart3,
  Cloud,
  ArrowRight,
  Check,
  Sparkles,
  Activity,
  Compass,
  Sliders,
  ChevronRight,
} from 'lucide-react';
import { HeroBackground } from '../components/HeroBackground';
import { PlatformWorkflowSelector } from '../components/PlatformWorkflowSelector';
import { PlatformProductVisual } from '../components/PlatformProductVisual';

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


const PRODUCT_PLACEHOLDERS: Record<string, ProductVisual> = {
  scheduling: {
    id: "scheduling",
    title: "JoyaFleet Flight Scheduling Interface",
    description: "Visual schedule planning with recurring and ad-hoc flights, aircraft context, time zones and draft or published states.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the JoyaFleet flight scheduling interface",
    imageUrl: "/images/flight-scheduling-interface.png",
    width: 1920,
    height: 909,
  },
  operations: {
    id: "operations",
    title: "JoyaFleet Operations & Dispatch Interface",
    description: "Operational trips, assignments, dispatch release workflows, actual times and journey records.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the JoyaFleet operations and dispatch interface",
    imageUrl: "/images/flight-watch-interface.png",
    width: 1920,
    height: 908,
  },
  crew: {
    id: "crew",
    title: "JoyaFleet Crew Planning & FTL Interface",
    description: "Crew schedules, duties, qualifications, endorsements and FTL visibility.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the JoyaFleet crew management and FTL interface",
    imageUrl: "/images/crew-planning-interface.png",
    width: 1920,
    height: 900,
  },
  fleet: {
    id: "fleet",
    title: "JoyaFleet Fleet & Maintenance Planning Interface",
    description: "Aircraft operational profiles, availability, scheduled maintenance, AOG periods and work orders.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the JoyaFleet fleet and maintenance planning interface",
    imageUrl: "/images/fleet-maintenance-interface.png",
    width: 1920,
    height: 902,
  },
  reporting: {
    id: "reporting",
    title: "JoyaFleet Reporting & Analytics Interface",
    description: "Configurable report filters, reusable templates and PDF, Excel or CSV outputs.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the JoyaFleet reporting and analytics interface",
    imageUrl: "/images/reports-interface-1920.webp",
    width: 1920,
    height: 910,
  },
  integrations: {
    id: "integrations",
    title: "JoyaFleet Integration Architecture",
    description: "A visual connection map for Skyputer, CAO IRI, SMS and email channels, with space for separately assessed custom integrations.",
    aspectRatio: "16:10",
    alt: "Product visual reserved for the JoyaFleet integration architecture",
    width: 1200,
    height: 750,
  }
};

// Types for configuration data
interface ModuleConfig {
  id: string;
  category: string;
  title: string;
  description: string;
  points: string[];
  outcome: string;
  visual: ProductVisual;
  ctaLink: string;
  ctaText: string;
  constraintsWarning?: string;
}

interface StageConfig {
  number: number;
  title: string;
  text: string;
}

interface RoleConfig {
  title: string;
  description: string;
  modules: string[];
}

interface CardConfig {
  title: string;
  text: string;
}

interface SupportConfig {
  title: string;
  text: string;
}

export default function Platform({ document = PLATFORM_CONTENT, locale = 'en' }: { document?: ContentDocument; locale?: 'en' | 'fa' }) {
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const visuals = productVisuals(PRODUCT_PLACEHOLDERS, saved.get('platform-modules'), PLATFORM_CONTENT.sections.find((section) => section.id === 'platform-modules'), locale);
  const text = (id: string, key: string) => productText(saved.get(id), PLATFORM_CONTENT, id, key);
  const fa = locale === 'fa';
  const translatedModules = [
    ['برنامه‌ریزی', 'برنامهٔ تأییدشده را بدون ثبت دوبارهٔ داده‌ها به سفر عملیاتی منتقل کنید.'],
    ['عملیات', 'سوابق عملیات را از آماده‌سازی سفر تا پایان پرواز پیوسته نگه دارید.'],
    ['خدمه', 'هنگام برنامه‌ریزی خدمه به اطلاعات دسترسی، صلاحیت و زمان خدمت توجه کنید.'],
    ['ناوگان', 'اثر وضعیت هواپیما و نگهداری را بر برنامهٔ عملیاتی بررسی کنید.'],
    ['تحلیل', 'گزارش‌های تکرارشونده را با ساختار مشترک تهیه کنید.'],
    ['اتصال‌ها', 'گردش کار را با اتصال‌های پشتیبانی‌شده یا پروژه‌های ارزیابی‌شده گسترش دهید.'],
  ];
  const translatedRoleModules = [
    ['گزارش و تحلیل', 'عملیات پرواز', 'برنامه‌ریزی ناوگان'],
    ['عملیات و دیسپچ', 'رهگیری پرواز', 'سوابق رخداد'],
    ['برنامه‌ریزی پرواز', 'عملیات', 'برنامه‌ریزی ناوگان'],
    ['عملیات', 'دیسپچ', 'سوابق پرواز'],
    ['مدیریت خدمه', 'محدودیت خدمت', 'دسترسی خدمه'],
  ];
  // Platform Modules Content
  const platformModules: ModuleConfig[] = [
    {
      id: "flight-scheduling",
      category: "PLANNING",
      title: text('platform-modules', 'platformModules.1.title'),
      description: text('platform-modules', 'platformModules.1.description'),
      points: [
        text('platform-modules', 'platformModules.1.points.1'),
        text('platform-modules', 'platformModules.1.points.2'),
        text('platform-modules', 'platformModules.1.points.3'),
        text('platform-modules', 'platformModules.1.points.4')
      ],
      outcome: "Move approved schedules into operational trips without rebuilding information across disconnected systems.",
      visual: visuals.scheduling,
      ctaLink: "/products/flight-scheduling",
      ctaText: "Explore Flight Scheduling"
    , ...visualFields({ "title": ['platform-modules', 'platformModules.1.title'], "description": ['platform-modules', 'platformModules.1.description'] , "points.0": ['platform-modules', 'platformModules.1.points.1'], "points.1": ['platform-modules', 'platformModules.1.points.2'], "points.2": ['platform-modules', 'platformModules.1.points.3'], "points.3": ['platform-modules', 'platformModules.1.points.4'] }), },
    {
      id: "operations-dispatch",
      category: "OPERATIONS",
      title: text('platform-modules', 'platformModules.2.title'),
      description: text('platform-modules', 'platformModules.2.description'),
      points: [
        text('platform-modules', 'platformModules.2.points.1'),
        text('platform-modules', 'platformModules.2.points.2'),
        text('platform-modules', 'platformModules.2.points.3'),
        text('platform-modules', 'platformModules.2.points.4')
      ],
      outcome: "Maintain a consistent operational record from trip preparation through completed flight records.",
      visual: visuals.operations,
      ctaLink: "/products/operations-dispatch",
      ctaText: "Explore Operations & Dispatch",
      constraintsWarning: "Operational checks and dispatch release workflows"
    , ...visualFields({ "title": ['platform-modules', 'platformModules.2.title'], "description": ['platform-modules', 'platformModules.2.description'] , "points.0": ['platform-modules', 'platformModules.2.points.1'], "points.1": ['platform-modules', 'platformModules.2.points.2'], "points.2": ['platform-modules', 'platformModules.2.points.3'], "points.3": ['platform-modules', 'platformModules.2.points.4'] }), },
    {
      id: "crew-management-ftl",
      category: "CREW",
      title: text('platform-modules', 'platformModules.3.title'),
      description: text('platform-modules', 'platformModules.3.description'),
      points: [
        text('platform-modules', 'platformModules.3.points.1'),
        text('platform-modules', 'platformModules.3.points.2'),
        text('platform-modules', 'platformModules.3.points.3'),
        text('platform-modules', 'platformModules.3.points.4')
      ],
      outcome: "Support informed crew planning by keeping availability, qualifications and duty information visible.",
      visual: visuals.crew,
      ctaLink: "/products/crew-management-ftl",
      ctaText: "Explore Crew Management & FTL",
      constraintsWarning: "FTL, duty and rest visibility for crew planning"
    , ...visualFields({ "title": ['platform-modules', 'platformModules.3.title'], "description": ['platform-modules', 'platformModules.3.description'] , "points.0": ['platform-modules', 'platformModules.3.points.1'], "points.1": ['platform-modules', 'platformModules.3.points.2'], "points.2": ['platform-modules', 'platformModules.3.points.3'], "points.3": ['platform-modules', 'platformModules.3.points.4'] }), },
    {
      id: "fleet-maintenance",
      category: "FLEET",
      title: text('platform-modules', 'platformModules.4.title'),
      description: text('platform-modules', 'platformModules.4.description'),
      points: [
        text('platform-modules', 'platformModules.4.points.1'),
        text('platform-modules', 'platformModules.4.points.2'),
        text('platform-modules', 'platformModules.4.points.3'),
        text('platform-modules', 'platformModules.4.points.4')
      ],
      outcome: "Help planning teams understand how aircraft status and maintenance activity affect the operational schedule.",
      visual: visuals.fleet,
      ctaLink: "/products/fleet-maintenance",
      ctaText: "Explore Fleet & Maintenance"
    , ...visualFields({ "title": ['platform-modules', 'platformModules.4.title'], "description": ['platform-modules', 'platformModules.4.description'] , "points.0": ['platform-modules', 'platformModules.4.points.1'], "points.1": ['platform-modules', 'platformModules.4.points.2'], "points.2": ['platform-modules', 'platformModules.4.points.3'], "points.3": ['platform-modules', 'platformModules.4.points.4'] }), },
    {
      id: "reporting-analytics",
      category: "INSIGHT",
      title: text('platform-modules', 'platformModules.5.title'),
      description: text('platform-modules', 'platformModules.5.description'),
      points: [
        text('platform-modules', 'platformModules.5.points.1'),
        text('platform-modules', 'platformModules.5.points.2'),
        text('platform-modules', 'platformModules.5.points.3'),
        text('platform-modules', 'platformModules.5.points.4')
      ],
      outcome: "Create repeatable operational reports without rebuilding information across disconnected spreadsheets.",
      visual: visuals.reporting,
      ctaLink: "/products/reporting-analytics",
      ctaText: "Explore Reporting & Analytics"
    , ...visualFields({ "title": ['platform-modules', 'platformModules.5.title'], "description": ['platform-modules', 'platformModules.5.description'] , "points.0": ['platform-modules', 'platformModules.5.points.1'], "points.1": ['platform-modules', 'platformModules.5.points.2'], "points.2": ['platform-modules', 'platformModules.5.points.3'], "points.3": ['platform-modules', 'platformModules.5.points.4'] }), },
    {
      id: "integrations",
      category: "CONNECTIONS",
      title: text('platform-modules', 'platformModules.6.title'),
      description: text('platform-modules', 'platformModules.6.description'),
      points: [
        text('platform-modules', 'platformModules.6.points.1'),
        text('platform-modules', 'platformModules.6.points.2'),
        text('platform-modules', 'platformModules.6.points.3'),
        text('platform-modules', 'platformModules.6.points.4')
      ],
      outcome: "Extend operational workflows through configured add-ons and separately assessed integration projects.",
      visual: visuals.integrations,
      ctaLink: "/products/integrations",
      ctaText: "Explore Integrations",
      constraintsWarning: "Additional integrations require documented requirements, available APIs and an agreed implementation scope."
    , ...visualFields({ "title": ['platform-modules', 'platformModules.6.title'], "description": ['platform-modules', 'platformModules.6.description'] , "points.0": ['platform-modules', 'platformModules.6.points.1'], "points.1": ['platform-modules', 'platformModules.6.points.2'], "points.2": ['platform-modules', 'platformModules.6.points.3'], "points.3": ['platform-modules', 'platformModules.6.points.4'] }), }
  ];

  // Connected Operational Flow Stages
  const workflowStages: StageConfig[] = [
    { number: 1, title: text('workflow', 'workflowStages.1.title'), text: text('workflow', 'workflowStages.1.text') , ...visualFields({ "title": ['workflow', 'workflowStages.1.title'], "text": ['workflow', 'workflowStages.1.text'] }), },
    { number: 2, title: text('workflow', 'workflowStages.2.title'), text: text('workflow', 'workflowStages.2.text') , ...visualFields({ "title": ['workflow', 'workflowStages.2.title'], "text": ['workflow', 'workflowStages.2.text'] }), },
    { number: 3, title: text('workflow', 'workflowStages.3.title'), text: text('workflow', 'workflowStages.3.text') , ...visualFields({ "title": ['workflow', 'workflowStages.3.title'], "text": ['workflow', 'workflowStages.3.text'] }), },
    { number: 4, title: text('workflow', 'workflowStages.4.title'), text: text('workflow', 'workflowStages.4.text') , ...visualFields({ "title": ['workflow', 'workflowStages.4.title'], "text": ['workflow', 'workflowStages.4.text'] }), },
    { number: 5, title: text('workflow', 'workflowStages.5.title'), text: text('workflow', 'workflowStages.5.text') , ...visualFields({ "title": ['workflow', 'workflowStages.5.title'], "text": ['workflow', 'workflowStages.5.text'] }), },
    { number: 6, title: text('workflow', 'workflowStages.6.title'), text: text('workflow', 'workflowStages.6.text') , ...visualFields({ "title": ['workflow', 'workflowStages.6.title'], "text": ['workflow', 'workflowStages.6.text'] }), }
  ];

  // Role-Based Experience Roles
  const roleGroups: RoleConfig[] = [
    {
      title: text('role-based-platform-experience', 'roleGroups.1.title'),
      description: text('role-based-platform-experience', 'roleGroups.1.description'),
      modules: ["Reporting & Analytics", "Flight Operations", "Fleet Planning"]
    , ...visualFields({ "title": ['role-based-platform-experience', 'roleGroups.1.title'], "description": ['role-based-platform-experience', 'roleGroups.1.description'] }), },
    {
      title: text('role-based-platform-experience', 'roleGroups.2.title'),
      description: text('role-based-platform-experience', 'roleGroups.2.description'),
      modules: ["Operations & Dispatch", "Flight Tracking", "Incident Logs"]
    , ...visualFields({ "title": ['role-based-platform-experience', 'roleGroups.2.title'], "description": ['role-based-platform-experience', 'roleGroups.2.description'] }), },
    {
      title: text('role-based-platform-experience', 'roleGroups.3.title'),
      description: text('role-based-platform-experience', 'roleGroups.3.description'),
      modules: ["Flight Scheduling", "Operations", "Fleet Planning"]
    , ...visualFields({ "title": ['role-based-platform-experience', 'roleGroups.3.title'], "description": ['role-based-platform-experience', 'roleGroups.3.description'] }), },
    {
      title: text('role-based-platform-experience', 'roleGroups.4.title'),
      description: text('role-based-platform-experience', 'roleGroups.4.description'),
      modules: ["Operations", "Dispatch", "Flight Records"]
    , ...visualFields({ "title": ['role-based-platform-experience', 'roleGroups.4.title'], "description": ['role-based-platform-experience', 'roleGroups.4.description'] }), },
    {
      title: text('role-based-platform-experience', 'roleGroups.5.title'),
      description: text('role-based-platform-experience', 'roleGroups.5.description'),
      modules: ["Crew Management", "FTL", "Crew Access"]
    , ...visualFields({ "title": ['role-based-platform-experience', 'roleGroups.5.title'], "description": ['role-based-platform-experience', 'roleGroups.5.description'] }), }
  ];

  // Configuration and Control Capability Cards
  const capabilityCards: CardConfig[] = [
    {
      title: text('configuration-and-control', 'capabilityCards.1.title'),
      text: text('configuration-and-control', 'capabilityCards.1.text')
    , ...visualFields({ "title": ['configuration-and-control', 'capabilityCards.1.title'], "text": ['configuration-and-control', 'capabilityCards.1.text'] }), },
    {
      title: text('configuration-and-control', 'capabilityCards.2.title'),
      text: text('configuration-and-control', 'capabilityCards.2.text')
    , ...visualFields({ "title": ['configuration-and-control', 'capabilityCards.2.title'], "text": ['configuration-and-control', 'capabilityCards.2.text'] }), },
    {
      title: text('configuration-and-control', 'capabilityCards.3.title'),
      text: text('configuration-and-control', 'capabilityCards.3.text')
    , ...visualFields({ "title": ['configuration-and-control', 'capabilityCards.3.title'], "text": ['configuration-and-control', 'capabilityCards.3.text'] }), },
    {
      title: text('configuration-and-control', 'capabilityCards.4.title'),
      text: text('configuration-and-control', 'capabilityCards.4.text')
    , ...visualFields({ "title": ['configuration-and-control', 'capabilityCards.4.title'], "text": ['configuration-and-control', 'capabilityCards.4.text'] }), }
  ];

  // Implementation Support Points
  const supportPoints: SupportConfig[] = [
    {
      title: text('platform-implementation-support', 'supportPoints.1.title'),
      text: text('platform-implementation-support', 'supportPoints.1.text')
    , ...visualFields({ "title": ['platform-implementation-support', 'supportPoints.1.title'], "text": ['platform-implementation-support', 'supportPoints.1.text'] }), },
    {
      title: text('platform-implementation-support', 'supportPoints.2.title'),
      text: text('platform-implementation-support', 'supportPoints.2.text')
    , ...visualFields({ "title": ['platform-implementation-support', 'supportPoints.2.title'], "text": ['platform-implementation-support', 'supportPoints.2.text'] }), },
    {
      title: text('platform-implementation-support', 'supportPoints.3.title'),
      text: text('platform-implementation-support', 'supportPoints.3.text')
    , ...visualFields({ "title": ['platform-implementation-support', 'supportPoints.3.title'], "text": ['platform-implementation-support', 'supportPoints.3.text'] }), },
    {
      title: text('platform-implementation-support', 'supportPoints.4.title'),
      text: text('platform-implementation-support', 'supportPoints.4.text')
    , ...visualFields({ "title": ['platform-implementation-support', 'supportPoints.4.title'], "text": ['platform-implementation-support', 'supportPoints.4.text'] }), }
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
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 lg:backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
              <Link prefetch={false} {...visualField('hero', 'link')} to="/" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
              <ChevronRight size={10} aria-hidden="true" className="rtl:rotate-180 text-blue-300" />
              <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
            </nav>
          </div>

          <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative isolate z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              <div 
                data-aos="fade-right"
                data-aos-duration="800"
                className="lg:col-span-7 flex flex-col items-start text-start bg-white/95 lg:backdrop-blur-2xl rounded-3xl p-6 sm:p-10 lg:p-12 border border-white/80 shadow-2xl shadow-[#071E3D]/40 text-gray-900"
              >
                <span {...visualField('hero', 'label2')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#0B549F] border border-[#1267E5]/25 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 shadow-xs">
                  <Sparkles size={12} className="text-[#0B549F]" aria-hidden="true" />{text('hero', 'label2')}
                </span>
                
                <h1 {...visualField('hero', 'heading')} className="text-4xl sm:text-6xl font-bold text-gray-950 tracking-tight leading-[1.1] mb-2">
                  {text('hero', 'heading')}
                </h1>
                <h2 {...visualField('hero', 'heading2')} className="text-3xl sm:text-5xl font-bold text-[#0B549F] tracking-tight leading-tight mb-6">
                  {text('hero', 'heading2')}
                </h2>
                
                <p {...visualField('hero', 'body')} className="text-lg sm:text-xl text-gray-800 font-normal leading-relaxed mb-4 max-w-xl">
                  {text('hero', 'body')}
                </p>
                
                <p {...visualField('hero', 'body2')} className="text-base text-gray-600 font-normal leading-relaxed mb-8 max-w-lg">
                  {text('hero', 'body2')}
                </p>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-6">
                  <Link prefetch={false} {...visualField('hero', 'link2')}
                    to="/contact?intent=demo"
                    className="bg-[#C71326] hover:bg-[#A40F20] border border-[#EE1C25] text-white text-center font-bold px-8 py-3.5 rounded-lg text-base transition-all shadow-lg shadow-[#EE1C25]/25 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#EE1C25] focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {text('hero', 'link2')}
                  </Link>
                  <a {...visualField('hero', 'text')}
                    href="#platform-modules"
                    className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 text-center font-semibold px-8 py-3.5 rounded-lg text-base transition-all whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none shadow-xs"
                  >
                    {text('hero', 'text')}
                  </a>
                </div>
                
                <p {...visualField('hero', 'body3')} className="text-xs font-semibold text-gray-600 uppercase tracking-widest font-mono">
                  {text('hero', 'body3')}
                </p>
              </div>

              {/* Connected Visual Card with JOYA at Center and All 6 Modules Orbiting */}
              <div 
                data-aos="fade-left"
                data-aos-duration="850"
                data-aos-delay="150"
                className="lg:col-span-5 relative w-full h-[450px] sm:h-[500px] bg-gradient-to-b from-[#071B33] to-[#0D2E55] text-white lg:backdrop-blur-xl rounded-2xl border border-[#1267E5]/30 shadow-2xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="flex justify-between items-start border-b border-white/10 pb-3 z-20">
                  <div>
                    <span {...visualField('hero', 'label3')} className="text-[10px] font-mono tracking-widest text-[#39BFF8] block uppercase">{text('hero', 'label3')}</span>
                    <span {...visualField('hero', 'label4')} className="text-xs font-bold text-white font-mono tracking-tight uppercase">{text('hero', 'label4')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span {...visualField('hero', 'label5')} className="text-[10px] font-mono text-[#39BFF8] uppercase">{text('hero', 'label5')}</span>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#39BFF8] motion-safe:lg:animate-pulse" />
                  </div>
                </div>

                {/* Central Diagram Arena */}
                <div className="flex-1 relative w-full h-full my-2 flex items-center justify-center">
                  
                  {/* SVG Connectivity Grid & Radar Waves */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid meet">
                    <defs>
                      <radialGradient id="hubCenterGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#1267E5" stopOpacity="0.6" />
                        <stop offset="70%" stopColor="#39BFF8" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#071B33" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="beamLine" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#39BFF8" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#1267E5" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>

                    {/* Central Area Glow */}
                    <circle cx="200" cy="180" r="85" fill="url(#hubCenterGlow)" />

                    {/* Concentric Radar / Orbit Rings */}
                    <circle cx="200" cy="180" r="140" fill="none" stroke="#1267E5" strokeWidth="1" strokeDasharray="4 4" opacity="0.35" />
                    <circle cx="200" cy="180" r="95" fill="none" stroke="#39BFF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
                    <circle cx="200" cy="180" r="55" fill="none" stroke="#1267E5" strokeWidth="1" opacity="0.4" />

                    {/* Connectivity Beams to all 6 Modules */}
                    {/* 1. Top (Flight Scheduling) */}
                    <line x1="200" y1="180" x2="200" y2="45" stroke="url(#beamLine)" strokeWidth="1.5" strokeDasharray="3 3" />
                    {/* 2. Top-Right (Operations) */}
                    <line x1="200" y1="180" x2="315" y2="90" stroke="url(#beamLine)" strokeWidth="1.5" strokeDasharray="3 3" />
                    {/* 3. Bottom-Right (Dispatch) */}
                    <line x1="200" y1="180" x2="315" y2="270" stroke="url(#beamLine)" strokeWidth="1.5" strokeDasharray="3 3" />
                    {/* 4. Bottom (Reporting & Analytics) */}
                    <line x1="200" y1="180" x2="200" y2="315" stroke="url(#beamLine)" strokeWidth="1.5" strokeDasharray="3 3" />
                    {/* 5. Bottom-Left (Fleet Planning) */}
                    <line x1="200" y1="180" x2="85" y2="270" stroke="url(#beamLine)" strokeWidth="1.5" strokeDasharray="3 3" />
                    {/* 6. Top-Left (Crew Management) */}
                    <line x1="200" y1="180" x2="85" y2="90" stroke="url(#beamLine)" strokeWidth="1.5" strokeDasharray="3 3" />

                    {/* Small Node Intersection Dots */}
                    <circle cx="200" cy="45" r="3.5" fill="#39BFF8" />
                    <circle cx="315" cy="90" r="3.5" fill="#39BFF8" />
                    <circle cx="315" cy="270" r="3.5" fill="#39BFF8" />
                    <circle cx="200" cy="315" r="3.5" fill="#39BFF8" />
                    <circle cx="85" cy="270" r="3.5" fill="#39BFF8" />
                    <circle cx="85" cy="90" r="3.5" fill="#39BFF8" />
                  </svg>

                  {/* 1. TOP: Flight Scheduling */}
                  <div className="absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 z-20">
                    <div className="bg-[#071B33]/92 border border-[#1267E5]/60 hover:border-[#39BFF8] lg:backdrop-blur-md rounded-xl py-1 px-2.5 sm:px-3 shadow-lg flex items-center gap-1.5 transition-all hover:scale-105">
                      <Calendar size={13} className="text-[#39BFF8] shrink-0" aria-hidden="true" />
                      <span {...visualField('hero', 'label6')} className="text-[10px] sm:text-xs font-bold text-white tracking-tight whitespace-nowrap">{text('hero', 'label6')}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8] motion-safe:lg:animate-pulse shrink-0" />
                    </div>
                  </div>

                  {/* 2. TOP-RIGHT: Operations */}
                  <div className="absolute top-14 sm:top-16 right-0 sm:right-1 z-20">
                    <div className="bg-[#071B33]/92 border border-[#1267E5]/60 hover:border-[#39BFF8] lg:backdrop-blur-md rounded-xl py-1 px-2.5 sm:px-3 shadow-lg flex items-center gap-1.5 transition-all hover:scale-105">
                      <Activity size={13} className="text-[#39BFF8] shrink-0" aria-hidden="true" />
                      <span {...visualField('hero', 'label7')} className="text-[10px] sm:text-xs font-bold text-white tracking-tight whitespace-nowrap">{text('hero', 'label7')}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8] motion-safe:lg:animate-pulse shrink-0" />
                    </div>
                  </div>

                  {/* 3. BOTTOM-RIGHT: Dispatch */}
                  <div className="absolute bottom-14 sm:bottom-16 right-0 sm:right-1 z-20">
                    <div className="bg-[#071B33]/92 border border-[#1267E5]/60 hover:border-[#39BFF8] lg:backdrop-blur-md rounded-xl py-1 px-2.5 sm:px-3 shadow-lg flex items-center gap-1.5 transition-all hover:scale-105">
                      <Radio size={13} className="text-[#39BFF8] shrink-0" aria-hidden="true" />
                      <span {...visualField('hero', 'label8')} className="text-[10px] sm:text-xs font-bold text-white tracking-tight whitespace-nowrap">{text('hero', 'label8')}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8] motion-safe:lg:animate-pulse shrink-0" />
                    </div>
                  </div>

                  {/* 4. BOTTOM: Reporting & Analytics */}
                  <div className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 z-20">
                    <div className="bg-[#071B33]/92 border border-[#1267E5]/60 hover:border-[#39BFF8] lg:backdrop-blur-md rounded-xl py-1 px-2.5 sm:px-3 shadow-lg flex items-center gap-1.5 transition-all hover:scale-105">
                      <BarChart3 size={13} className="text-[#39BFF8] shrink-0" aria-hidden="true" />
                      <span {...visualField('hero', 'label9')} className="text-[10px] sm:text-xs font-bold text-white tracking-tight whitespace-nowrap">{text('hero', 'label9')}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8] motion-safe:lg:animate-pulse shrink-0" />
                    </div>
                  </div>

                  {/* 5. BOTTOM-LEFT: Fleet Planning */}
                  <div className="absolute bottom-14 sm:bottom-16 left-0 sm:left-1 z-20">
                    <div className="bg-[#071B33]/92 border border-[#1267E5]/60 hover:border-[#39BFF8] lg:backdrop-blur-md rounded-xl py-1 px-2.5 sm:px-3 shadow-lg flex items-center gap-1.5 transition-all hover:scale-105">
                      <Sliders size={13} className="text-[#39BFF8] shrink-0" aria-hidden="true" />
                      <span {...visualField('hero', 'label10')} className="text-[10px] sm:text-xs font-bold text-white tracking-tight whitespace-nowrap">{text('hero', 'label10')}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8] motion-safe:lg:animate-pulse shrink-0" />
                    </div>
                  </div>

                  {/* 6. TOP-LEFT: Crew Management */}
                  <div className="absolute top-14 sm:top-16 left-0 sm:left-1 z-20">
                    <div className="bg-[#071B33]/92 border border-[#1267E5]/60 hover:border-[#39BFF8] lg:backdrop-blur-md rounded-xl py-1 px-2.5 sm:px-3 shadow-lg flex items-center gap-1.5 transition-all hover:scale-105">
                      <Users size={13} className="text-[#39BFF8] shrink-0" aria-hidden="true" />
                      <span {...visualField('hero', 'label11')} className="text-[10px] sm:text-xs font-bold text-white tracking-tight whitespace-nowrap">{text('hero', 'label11')}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39BFF8] motion-safe:lg:animate-pulse shrink-0" />
                    </div>
                  </div>

                  {/* CENTER CORE: JOYA FLEET */}
                  <div className="relative z-30 flex flex-col items-center justify-center">
                    {/* Pulsing Outer Rings */}
                    <div className="absolute w-28 h-28 rounded-full border border-[#39BFF8]/40 motion-safe:lg:animate-ping opacity-25 pointer-events-none" />
                    <div className="absolute w-24 h-24 rounded-full border border-[#1267E5]/50 motion-safe:lg:animate-pulse pointer-events-none" />
                    
                    {/* Central Emblem Badge */}
                    <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full bg-gradient-to-br from-[#1267E5] via-[#0E54BD] to-[#071B33] border-2 border-[#39BFF8] shadow-2xl shadow-[#1267E5]/60 flex flex-col items-center justify-center text-center p-2 transform hover:scale-105 transition-transform">
                      <span {...visualField('hero', 'label12')} className="text-sm sm:text-base font-black tracking-wider text-white font-sans drop-shadow-sm">
                        {text('hero', 'label12')}
                      </span>
                      <span {...visualField('hero', 'label13')} className="text-[8px] font-mono tracking-widest text-[#39BFF8] font-bold uppercase mt-0.5">
                        {text('hero', 'label13')}
                      </span>
                      <div className="w-4 h-0.5 bg-[#39BFF8]/60 rounded-full mt-1" />
                    </div>
                  </div>

                </div>

                <div className="text-center border-t border-white/10 pt-3 z-20">
                  <span {...visualField('hero', 'label14')} className="text-[10px] text-[#AFC0D2] font-mono tracking-tight uppercase">
                    {text('hero', 'label14')}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>
    ),
    'platform-architecture': (
      <section id="platform-architecture" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('platform-architecture', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#0B549F] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('platform-architecture', 'label')}
              </span>
              <h2 {...visualField('platform-architecture', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('platform-architecture', 'heading')}
              </h2>
              <p {...visualField('platform-architecture', 'body')} className="text-lg text-gray-600 leading-relaxed">
                {text('platform-architecture', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
              
              {/* Left side values */}
              <div className="lg:col-span-5 space-y-6">
                
                <div className="bg-white/90 lg:backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs hover:border-[#1267E5]/40 transition-all">
                  <h3 {...visualField('platform-architecture', 'subheading')} className="font-bold text-gray-900 text-lg sm:text-xl mb-2 flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1267E5]" aria-hidden="true" />
                    {text('platform-architecture', 'subheading')}
                  </h3>
                  <p {...visualField('platform-architecture', 'body2')} className="text-sm text-gray-600 leading-relaxed">
                    {text('platform-architecture', 'body2')}
                  </p>
                </div>

                <div className="bg-white/90 lg:backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs hover:border-[#1267E5]/40 transition-all">
                  <h3 {...visualField('platform-architecture', 'subheading2')} className="font-bold text-gray-900 text-lg sm:text-xl mb-2 flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1267E5]" aria-hidden="true" />
                    {text('platform-architecture', 'subheading2')}
                  </h3>
                  <p {...visualField('platform-architecture', 'body3')} className="text-sm text-gray-600 leading-relaxed">
                    {text('platform-architecture', 'body3')}
                  </p>
                </div>

                <div className="bg-white/90 lg:backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs hover:border-[#1267E5]/40 transition-all">
                  <h3 {...visualField('platform-architecture', 'subheading3')} className="font-bold text-gray-900 text-lg sm:text-xl mb-2 flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1267E5]" aria-hidden="true" />
                    {text('platform-architecture', 'subheading3')}
                  </h3>
                  <p {...visualField('platform-architecture', 'body4')} className="text-sm text-gray-600 leading-relaxed">
                    {text('platform-architecture', 'body4')}
                  </p>
                </div>

              </div>

              {/* Connected architecture grid visual */}
              <div className="lg:col-span-7 bg-gradient-to-b from-[#071B33] to-[#0D2E55] text-white rounded-2xl p-8 sm:p-12 border border-[#1267E5]/30 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                
                <div className="mb-6 flex justify-between items-center">
                  <span {...visualField('platform-architecture', 'label2')} className="text-[10px] font-mono tracking-widest text-[#39BFF8] uppercase font-bold">{text('platform-architecture', 'label2')}</span>
                  <span {...visualField('platform-architecture', 'label3')} className="text-[10px] font-mono text-white bg-[#1267E5]/40 px-2.5 py-1 rounded border border-[#1267E5]/50 uppercase">
                    {text('platform-architecture', 'label3')}
                  </span>
                </div>

                <div className="relative grid grid-cols-3 gap-3 my-4">
                  
                  {/* Node Grid representing shared database */}
                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <Calendar size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label4')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label4')}</span>
                  </div>
                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <Compass size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label5')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label5')}</span>
                  </div>
                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <Activity size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label6')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label6')}</span>
                  </div>

                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <Users size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label7')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label7')}</span>
                  </div>
                  {/* Main hub node in the middle */}
                  <div className="bg-white text-[#071B33] rounded-xl p-4 border border-white shadow-lg shadow-[#1267E5]/30 flex flex-col items-center justify-center text-center">
                    <span {...visualField('platform-architecture', 'label8')} className="text-[9px] font-bold tracking-widest uppercase block mb-0.5 text-[#0B549F]">{text('platform-architecture', 'label8')}</span>
                    <span {...visualField('platform-architecture', 'label9')} className="text-xs font-black uppercase tracking-tight text-[#071B33]">{text('platform-architecture', 'label9')}</span>
                  </div>
                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <Radio size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label10')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label10')}</span>
                  </div>

                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <Sliders size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label11')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label11')}</span>
                  </div>
                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <BarChart3 size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label12')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label12')}</span>
                  </div>
                  <div className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl p-4 border border-white/15 flex flex-col items-center justify-center text-center">
                    <Cloud size={18} className="text-[#39BFF8] mb-2" aria-hidden="true" />
                    <span {...visualField('platform-architecture', 'label13')} className="text-xs font-semibold text-white">{text('platform-architecture', 'label13')}</span>
                  </div>

                </div>

                <p {...visualField('platform-architecture', 'body5')} className="text-[11px] text-[#39BFF8]/80 font-mono text-center border-t border-white/10 pt-4 mt-4">
                  {text('platform-architecture', 'body5')}
                </p>
              </div>

            </div>
          </div>
        </section>
    ),
    'platform-modules': (
      <section id="platform-modules" className="py-20 sm:py-32 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-20 text-start">
              <span {...visualField('platform-modules', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#0B549F] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('platform-modules', 'label')}
              </span>
              <h2 {...visualField('platform-modules', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('platform-modules', 'heading')}
              </h2>
              <p {...visualField('platform-modules', 'body')} className="text-lg text-gray-600 leading-relaxed">
                {text('platform-modules', 'body')}
              </p>
            </div>

            <div className="space-y-24">
              {platformModules.map((module, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div 
                    key={module.id} 
                    id={module.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                  >
                    
                    {/* Text Content */}
                    <div className={`lg:col-span-6 flex flex-col items-start bg-white/90 lg:backdrop-blur-md p-8 rounded-2xl border border-gray-200/80 shadow-xs hover:border-[#1267E5]/30 transition-all ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <span className="text-xs font-bold tracking-widest text-[#0B549F] uppercase mb-2 block font-mono">
                        {fa ? translatedModules[index][0] : module.category}
                      </span>
                      <h3 {...visualMember(module, "title")} className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-6">
                        {module.title}
                      </h3>
                      <p {...visualMember(module, "description")} className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
                        {module.description}
                      </p>

                      <ul className="space-y-3.5 mb-8 w-full">
                        {module.points.map((point, ptIdx) => (
                          <li key={ptIdx} className="flex gap-3 items-start text-sm text-gray-900 font-medium">
                            <Check size={16} className="text-[#0B549F] shrink-0 mt-0.5" aria-hidden="true" />
                            <span {...visualMember(module, "points." + ptIdx)}>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {module.constraintsWarning && (
                        <div className="mb-8 px-4 py-3 bg-[#1267E5]/5 border-l-2 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r-lg max-w-md">
                          {module.constraintsWarning}
                        </div>
                      )}

                      <div className="border-t border-gray-200 pt-6 w-full mb-8">
                        <span {...visualField('platform-modules', 'label2')} className="text-[10px] font-mono tracking-widest text-[#0B549F] block uppercase mb-1 font-bold">{text('platform-modules', 'label2')}</span>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                          {fa ? translatedModules[index][1] : module.outcome}
                        </p>
                      </div>

                      <Link prefetch={false}
                        to={module.ctaLink}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#0B549F] hover:text-[#0E54BD] group transition-colors focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none rounded-md px-1 py-0.5"
                      >
                        {fa ? `مشاهدهٔ ${module.title}` : module.ctaText}
                        <ArrowRight size={16} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Mockup Placeholder Card */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} w-full`}>
                      <div className="bg-white/90 lg:backdrop-blur-md p-6 rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
                        <div className="flex justify-between items-center border-b border-gray-200 pb-3.5 mb-6">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                          </div>
                          <span {...visualField('platform-modules', 'label3')} className="text-[10px] font-mono tracking-widest text-[#0B549F] uppercase font-bold">
                            {text('platform-modules', 'label3')}
                          </span>
                        </div>

                        {/* Mockup Body Container */}
                        {module.visual.imageUrl ? (
                          <PlatformProductVisual
                            locale={locale}
                            id={module.visual.id}
                            title={module.visual.title}
                            alt={module.visual.alt}
                            binding={visualImage(module.visual)} imageUrl={module.visual.imageUrl}
                            width={module.visual.width}
                            height={module.visual.height}
                          />
                        ) : (
                          <div className="bg-gradient-to-b from-[#071B33] to-[#0D2E55] text-white rounded-xl aspect-[16/10] p-6 flex flex-col justify-between relative overflow-hidden border border-[#1267E5]/30">
                            <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                            
                            <div className="flex justify-between items-start z-10">
                              <div>
                                <span {...visualField('platform-modules', 'label4')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-bold">{text('platform-modules', 'label4')}</span>
                                <h4 {...visualMember(module.visual, "title")} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                                  {module.visual.title}
                                </h4>
                              </div>
                            </div>

                            <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
                              <p {...visualMember(module.visual, "description")} className="text-[11px] text-blue-100 font-medium leading-relaxed max-w-sm">
                                {module.visual.description}
                              </p>
                              
                              <div className="space-y-2 pt-2">
                                <div className="h-2 w-11/12 bg-white/20 rounded" />
                                <div className="h-2 w-10/12 bg-white/20 rounded" />
                                <div className="h-2 w-8/12 bg-white/20 rounded" />
                              </div>
                            </div>

                            <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-[#39BFF8] font-mono z-10">
                              <span {...visualField('platform-modules', 'label5')}>{text('platform-modules', 'label5')}</span>
                              <span {...visualField('platform-modules', 'label6')}>{text('platform-modules', 'label6')}</span>
                            </div>
                          </div>
                        )}

                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </section>
    ),
    'workflow': (
      <PlatformWorkflowSelector workflowStages={workflowStages} section={saved.get('workflow')} />
    ),
    'role-based-platform-experience': (
      <section id="role-based-platform-experience" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('role-based-platform-experience', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#0B549F] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('role-based-platform-experience', 'label')}
              </span>
              <h2 {...visualField('role-based-platform-experience', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('role-based-platform-experience', 'heading')}
              </h2>
              <p {...visualField('role-based-platform-experience', 'body')} className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {text('role-based-platform-experience', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {roleGroups.map((role, index) => (
                <div 
                  key={role.title}
                  className="bg-white/90 lg:backdrop-blur-md p-8 rounded-2xl border border-gray-200/80 shadow-xs flex flex-col justify-between hover:border-[#1267E5]/40 hover:shadow-md transition-all"
                >
                  <div>
                    <span {...visualField('role-based-platform-experience', 'label2')} className="text-[10px] font-mono tracking-widest text-[#0B549F] uppercase block mb-2 font-bold">
                      {text('role-based-platform-experience', 'label2')}
                    </span>
                    <h3 {...visualMember(role, "title")} className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 tracking-tight">
                      {role.title}
                    </h3>
                    <p {...visualMember(role, "description")} className="text-sm text-gray-600 leading-relaxed mb-8">
                      {role.description}
                    </p>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <span {...visualField('role-based-platform-experience', 'label3')} className="text-[9px] font-mono tracking-widest text-gray-600 block uppercase mb-3 font-bold">
                      {text('role-based-platform-experience', 'label3')}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(fa ? translatedRoleModules[index] : role.modules).map((modName) => (
                        <span 
                          key={modName}
                          className="text-xs bg-[#1267E5]/10 text-[#0B549F] border border-[#1267E5]/20 px-3 py-1 rounded-lg font-medium"
                        >
                          {modName}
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
    'configuration-and-control': (
      <section id="configuration-and-control" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('configuration-and-control', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#0B549F] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('configuration-and-control', 'label')}
              </span>
              <h2 {...visualField('configuration-and-control', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('configuration-and-control', 'heading')}
              </h2>
              <p {...visualField('configuration-and-control', 'body')} className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {text('configuration-and-control', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {capabilityCards.map((card, index) => (
                <div 
                  key={index}
                  className="bg-white/90 lg:backdrop-blur-md p-6 rounded-2xl border border-gray-200/80 shadow-xs flex flex-col justify-between hover:border-[#1267E5]/40 transition-all"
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

            <div className="text-center pt-4">
              <Link prefetch={false} {...visualField('configuration-and-control', 'link')}
                to="/contact?intent=customization"
                className="inline-flex items-center gap-2 px-8 py-3.5 aviation-cta-bg hover:brightness-110 border border-[#1267E5]/30 text-white font-bold rounded-lg text-sm sm:text-base transition-all group shadow-lg shadow-[#1267E5]/25 focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {text('configuration-and-control', 'link')}
                <ArrowRight size={16} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>

          </div>
        </section>
    ),
    'platform-implementation-support': (
      <section id="platform-implementation-support" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('platform-implementation-support', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#0B549F] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                {text('platform-implementation-support', 'label')}
              </span>
              <h2 {...visualField('platform-implementation-support', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('platform-implementation-support', 'heading')}
              </h2>
              <p {...visualField('platform-implementation-support', 'body')} className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {text('platform-implementation-support', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {supportPoints.map((point, pIdx) => (
                <div key={point.title} className="flex flex-col text-start bg-white/90 lg:backdrop-blur-md p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="w-9 h-9 rounded-full bg-[#1267E5] text-white flex items-center justify-center font-bold text-sm mb-4 shadow-md shadow-[#1267E5]/30">
                    {pIdx + 1}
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

            <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <p {...visualField('platform-implementation-support', 'body2')} className="text-xs text-gray-600 max-w-md font-medium">
                {text('platform-implementation-support', 'body2')}
              </p>
              <Link prefetch={false} {...visualField('platform-implementation-support', 'link')}
                to="/contact?intent=demo"
                className="bg-[#C71326] hover:bg-[#A40F20] text-white font-bold px-6 py-3 rounded-lg text-xs sm:text-sm transition-colors whitespace-nowrap inline-flex items-center gap-2 group shadow-md shadow-[#EE1C25]/25 focus-visible:ring-2 focus-visible:ring-[#EE1C25] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {text('platform-implementation-support', 'link')}
                <ArrowRight size={14} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>

          </div>
        </section>
    ),
    'product-cta-section': (
      <section id="product-cta-section" className="py-20 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto w-full pointer-events-auto overflow-hidden relative isolate">
          <div className="bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] rounded-3xl p-8 sm:p-16 text-white text-center relative overflow-hidden flex flex-col items-center shadow-2xl border border-[#1267E5]/30">
            <div className="relative z-10 max-w-3xl flex flex-col items-center">
              <span {...visualField('product-cta-section', 'label')} className="text-xs font-bold text-[#39BFF8] uppercase tracking-widest mb-4 font-mono">
                {text('product-cta-section', 'label')}
              </span>
              <h2 {...visualField('product-cta-section', 'heading')} className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight leading-tight text-white">
                {text('product-cta-section', 'heading')}
              </h2>
              <p {...visualField('product-cta-section', 'body')} className="text-base sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed mb-10">
                {text('product-cta-section', 'body')}
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8">
                <Link prefetch={false} {...visualField('product-cta-section', 'link')}
                  to="/contact?intent=demo"
                  className="bg-[#C71326] hover:bg-[#A40F20] text-white text-center font-bold px-8 py-3.5 rounded-lg text-sm sm:text-base shadow-lg shadow-[#EE1C25]/25 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {text('product-cta-section', 'link')}
                </Link>
              </div>

              <p {...visualField('product-cta-section', 'body2')} className="text-xs text-blue-200/80 font-medium tracking-wide">
                {text('product-cta-section', 'body2')}
              </p>
            </div>
          </div>
        </section>
    ),
  };
  const order = new Set([...saved.keys(), ...PLATFORM_CONTENT.sections.map(({ id }) => id)]);

  return (
    <div className="w-full pointer-events-auto min-h-screen font-sans text-gray-900">
        {[...order].filter((id) => Object.hasOwn(blocks, id) && saved.get(id)?.visible !== false).map((id) => (
          <Fragment key={id}>{blocks[id]}</Fragment>
        ))}
      </div>
  );
}
