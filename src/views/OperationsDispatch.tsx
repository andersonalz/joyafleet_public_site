import { visualField, visualMember, visualImage, visualFields } from '../content/visual-binding';
import { productUi } from '../content/product-ui';
import { Fragment, type ReactNode as ProductBlock } from 'react';
import { PRODUCT_CONTENT as productContent } from '../content/product-pages/operations-dispatch';
import { productVisuals, productText, productImage } from '../content/product-copy';
import type { ContentDocument } from '../content/site-contract';
import Link from '../components/RouterLink';
import Image from 'next/image';
import { HeroBackground } from '../components/HeroBackground';
import { DispatchExecutionSelector, type ExecutionStage } from '../components/DispatchExecutionSelector';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Workflow,
  Sparkles,
  Radio
} from 'lucide-react';

// Workflow visual placeholder definition
interface ProductVisual {
  width?: number;
  height?: number;
  id: string;
  title: string;
  description: string;
  aspectRatio: '16:9' | '16:10';
  alt: string;
  imageUrl?: string;
}


const OPERATIONS_VISUALS: Record<string, ProductVisual> = {
  tripmgmt1: {
    id: "tripmgmt-operations",
    title: "Trip & Multi-Leg Operations View",
    description: "Workflow representation of trip management workflows including individual flights, connected multi-leg trips and operational information.",
    aspectRatio: "16:10",
    alt: "JoyaFleet trip management workspace with connected flights and operational trip details",
    imageUrl: "/images/operations-trip-management-interface.png"
  },
  tripmgmt2: {
    id: "coordination-operations",
    title: "Aircraft & Crew Coordination View",
    description: "Workflow representation of aircraft and crew information connected to operational flight records.",
    aspectRatio: "16:10",
    alt: "Workflow representation of aircraft and crew information connected to operational flight records",
  },
  tripmgmt3: {
    id: "route-operations",
    title: "Operational Route Information View",
    description: "Workflow representation of route information, airport details and operational trip context.",
    aspectRatio: "16:10",
    alt: "Workflow representation of route information, airport details and operational trip context",
  },
  tripmgmt4: {
    id: "context-operations",
    title: "Trip Information & Supporting Records View",
    description: "Workflow representation of supporting trip records, notes, attachments and operational context.",
    aspectRatio: "16:10",
    alt: "Workflow representation of supporting trip records, notes, attachments and operational context",
  },
  dispatchWorkspace: {
    id: "dispatch-workspace",
    title: "Dispatch Release Workflow Overview",
    description: "Workflow representation of dispatch preparation, configurable checks, approval steps and operational release records.",
    aspectRatio: "16:9",
    alt: "Workflow representation of dispatch release activities, operational checks, approvals and release records.",
  },
  journeyRecords: {
    id: "journey-records",
    title: "Journey Records Workflow Overview",
    description: "Workflow representation of completed flight records, journey history, actual times, fuel information and operational data.",
    aspectRatio: "16:10",
    alt: "Workflow representation of journey records, completed flights and operational history.",
  },
  operationsWorkspace: {
    id: "operations-workspace",
    title: "Operations & Dispatch Workflow Overview",
    description: "Workflow representation of trip management, dispatch activities, operational records and completed flight information.",
    aspectRatio: "16:9",
    alt: "JoyaFleet operations and dispatch interface",
    imageUrl: "/images/operations-dispatch-interface.png"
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
}

interface OperationalGroup {
  title: string;
  description: string;
  points: string[];
}

interface DispatchStage {
  number: string;
  title: string;
  text: string;
  statusLabel: string;
  statusBg: string;
  statusText: string;
}

interface DispatchCapability {
  title: string;
  text: string;
}

interface LargeRecordCard {
  title: string;
  description: string;
  points: string[];
}

interface TraceabilityCard {
  title: string;
  text: string;
}

interface RoleCard {
  title: string;
  description: string;
  points: string[];
}

interface ConnectedModule {
  title: string;
  text: string;
  path: string;
}

interface ConfigCard {
  title: string;
  text: string;
}

export default function OperationsDispatch({ document = productContent, locale = 'en' }: { document?: ContentDocument; locale?: 'en' | 'fa' }) {
  const ui = (value: string) => productUi(value, locale);
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const visuals = productVisuals(OPERATIONS_VISUALS, saved.get('operations-workflow-visual'), productContent.sections.find((section) => section.id === 'operations-workflow-visual'), locale);
  const text = (id: string, key: string) => productText(saved.get(id), productContent, id, key);
  const image = (id: string, key: string) => productImage(saved.get(id), productContent, id, key, locale);
  // Challenge Cards (Section 2)
  const valueCards: ValueCard[] = [
    {
      title: text('the-operational-challenge', 'valueCards.1.title'),
      text: text('the-operational-challenge', 'valueCards.1.text')
    , ...visualFields({ "title": ['the-operational-challenge', 'valueCards.1.title'], "text": ['the-operational-challenge', 'valueCards.1.text'] }), },
    {
      title: text('the-operational-challenge', 'valueCards.2.title'),
      text: text('the-operational-challenge', 'valueCards.2.text')
    , ...visualFields({ "title": ['the-operational-challenge', 'valueCards.2.title'], "text": ['the-operational-challenge', 'valueCards.2.text'] }), },
    {
      title: text('the-operational-challenge', 'valueCards.3.title'),
      text: text('the-operational-challenge', 'valueCards.3.text')
    , ...visualFields({ "title": ['the-operational-challenge', 'valueCards.3.title'], "text": ['the-operational-challenge', 'valueCards.3.text'] }), }
  ];

  // Trip Management Capability Blocks (Section 3)
  const tripCapabilities: CapabilityBlock[] = [
    {
      title: text('trip-management', 'tripCapabilities.1.title'),
      description: text('trip-management', 'tripCapabilities.1.description'),
      points: [
        text('trip-management', 'tripCapabilities.1.points.1'),
        text('trip-management', 'tripCapabilities.1.points.2'),
        text('trip-management', 'tripCapabilities.1.points.3'),
        text('trip-management', 'tripCapabilities.1.points.4')
      ],
      visual: visuals.tripmgmt1
    , ...visualFields({ "title": ['trip-management', 'tripCapabilities.1.title'], "description": ['trip-management', 'tripCapabilities.1.description'] , "points.0": ['trip-management', 'tripCapabilities.1.points.1'], "points.1": ['trip-management', 'tripCapabilities.1.points.2'], "points.2": ['trip-management', 'tripCapabilities.1.points.3'], "points.3": ['trip-management', 'tripCapabilities.1.points.4'] }), },
    {
      title: text('trip-management', 'tripCapabilities.2.title'),
      description: text('trip-management', 'tripCapabilities.2.description'),
      points: [
        text('trip-management', 'tripCapabilities.2.points.1'),
        text('trip-management', 'tripCapabilities.2.points.2'),
        text('trip-management', 'tripCapabilities.2.points.3'),
        text('trip-management', 'tripCapabilities.2.points.4')
      ],
      visual: visuals.tripmgmt2
    , ...visualFields({ "title": ['trip-management', 'tripCapabilities.2.title'], "description": ['trip-management', 'tripCapabilities.2.description'] , "points.0": ['trip-management', 'tripCapabilities.2.points.1'], "points.1": ['trip-management', 'tripCapabilities.2.points.2'], "points.2": ['trip-management', 'tripCapabilities.2.points.3'], "points.3": ['trip-management', 'tripCapabilities.2.points.4'] }), },
    {
      title: text('trip-management', 'tripCapabilities.3.title'),
      description: text('trip-management', 'tripCapabilities.3.description'),
      points: [
        text('trip-management', 'tripCapabilities.3.points.1'),
        text('trip-management', 'tripCapabilities.3.points.2'),
        text('trip-management', 'tripCapabilities.3.points.3'),
        text('trip-management', 'tripCapabilities.3.points.4')
      ],
      visual: visuals.tripmgmt3
    , ...visualFields({ "title": ['trip-management', 'tripCapabilities.3.title'], "description": ['trip-management', 'tripCapabilities.3.description'] , "points.0": ['trip-management', 'tripCapabilities.3.points.1'], "points.1": ['trip-management', 'tripCapabilities.3.points.2'], "points.2": ['trip-management', 'tripCapabilities.3.points.3'], "points.3": ['trip-management', 'tripCapabilities.3.points.4'] }), },
    {
      title: text('trip-management', 'tripCapabilities.4.title'),
      description: text('trip-management', 'tripCapabilities.4.description'),
      points: [
        text('trip-management', 'tripCapabilities.4.points.1'),
        text('trip-management', 'tripCapabilities.4.points.2'),
        text('trip-management', 'tripCapabilities.4.points.3'),
        text('trip-management', 'tripCapabilities.4.points.4')
      ],
      visual: visuals.tripmgmt4
    , ...visualFields({ "title": ['trip-management', 'tripCapabilities.4.title'], "description": ['trip-management', 'tripCapabilities.4.description'] , "points.0": ['trip-management', 'tripCapabilities.4.points.1'], "points.1": ['trip-management', 'tripCapabilities.4.points.2'], "points.2": ['trip-management', 'tripCapabilities.4.points.3'], "points.3": ['trip-management', 'tripCapabilities.4.points.4'] }), }
  ];

  // Operational Context Groups (Section 4)
  const operationalGroups: OperationalGroup[] = [
    {
      title: text('operational-information-in-one-workflow', 'operationalGroups.1.title'),
      description: text('operational-information-in-one-workflow', 'operationalGroups.1.description'),
      points: [
        text('operational-information-in-one-workflow', 'operationalGroups.1.points.1'),
        text('operational-information-in-one-workflow', 'operationalGroups.1.points.2'),
        text('operational-information-in-one-workflow', 'operationalGroups.1.points.3'),
        text('operational-information-in-one-workflow', 'operationalGroups.1.points.4')
      ]
    , ...visualFields({ "title": ['operational-information-in-one-workflow', 'operationalGroups.1.title'], "description": ['operational-information-in-one-workflow', 'operationalGroups.1.description'] , "points.0": ['operational-information-in-one-workflow', 'operationalGroups.1.points.1'], "points.1": ['operational-information-in-one-workflow', 'operationalGroups.1.points.2'], "points.2": ['operational-information-in-one-workflow', 'operationalGroups.1.points.3'], "points.3": ['operational-information-in-one-workflow', 'operationalGroups.1.points.4'] }), },
    {
      title: text('operational-information-in-one-workflow', 'operationalGroups.2.title'),
      description: text('operational-information-in-one-workflow', 'operationalGroups.2.description'),
      points: [
        text('operational-information-in-one-workflow', 'operationalGroups.2.points.1'),
        text('operational-information-in-one-workflow', 'operationalGroups.2.points.2'),
        text('operational-information-in-one-workflow', 'operationalGroups.2.points.3')
      ]
    , ...visualFields({ "title": ['operational-information-in-one-workflow', 'operationalGroups.2.title'], "description": ['operational-information-in-one-workflow', 'operationalGroups.2.description'] , "points.0": ['operational-information-in-one-workflow', 'operationalGroups.2.points.1'], "points.1": ['operational-information-in-one-workflow', 'operationalGroups.2.points.2'], "points.2": ['operational-information-in-one-workflow', 'operationalGroups.2.points.3'] }), },
    {
      title: text('operational-information-in-one-workflow', 'operationalGroups.3.title'),
      description: text('operational-information-in-one-workflow', 'operationalGroups.3.description'),
      points: [
        text('operational-information-in-one-workflow', 'operationalGroups.3.points.1'),
        text('operational-information-in-one-workflow', 'operationalGroups.3.points.2'),
        text('operational-information-in-one-workflow', 'operationalGroups.3.points.3')
      ]
    , ...visualFields({ "title": ['operational-information-in-one-workflow', 'operationalGroups.3.title'], "description": ['operational-information-in-one-workflow', 'operationalGroups.3.description'] , "points.0": ['operational-information-in-one-workflow', 'operationalGroups.3.points.1'], "points.1": ['operational-information-in-one-workflow', 'operationalGroups.3.points.2'], "points.2": ['operational-information-in-one-workflow', 'operationalGroups.3.points.3'] }), },
    {
      title: text('operational-information-in-one-workflow', 'operationalGroups.4.title'),
      description: text('operational-information-in-one-workflow', 'operationalGroups.4.description'),
      points: [
        text('operational-information-in-one-workflow', 'operationalGroups.4.points.1'),
        text('operational-information-in-one-workflow', 'operationalGroups.4.points.2'),
        text('operational-information-in-one-workflow', 'operationalGroups.4.points.3')
      ]
    , ...visualFields({ "title": ['operational-information-in-one-workflow', 'operationalGroups.4.title'], "description": ['operational-information-in-one-workflow', 'operationalGroups.4.description'] , "points.0": ['operational-information-in-one-workflow', 'operationalGroups.4.points.1'], "points.1": ['operational-information-in-one-workflow', 'operationalGroups.4.points.2'], "points.2": ['operational-information-in-one-workflow', 'operationalGroups.4.points.3'] }), }
  ];

  // Dispatch Release Stages (Section 5)
  const dispatchStages: DispatchStage[] = [
    {
      number: "01",
      title: text('structured-dispatch-release', 'dispatchStages.1.title'),
      text: text('structured-dispatch-release', 'dispatchStages.1.text'),
      statusLabel: text('structured-dispatch-release', 'dispatchStages.1.statusLabel'),
      statusBg: "bg-gray-100 border-gray-300 text-gray-700",
      statusText: "Drafting Release"
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchStages.1.title'], "text": ['structured-dispatch-release', 'dispatchStages.1.text'], "statusLabel": ['structured-dispatch-release', 'dispatchStages.1.statusLabel'] }), },
    {
      number: "02",
      title: text('structured-dispatch-release', 'dispatchStages.2.title'),
      text: text('structured-dispatch-release', 'dispatchStages.2.text'),
      statusLabel: text('structured-dispatch-release', 'dispatchStages.2.statusLabel'),
      statusBg: "bg-amber-50 border-amber-300 text-amber-700",
      statusText: "Ready for Crew"
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchStages.2.title'], "text": ['structured-dispatch-release', 'dispatchStages.2.text'], "statusLabel": ['structured-dispatch-release', 'dispatchStages.2.statusLabel'] }), },
    {
      number: "03",
      title: text('structured-dispatch-release', 'dispatchStages.3.title'),
      text: text('structured-dispatch-release', 'dispatchStages.3.text'),
      statusLabel: text('structured-dispatch-release', 'dispatchStages.3.statusLabel'),
      statusBg: "bg-emerald-50 border-emerald-300 text-emerald-700",
      statusText: "Approved Release"
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchStages.3.title'], "text": ['structured-dispatch-release', 'dispatchStages.3.text'], "statusLabel": ['structured-dispatch-release', 'dispatchStages.3.statusLabel'] }), },
    {
      number: "04",
      title: text('structured-dispatch-release', 'dispatchStages.4.title'),
      text: text('structured-dispatch-release', 'dispatchStages.4.text'),
      statusLabel: text('structured-dispatch-release', 'dispatchStages.4.statusLabel'),
      statusBg: "bg-rose-50 border-rose-300 text-rose-700",
      statusText: "Needs Attention"
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchStages.4.title'], "text": ['structured-dispatch-release', 'dispatchStages.4.text'], "statusLabel": ['structured-dispatch-release', 'dispatchStages.4.statusLabel'] }), }
  ];

  // Dispatch Capabilities (Section 5)
  const dispatchCapabilities: DispatchCapability[] = [
    {
      title: text('structured-dispatch-release', 'dispatchCapabilities.1.title'),
      text: text('structured-dispatch-release', 'dispatchCapabilities.1.text')
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchCapabilities.1.title'], "text": ['structured-dispatch-release', 'dispatchCapabilities.1.text'] }), },
    {
      title: text('structured-dispatch-release', 'dispatchCapabilities.2.title'),
      text: text('structured-dispatch-release', 'dispatchCapabilities.2.text')
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchCapabilities.2.title'], "text": ['structured-dispatch-release', 'dispatchCapabilities.2.text'] }), },
    {
      title: text('structured-dispatch-release', 'dispatchCapabilities.3.title'),
      text: text('structured-dispatch-release', 'dispatchCapabilities.3.text')
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchCapabilities.3.title'], "text": ['structured-dispatch-release', 'dispatchCapabilities.3.text'] }), },
    {
      title: text('structured-dispatch-release', 'dispatchCapabilities.4.title'),
      text: text('structured-dispatch-release', 'dispatchCapabilities.4.text')
    , ...visualFields({ "title": ['structured-dispatch-release', 'dispatchCapabilities.4.title'], "text": ['structured-dispatch-release', 'dispatchCapabilities.4.text'] }), }
  ];

  // Execution Stages (Section 6)
  const executionStages: ExecutionStage[] = [
    {
      number: "01",
      title: text('from-dispatch-to-flight-execution', 'executionStages.1.title'),
      text: text('from-dispatch-to-flight-execution', 'executionStages.1.text')
    , ...visualFields({ "title": ['from-dispatch-to-flight-execution', 'executionStages.1.title'], "text": ['from-dispatch-to-flight-execution', 'executionStages.1.text'] }), },
    {
      number: "02",
      title: text('from-dispatch-to-flight-execution', 'executionStages.2.title'),
      text: text('from-dispatch-to-flight-execution', 'executionStages.2.text')
    , ...visualFields({ "title": ['from-dispatch-to-flight-execution', 'executionStages.2.title'], "text": ['from-dispatch-to-flight-execution', 'executionStages.2.text'] }), },
    {
      number: "03",
      title: text('from-dispatch-to-flight-execution', 'executionStages.3.title'),
      text: text('from-dispatch-to-flight-execution', 'executionStages.3.text')
    , ...visualFields({ "title": ['from-dispatch-to-flight-execution', 'executionStages.3.title'], "text": ['from-dispatch-to-flight-execution', 'executionStages.3.text'] }), },
    {
      number: "04",
      title: text('from-dispatch-to-flight-execution', 'executionStages.4.title'),
      text: text('from-dispatch-to-flight-execution', 'executionStages.4.text')
    , ...visualFields({ "title": ['from-dispatch-to-flight-execution', 'executionStages.4.title'], "text": ['from-dispatch-to-flight-execution', 'executionStages.4.text'] }), },
    {
      number: "05",
      title: text('from-dispatch-to-flight-execution', 'executionStages.5.title'),
      text: text('from-dispatch-to-flight-execution', 'executionStages.5.text')
    , ...visualFields({ "title": ['from-dispatch-to-flight-execution', 'executionStages.5.title'], "text": ['from-dispatch-to-flight-execution', 'executionStages.5.text'] }), }
  ];

  // Actual Times, Fuel, and Journey Cards (Section 7)
  const largeRecordCards: LargeRecordCard[] = [
    {
      title: text('actual-times-fuel-and-journey-records', 'largeRecordCards.1.title'),
      description: text('actual-times-fuel-and-journey-records', 'largeRecordCards.1.description'),
      points: [
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.1'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.2'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.3'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.4'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.5')
      ]
    , ...visualFields({ "title": ['actual-times-fuel-and-journey-records', 'largeRecordCards.1.title'], "description": ['actual-times-fuel-and-journey-records', 'largeRecordCards.1.description'] , "points.0": ['actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.1'], "points.1": ['actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.2'], "points.2": ['actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.3'], "points.3": ['actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.4'], "points.4": ['actual-times-fuel-and-journey-records', 'largeRecordCards.1.points.5'] }), },
    {
      title: text('actual-times-fuel-and-journey-records', 'largeRecordCards.2.title'),
      description: text('actual-times-fuel-and-journey-records', 'largeRecordCards.2.description'),
      points: [
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.1'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.2'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.3'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.4')
      ]
    , ...visualFields({ "title": ['actual-times-fuel-and-journey-records', 'largeRecordCards.2.title'], "description": ['actual-times-fuel-and-journey-records', 'largeRecordCards.2.description'] , "points.0": ['actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.1'], "points.1": ['actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.2'], "points.2": ['actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.3'], "points.3": ['actual-times-fuel-and-journey-records', 'largeRecordCards.2.points.4'] }), },
    {
      title: text('actual-times-fuel-and-journey-records', 'largeRecordCards.3.title'),
      description: text('actual-times-fuel-and-journey-records', 'largeRecordCards.3.description'),
      points: [
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.1'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.2'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.3'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.4')
      ]
    , ...visualFields({ "title": ['actual-times-fuel-and-journey-records', 'largeRecordCards.3.title'], "description": ['actual-times-fuel-and-journey-records', 'largeRecordCards.3.description'] , "points.0": ['actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.1'], "points.1": ['actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.2'], "points.2": ['actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.3'], "points.3": ['actual-times-fuel-and-journey-records', 'largeRecordCards.3.points.4'] }), },
    {
      title: text('actual-times-fuel-and-journey-records', 'largeRecordCards.4.title'),
      description: text('actual-times-fuel-and-journey-records', 'largeRecordCards.4.description'),
      points: [
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.1'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.2'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.3'),
        text('actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.4')
      ]
    , ...visualFields({ "title": ['actual-times-fuel-and-journey-records', 'largeRecordCards.4.title'], "description": ['actual-times-fuel-and-journey-records', 'largeRecordCards.4.description'] , "points.0": ['actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.1'], "points.1": ['actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.2'], "points.2": ['actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.3'], "points.3": ['actual-times-fuel-and-journey-records', 'largeRecordCards.4.points.4'] }), }
  ];

  // Operational Traceability Cards (Section 8)
  const traceabilityCards: TraceabilityCard[] = [
    {
      title: text('operational-history-and-visibility', 'traceabilityCards.1.title'),
      text: text('operational-history-and-visibility', 'traceabilityCards.1.text')
    , ...visualFields({ "title": ['operational-history-and-visibility', 'traceabilityCards.1.title'], "text": ['operational-history-and-visibility', 'traceabilityCards.1.text'] }), },
    {
      title: text('operational-history-and-visibility', 'traceabilityCards.2.title'),
      text: text('operational-history-and-visibility', 'traceabilityCards.2.text')
    , ...visualFields({ "title": ['operational-history-and-visibility', 'traceabilityCards.2.title'], "text": ['operational-history-and-visibility', 'traceabilityCards.2.text'] }), },
    {
      title: text('operational-history-and-visibility', 'traceabilityCards.3.title'),
      text: text('operational-history-and-visibility', 'traceabilityCards.3.text')
    , ...visualFields({ "title": ['operational-history-and-visibility', 'traceabilityCards.3.title'], "text": ['operational-history-and-visibility', 'traceabilityCards.3.text'] }), },
    {
      title: text('operational-history-and-visibility', 'traceabilityCards.4.title'),
      text: text('operational-history-and-visibility', 'traceabilityCards.4.text')
    , ...visualFields({ "title": ['operational-history-and-visibility', 'traceabilityCards.4.title'], "text": ['operational-history-and-visibility', 'traceabilityCards.4.text'] }), }
  ];

  // Role Cards (Section 9)
  const roleCards: RoleCard[] = [
    {
      title: text('role-based-operations', 'roleCards.1.title'),
      description: text('role-based-operations', 'roleCards.1.description'),
      points: [
        text('role-based-operations', 'roleCards.1.points.1'),
        text('role-based-operations', 'roleCards.1.points.2'),
        text('role-based-operations', 'roleCards.1.points.3')
      ]
    , ...visualFields({ "title": ['role-based-operations', 'roleCards.1.title'], "description": ['role-based-operations', 'roleCards.1.description'] , "points.0": ['role-based-operations', 'roleCards.1.points.1'], "points.1": ['role-based-operations', 'roleCards.1.points.2'], "points.2": ['role-based-operations', 'roleCards.1.points.3'] }), },
    {
      title: text('role-based-operations', 'roleCards.2.title'),
      description: text('role-based-operations', 'roleCards.2.description'),
      points: [
        text('role-based-operations', 'roleCards.2.points.1'),
        text('role-based-operations', 'roleCards.2.points.2'),
        text('role-based-operations', 'roleCards.2.points.3')
      ]
    , ...visualFields({ "title": ['role-based-operations', 'roleCards.2.title'], "description": ['role-based-operations', 'roleCards.2.description'] , "points.0": ['role-based-operations', 'roleCards.2.points.1'], "points.1": ['role-based-operations', 'roleCards.2.points.2'], "points.2": ['role-based-operations', 'roleCards.2.points.3'] }), },
    {
      title: text('role-based-operations', 'roleCards.3.title'),
      description: text('role-based-operations', 'roleCards.3.description'),
      points: [
        text('role-based-operations', 'roleCards.3.points.1'),
        text('role-based-operations', 'roleCards.3.points.2'),
        text('role-based-operations', 'roleCards.3.points.3')
      ]
    , ...visualFields({ "title": ['role-based-operations', 'roleCards.3.title'], "description": ['role-based-operations', 'roleCards.3.description'] , "points.0": ['role-based-operations', 'roleCards.3.points.1'], "points.1": ['role-based-operations', 'roleCards.3.points.2'], "points.2": ['role-based-operations', 'roleCards.3.points.3'] }), },
    {
      title: text('role-based-operations', 'roleCards.4.title'),
      description: text('role-based-operations', 'roleCards.4.description'),
      points: [
        text('role-based-operations', 'roleCards.4.points.1'),
        text('role-based-operations', 'roleCards.4.points.2'),
        text('role-based-operations', 'roleCards.4.points.3')
      ]
    , ...visualFields({ "title": ['role-based-operations', 'roleCards.4.title'], "description": ['role-based-operations', 'roleCards.4.description'] , "points.0": ['role-based-operations', 'roleCards.4.points.1'], "points.1": ['role-based-operations', 'roleCards.4.points.2'], "points.2": ['role-based-operations', 'roleCards.4.points.3'] }), }
  ];

  // Connected Module Links (Section 10)
  const connectedModules: ConnectedModule[] = [
    {
      title: text('connected-to-the-platform', 'connectedModules.1.title'),
      text: text('connected-to-the-platform', 'connectedModules.1.text'),
      path: "/products/flight-scheduling"
    , ...visualFields({ "title": ['connected-to-the-platform', 'connectedModules.1.title'], "text": ['connected-to-the-platform', 'connectedModules.1.text'] }), },
    {
      title: text('connected-to-the-platform', 'connectedModules.2.title'),
      text: text('connected-to-the-platform', 'connectedModules.2.text'),
      path: "/products/crew-management-ftl"
    , ...visualFields({ "title": ['connected-to-the-platform', 'connectedModules.2.title'], "text": ['connected-to-the-platform', 'connectedModules.2.text'] }), },
    {
      title: text('connected-to-the-platform', 'connectedModules.3.title'),
      text: text('connected-to-the-platform', 'connectedModules.3.text'),
      path: "/products/fleet-maintenance"
    , ...visualFields({ "title": ['connected-to-the-platform', 'connectedModules.3.title'], "text": ['connected-to-the-platform', 'connectedModules.3.text'] }), },
    {
      title: text('connected-to-the-platform', 'connectedModules.4.title'),
      text: text('connected-to-the-platform', 'connectedModules.4.text'),
      path: "/products/reporting-analytics"
    , ...visualFields({ "title": ['connected-to-the-platform', 'connectedModules.4.title'], "text": ['connected-to-the-platform', 'connectedModules.4.text'] }), },
    {
      title: text('connected-to-the-platform', 'connectedModules.5.title'),
      text: text('connected-to-the-platform', 'connectedModules.5.text'),
      path: "/products/integrations"
    , ...visualFields({ "title": ['connected-to-the-platform', 'connectedModules.5.title'], "text": ['connected-to-the-platform', 'connectedModules.5.text'] }), }
  ];

  // Customization Cards (Section 11)
  const configCards: ConfigCard[] = [
    {
      title: text('configured-around-your-operation', 'configCards.1.title'),
      text: text('configured-around-your-operation', 'configCards.1.text')
    , ...visualFields({ "title": ['configured-around-your-operation', 'configCards.1.title'], "text": ['configured-around-your-operation', 'configCards.1.text'] }), },
    {
      title: text('configured-around-your-operation', 'configCards.2.title'),
      text: text('configured-around-your-operation', 'configCards.2.text')
    , ...visualFields({ "title": ['configured-around-your-operation', 'configCards.2.title'], "text": ['configured-around-your-operation', 'configCards.2.text'] }), },
    {
      title: text('configured-around-your-operation', 'configCards.3.title'),
      text: text('configured-around-your-operation', 'configCards.3.text')
    , ...visualFields({ "title": ['configured-around-your-operation', 'configCards.3.title'], "text": ['configured-around-your-operation', 'configCards.3.text'] }), },
    {
      title: text('configured-around-your-operation', 'configCards.4.title'),
      text: text('configured-around-your-operation', 'configCards.4.text')
    , ...visualFields({ "title": ['configured-around-your-operation', 'configCards.4.title'], "text": ['configured-around-your-operation', 'configCards.4.text'] }), }
  ];

  const blocks: Record<string, ProductBlock> = {
    'hero': (
      <section id="hero" className="m-0 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] pb-16 pt-24 text-white sm:pb-20 sm:pt-28 md:pt-32">
        <HeroBackground />
        <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            <div data-aos="fade-right" data-aos-duration="800" className="lg:col-span-5 xl:col-span-5">
              <nav aria-label={ui("Breadcrumb")} className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/30 bg-[#1267E5]/20 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-200 shadow-2xs backdrop-blur-md">
                <Link {...visualField('hero', 'link')} to="/products" className="rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]">{text('hero', 'link')}</Link>
                <ChevronRight size={10} className="rtl:rotate-180 shrink-0 text-blue-300" aria-hidden="true" />
                <span {...visualField('hero', 'label')} className="font-bold text-[#38BDF8]" aria-current="page">{text('hero', 'label')}</span>
              </nav>
              <span {...visualField('hero', 'label2')} className="inline-flex items-center gap-2 rounded-lg border border-sky-300/30 bg-sky-300/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#39BFF8]">
                <Radio size={12} aria-hidden="true" />{text('hero', 'label2')}
              </span>
              <h1 {...visualField('hero', 'heading')} className="mt-5 max-w-xl text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl xl:text-7xl">
                {text('hero', 'heading')}
              </h1>
              <p {...visualField('hero', 'body')} className="mt-3 max-w-xl text-3xl font-bold leading-[1.05] tracking-tight text-[#38B2F6] sm:text-4xl xl:text-5xl">
                {text('hero', 'body')}
              </p>
              <p {...visualField('hero', 'body2')} className="mt-7 max-w-xl text-base leading-relaxed text-sky-50 sm:text-lg">
                {text('hero', 'body2')}
              </p>
              <p {...visualField('hero', 'body3')} className="mt-4 max-w-lg text-sm leading-relaxed text-sky-100/75 sm:text-base">
                {text('hero', 'body3')}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link {...visualField('hero', 'link2')} to="/contact?intent=demo&module=operations-dispatch" className="rounded-lg bg-[#EE1C25] px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-[#EE1C25]/30 transition-colors hover:bg-[#D4151D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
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
                  <filter id="dispatchGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
                <path d="M48 172C116 90 212 94 267 148" stroke="#39BFF8" strokeWidth="2" strokeDasharray="5 8" opacity=".85"><animate attributeName="stroke-dashoffset" values="0;-52" dur="3s" repeatCount="indefinite" /></path>
                <path d="M610 75C748 1 865 38 930 122" stroke="#C7F1FF" strokeWidth="2" strokeDasharray="5 8" opacity=".9"><animate attributeName="stroke-dashoffset" values="0;-52" dur="3s" repeatCount="indefinite" /></path>
                <path d="M776 503C866 494 915 449 937 377" stroke="#39BFF8" strokeWidth="2" strokeDasharray="5 8" opacity=".75"><animate attributeName="stroke-dashoffset" values="0;-52" dur="3.4s" repeatCount="indefinite" /></path>
                <circle cx="267" cy="148" r="5" fill="#39BFF8" filter="url(#dispatchGlow)"><animate attributeName="r" values="4;8;4" dur="1.5s" repeatCount="indefinite" /></circle>
                <circle cx="610" cy="75" r="5" fill="#39BFF8" filter="url(#dispatchGlow)"><animate attributeName="r" values="4;8;4" dur="1.8s" repeatCount="indefinite" /></circle>
                <path d="M744 49l19 15-19 15 5-15-5-15Z" fill="white"><animateTransform attributeName="transform" type="translate" values="0 0;18 8;0 0" dur="2.4s" repeatCount="indefinite" /></path>
              </svg>
              <div className="relative overflow-hidden rounded-2xl border border-[#57C5FF]/85 bg-[#071E3D] p-1 shadow-[0_0_0_2px_rgba(57,191,248,.18),0_0_42px_rgba(18,103,229,.7)]">
                <div className="pointer-events-none absolute inset-0 animate-pulse bg-[#39BFF8]/10 blur-xl" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-xl bg-white">
                  <Image {...visualField('hero', 'operations-dispatch-interface')}
                    src={image('hero', 'operations-dispatch-interface').src}
                    alt={image('hero', 'operations-dispatch-interface').alt}
                    width={image('hero', 'operations-dispatch-interface').width}
                    height={image('hero', 'operations-dispatch-interface').height}
                    sizes="(max-width: 1024px) calc(100vw - 2rem), 58vw"
                    className="block h-auto w-full"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),
    'the-operational-challenge': (
      <section id="the-operational-challenge" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('the-operational-challenge', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
              {text('the-operational-challenge', 'label')}
            </span>
            <h2 {...visualField('the-operational-challenge', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('the-operational-challenge', 'heading')}
            </h2>
            <p {...visualField('the-operational-challenge', 'body')} className="text-lg text-gray-800 font-medium leading-relaxed mb-4">
              {text('the-operational-challenge', 'body')}
            </p>
            <p {...visualField('the-operational-challenge', 'body2')} className="text-sm text-gray-600 leading-relaxed">
              {text('the-operational-challenge', 'body2')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {valueCards.map((card, idx) => (
              <div 
                key={idx} 
                data-aos="fade-up"
                data-aos-duration="650"
                data-aos-delay={idx * 100}
                className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs text-start flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 flex items-center justify-center text-[#1267E5] mb-6 font-bold font-mono text-xs border border-[#1267E5]/20">
                    <span {...visualField('the-operational-challenge', 'text')}>{text('the-operational-challenge', 'text')}</span>{idx + 1}
                  </div>
                  <h3 {...visualMember(card, "title")} className="text-lg font-bold text-gray-900 mb-3">{card.title}</h3>
                  <p {...visualMember(card, "text")} className="text-xs text-gray-600 leading-relaxed">{card.text}</p>
                </div>
                <div {...visualField('the-operational-challenge', 'text2')} className="mt-6 pt-4 border-t border-[#1267E5]/10 text-[10px] font-semibold text-[#1267E5] uppercase tracking-wider font-mono">
                  {text('the-operational-challenge', 'text2')}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    ),
    'trip-management': (
      <section id="trip-management" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-20 text-start"
          >
            <span {...visualField('trip-management', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
              {text('trip-management', 'label')}
            </span>
            <h2 {...visualField('trip-management', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('trip-management', 'heading')}
            </h2>
            <p {...visualField('trip-management', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('trip-management', 'body')}
            </p>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {tripCapabilities.map((cap, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                >
                  {/* Text Details Container */}
                  <div 
                    data-aos={isEven ? "fade-right" : "fade-left"}
                    data-aos-duration="750"
                    className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} text-start space-y-6 bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-[#1267E5]/20 shadow-xs`}
                  >
                    <h3 {...visualMember(cap, "title")} className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                      {cap.title}
                    </h3>
                    <p {...visualMember(cap, "description")} className="text-base text-gray-700 leading-relaxed">
                      {cap.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 w-full mb-8">
                      {cap.points.map((point, pIdx) => (
                        <div key={pIdx} className="flex gap-2.5 items-center text-xs font-semibold text-gray-800">
                          <div className="w-5 h-5 rounded-md bg-[#1267E5]/10 flex items-center justify-center shrink-0">
                            <Check size={13} className="text-[#1267E5]" aria-hidden="true" />
                          </div>
                          <span {...visualMember(cap, "points." + pIdx)}>{point}</span>
                        </div>
                      ))}
                    </div>

                    <div {...visualField('trip-management', 'text')} className="px-4 py-2.5 bg-white/80 border-s-2 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r shadow-2xs">
                      {text('trip-management', 'text')}
                    </div>
                  </div>

                  {/* Configurable Visual Container */}
                  <div 
                    data-aos={isEven ? "fade-left" : "fade-right"}
                    data-aos-duration="750"
                    className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} w-full`}
                  >
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/20 shadow-sm overflow-hidden">
                      <div className="flex justify-between items-center border-b border-gray-200 pb-3.5 mb-6">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                          <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                          <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                        </div>
                        <span {...visualField('trip-management', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                          {text('trip-management', 'label2')}
                        </span>
                      </div>

                      {cap.visual.imageUrl ? (
                        <img {...visualImage(cap.visual)}
                          id={cap.visual.id}
                          src={cap.visual.imageUrl}
                          width={cap.visual.width}
                          height={cap.visual.height}
                          loading="lazy"
                          alt={cap.visual.alt}
                          className="w-full h-auto object-cover rounded-xl aspect-[16/10] border border-gray-200 shadow-xs" 
                          referrerPolicy="no-referrer" 
                        />
                      ) : (
                        <div className="bg-gradient-to-b from-[#071B33] to-[#0A2240] text-white rounded-xl aspect-[16/10] p-6 flex flex-col justify-between relative overflow-hidden border border-[#1267E5]/30">
                          <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                          
                          <div className="z-10 flex justify-between items-start">
                            <div>
                              <span {...visualField('trip-management', 'label3')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-semibold">{text('trip-management', 'label3')}</span>
                              <h4 {...visualMember(cap.visual, "title")} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                                {cap.visual.title}
                              </h4>
                            </div>
                            <span {...visualField('trip-management', 'label4')} className="text-[8px] font-mono border border-[#1267E5]/40 px-1.5 py-0.5 rounded text-[#39BFF8] bg-[#1267E5]/20 uppercase">
                              {text('trip-management', 'label4')}
                            </span>
                          </div>

                          <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
                            <p {...visualMember(cap.visual, "description")} className="text-[11px] text-gray-300 font-medium leading-relaxed max-w-sm">
                              {cap.visual.description}
                            </p>
                            <div className="space-y-1.5 pt-2">
                              <div className="h-2 w-11/12 bg-[#1267E5]/30 rounded" />
                              <div className="h-2 w-8/12 bg-[#1267E5]/20 rounded" />
                            </div>
                          </div>

                          <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-gray-400 font-mono z-10">
                            <span {...visualField('trip-management', 'label5')} className="text-[#39BFF8]">{text('trip-management', 'label5')}</span>
                            <span {...visualField('trip-management', 'label6')}>{text('trip-management', 'label6')}</span>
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
    'operational-information-in-one-workflow': (
      <section id="operational-information-in-one-workflow" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('operational-information-in-one-workflow', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
              {text('operational-information-in-one-workflow', 'label')}
            </span>
            <h2 {...visualField('operational-information-in-one-workflow', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('operational-information-in-one-workflow', 'heading')}
            </h2>
            <p {...visualField('operational-information-in-one-workflow', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('operational-information-in-one-workflow', 'body')}
            </p>
          </div>

          {/* Connected Info Architecture Visual Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-12">
            
            {/* Left Column: List of 4 Groups */}
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              {operationalGroups.map((group, idx) => (
                <div 
                  key={idx} 
                  data-aos="fade-right"
                  data-aos-duration="650"
                  data-aos-delay={idx * 100}
                  className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs text-start"
                >
                  <h3 {...visualMember(group, "title")} className="font-bold text-gray-900 text-base mb-2">
                    {group.title}
                  </h3>
                  <p {...visualMember(group, "description")} className="text-xs text-gray-600 leading-relaxed mb-4">
                    {group.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.points.map((pt, pIdx) => (
                      <span key={pIdx} {...visualMember(group, "points." + pIdx)} className="bg-white text-gray-800 text-[10px] font-semibold px-2.5 py-1 rounded border border-[#1267E5]/20 shadow-2xs">
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Information Flow Architecture Visualization */}
            <div 
              data-aos="fade-left"
              data-aos-duration="800"
              className="lg:col-span-6 bg-gradient-to-b from-[#071B33] to-[#0D2E55] text-white rounded-3xl p-8 sm:p-10 border border-[#1267E5]/30 shadow-2xl flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#39BFF8]/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1267E5]/20 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-8">
                  <span {...visualField('operational-information-in-one-workflow', 'label2')} className="text-[10px] font-mono tracking-widest text-[#39BFF8] uppercase">
                    {text('operational-information-in-one-workflow', 'label2')}
                  </span>
                  <span {...visualField('operational-information-in-one-workflow', 'label3')} className="text-[9px] font-mono text-[#39BFF8] bg-[#1267E5]/30 px-2.5 py-0.5 rounded border border-[#39BFF8]/30 uppercase font-semibold">
                    {text('operational-information-in-one-workflow', 'label3')}
                  </span>
                </div>

                <div className="space-y-6">
                  <div className="p-4 bg-[#1267E5]/15 border border-[#39BFF8]/30 rounded-xl space-y-2 backdrop-blur-xs">
                    <span {...visualField('operational-information-in-one-workflow', 'label4')} className="text-[9px] font-mono text-[#39BFF8] block uppercase font-semibold">{text('operational-information-in-one-workflow', 'label4')}</span>
                    <p {...visualField('operational-information-in-one-workflow', 'body2')} className="text-xs font-semibold text-white">{text('operational-information-in-one-workflow', 'body2')}</p>
                    <div className="h-[1px] bg-white/10 my-2" />
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-300 font-mono">
                      <div {...visualField('operational-information-in-one-workflow', 'text')}>{text('operational-information-in-one-workflow', 'text')}</div>
                      <div {...visualField('operational-information-in-one-workflow', 'text2')}>{text('operational-information-in-one-workflow', 'text2')}</div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <Workflow size={16} className="text-[#39BFF8]" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3.5 bg-[#1267E5]/10 border border-[#1267E5]/30 rounded-lg text-start">
                      <span {...visualField('operational-information-in-one-workflow', 'label5')} className="text-[8px] font-mono text-[#39BFF8] block uppercase">{text('operational-information-in-one-workflow', 'label5')}</span>
                      <p {...visualField('operational-information-in-one-workflow', 'body3')} className="text-[11px] font-bold text-white mt-1">{text('operational-information-in-one-workflow', 'body3')}</p>
                    </div>
                    <div className="p-3.5 bg-[#1267E5]/10 border border-[#1267E5]/30 rounded-lg text-start">
                      <span {...visualField('operational-information-in-one-workflow', 'label6')} className="text-[8px] font-mono text-[#39BFF8] block uppercase">{text('operational-information-in-one-workflow', 'label6')}</span>
                      <p {...visualField('operational-information-in-one-workflow', 'body4')} className="text-[11px] font-bold text-white mt-1">{text('operational-information-in-one-workflow', 'body4')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 mt-8 flex justify-between items-end text-[10px] text-gray-300 font-mono relative z-10">
                <span {...visualField('operational-information-in-one-workflow', 'label7')} className="text-[#39BFF8]">{text('operational-information-in-one-workflow', 'label7')}</span>
                <span {...visualField('operational-information-in-one-workflow', 'label8')} className="text-gray-400">{text('operational-information-in-one-workflow', 'label8')}</span>
              </div>
            </div>

          </div>

        </div>
      </section>
    ),
    'structured-dispatch-release': (
      <section id="structured-dispatch-release" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('structured-dispatch-release', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
              {text('structured-dispatch-release', 'label')}
            </span>
            <h2 {...visualField('structured-dispatch-release', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('structured-dispatch-release', 'heading')}
            </h2>
            <p {...visualField('structured-dispatch-release', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('structured-dispatch-release', 'body')}
            </p>
          </div>

          {/* 4-Stage Release Workflow Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {dispatchStages.map((stage, idx) => (
              <div 
                key={stage.number} 
                data-aos="fade-up"
                data-aos-duration="650"
                data-aos-delay={idx * 100}
                className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs flex flex-col justify-between text-start"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-2xl font-extrabold text-[#1267E5] font-mono">
                      {stage.number}
                    </span>
                    <span {...visualMember(stage, "statusLabel")} className={`text-[9px] font-mono border px-2 py-0.5 rounded uppercase ${stage.statusBg}`}>
                      {stage.statusLabel}
                    </span>
                  </div>
                  <h3 {...visualMember(stage, "title")} className="font-bold text-gray-900 text-lg mb-2">
                    {stage.title}
                  </h3>
                  <p {...visualMember(stage, "text")} className="text-xs text-gray-600 leading-relaxed">
                    {stage.text}
                  </p>
                </div>
                
                <div className="mt-6 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500 font-mono uppercase">
                  <span {...visualField('structured-dispatch-release', 'label2')}>{text('structured-dispatch-release', 'label2')}</span>
                  <span className="font-semibold text-gray-700">{ui(stage.statusText)}</span>
                </div>
              </div>
            ))}
          </div>

          <div 
            data-aos="fade-up"
            data-aos-duration="600"
            className="bg-white/80 border border-[#1267E5]/20 p-6 rounded-2xl max-w-4xl mx-auto text-center mb-20 shadow-xs backdrop-blur-sm"
          >
            <p {...visualField('structured-dispatch-release', 'body2')} className="text-xs sm:text-sm text-gray-700 leading-relaxed italic font-medium">
              {text('structured-dispatch-release', 'body2')}
            </p>
          </div>

          {/* 4 Supporting Capability Cards & Image Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div 
              data-aos="fade-right"
              data-aos-duration="750"
              className="lg:col-span-6 space-y-4"
            >
              <h3 {...visualField('structured-dispatch-release', 'subheading')} className="text-2xl font-bold text-gray-900 tracking-tight mb-6 text-start">
                {text('structured-dispatch-release', 'subheading')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dispatchCapabilities.map((cap, idx) => (
                  <div key={idx} className="bg-white/80 backdrop-blur-md p-5 rounded-xl border border-[#1267E5]/15 text-start space-y-2 shadow-xs">
                    <h4 {...visualMember(cap, "title")} className="font-bold text-sm text-gray-900">{cap.title}</h4>
                    <p {...visualMember(cap, "text")} className="text-xs text-gray-600 leading-normal">{cap.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dispatch Workflow Visual Placeholder */}
            <div 
              data-aos="fade-left"
              data-aos-duration="750"
              className="lg:col-span-6 w-full"
            >
              <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
                <div className="flex justify-between items-center border-b border-gray-200 pb-3.5 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  </div>
                  <span {...visualField('structured-dispatch-release', 'label3')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                    {text('structured-dispatch-release', 'label3')}
                  </span>
                </div>

                {visuals.dispatchWorkspace.imageUrl ? (
                  <img {...visualImage(visuals.dispatchWorkspace)}
                    src={visuals.dispatchWorkspace.imageUrl}
                    width={visuals.dispatchWorkspace.width}
                    height={visuals.dispatchWorkspace.height}
                    loading="lazy"
                    alt={visuals.dispatchWorkspace.alt}
                    className="w-full h-auto object-cover rounded-xl aspect-[16/9] border border-gray-200 shadow-xs" 
                    referrerPolicy="no-referrer" 
                  />
                ) : (
                  <div className="bg-gradient-to-b from-[#071B33] to-[#0A2240] text-white rounded-xl aspect-[16/9] p-6 flex flex-col justify-between relative overflow-hidden border border-[#1267E5]/30">
                    <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                    
                    <div className="z-10 flex justify-between items-start">
                      <div>
                        <span {...visualField('structured-dispatch-release', 'label4')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-semibold">{text('structured-dispatch-release', 'label4')}</span>
                        <h4 {...visualMember(visuals.dispatchWorkspace, "title")} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                          {visuals.dispatchWorkspace.title}
                        </h4>
                      </div>
                      <span {...visualField('structured-dispatch-release', 'label5')} className="text-[8px] font-mono border border-[#1267E5]/40 px-1.5 py-0.5 rounded text-[#39BFF8] bg-[#1267E5]/20 uppercase">
                        {text('structured-dispatch-release', 'label5')}
                      </span>
                    </div>

                    <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
                      <p {...visualMember(visuals.dispatchWorkspace, "description")} className="text-[11px] text-gray-300 font-medium leading-relaxed max-w-sm">
                        {visuals.dispatchWorkspace.description}
                      </p>
                      <div className="space-y-1.5 pt-2">
                        <div className="h-1.5 w-10/12 bg-[#1267E5]/30 rounded" />
                        <div className="h-1.5 w-7/12 bg-[#1267E5]/20 rounded" />
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-gray-400 font-mono z-10">
                      <span {...visualField('structured-dispatch-release', 'label6')} className="text-[#39BFF8]">{text('structured-dispatch-release', 'label6')}</span>
                      <span {...visualField('structured-dispatch-release', 'label7')}>{text('structured-dispatch-release', 'label7')}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      </section>
    ),
    'from-dispatch-to-flight-execution': (
      <section id="from-dispatch-to-flight-execution" className="py-20 sm:py-28 bg-[#071B33] text-white border-t border-b border-[#1267E5]/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#1267E5]/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#39BFF8]/15 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full relative z-10">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('from-dispatch-to-flight-execution', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/20 text-[#39BFF8] border border-[#1267E5]/30 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              {text('from-dispatch-to-flight-execution', 'label')}
            </span>
            <h2 {...visualField('from-dispatch-to-flight-execution', 'heading')} className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
              {text('from-dispatch-to-flight-execution', 'heading')}
            </h2>
            <p {...visualField('from-dispatch-to-flight-execution', 'body')} className="text-base sm:text-lg text-gray-300 leading-relaxed">
              {text('from-dispatch-to-flight-execution', 'body')}
            </p>
          </div>

          {/* Desktop horizontal flow sequence and active item description */}
          <DispatchExecutionSelector stages={executionStages} />

          {/* Mobile vertical representation */}
          <div className="block md:hidden space-y-6 relative mb-12 text-start">
            {executionStages.map((stage, idx) => (
              <div 
                key={idx} 
                className="bg-[#0A2240] border border-[#1267E5]/30 p-5 rounded-2xl relative"
              >
                <div className="flex gap-3.5 items-center mb-2">
                  <span className="w-6 h-6 rounded-full bg-[#1267E5] text-white flex items-center justify-center font-bold text-xs border border-[#39BFF8]/40">
                    <span {...visualField('from-dispatch-to-flight-execution', 'label2')}>{text('from-dispatch-to-flight-execution', 'label2')}</span>{idx + 1}
                  </span>
                  <h3 {...visualMember(stage, "title")} className="text-sm font-bold text-white">{stage.title}</h3>
                </div>
                <p {...visualMember(stage, "text")} className="text-xs text-gray-300 leading-relaxed ps-9">
                  {stage.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
    ),
    'actual-times-fuel-and-journey-records': (
      <section id="actual-times-fuel-and-journey-records" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('actual-times-fuel-and-journey-records', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              {text('actual-times-fuel-and-journey-records', 'label')}
            </span>
            <h2 {...visualField('actual-times-fuel-and-journey-records', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('actual-times-fuel-and-journey-records', 'heading')}
            </h2>
            <p {...visualField('actual-times-fuel-and-journey-records', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('actual-times-fuel-and-journey-records', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
            
            {/* 4 Large Capability Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {largeRecordCards.map((card, idx) => (
                <div 
                  key={idx} 
                  data-aos="fade-up"
                  data-aos-duration="650"
                  data-aos-delay={idx * 100}
                  className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs text-start flex flex-col justify-between"
                >
                  <div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-base mb-2">
                      {card.title}
                    </h3>
                    <p {...visualMember(card, "description")} className="text-xs text-gray-600 leading-relaxed mb-4">
                      {card.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {card.points.map((pt, pIdx) => (
                      <span key={pIdx} {...visualMember(card, "points." + pIdx)} className="bg-white text-gray-800 text-[9px] font-semibold px-2 py-0.5 rounded border border-[#1267E5]/20 shadow-2xs">
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Journey Logs & Flight Records Placeholder */}
            <div 
              data-aos="fade-left"
              data-aos-duration="750"
              className="lg:col-span-6 w-full"
            >
              <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
                <div className="flex justify-between items-center border-b border-gray-200 pb-3.5 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  </div>
                  <span {...visualField('actual-times-fuel-and-journey-records', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                    {text('actual-times-fuel-and-journey-records', 'label2')}
                  </span>
                </div>

                {visuals.journeyRecords.imageUrl ? (
                  <img {...visualImage(visuals.journeyRecords)}
                    src={visuals.journeyRecords.imageUrl}
                    width={visuals.journeyRecords.width}
                    height={visuals.journeyRecords.height}
                    loading="lazy"
                    alt={visuals.journeyRecords.alt}
                    className="w-full h-auto object-cover rounded-xl aspect-[16/10] border border-gray-200 shadow-xs" 
                    referrerPolicy="no-referrer" 
                  />
                ) : (
                  <div className="bg-gradient-to-b from-[#071B33] to-[#0A2240] text-white rounded-xl aspect-[16/10] p-6 flex flex-col justify-between relative overflow-hidden border border-[#1267E5]/30">
                    <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                    
                    <div className="z-10 flex justify-between items-start">
                      <div>
                        <span {...visualField('actual-times-fuel-and-journey-records', 'label3')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-semibold">{text('actual-times-fuel-and-journey-records', 'label3')}</span>
                        <h4 {...visualMember(visuals.journeyRecords, "title")} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                          {visuals.journeyRecords.title}
                        </h4>
                      </div>
                      <span {...visualField('actual-times-fuel-and-journey-records', 'label4')} className="text-[8px] font-mono border border-[#1267E5]/40 px-1.5 py-0.5 rounded text-[#39BFF8] bg-[#1267E5]/20 uppercase">
                        {text('actual-times-fuel-and-journey-records', 'label4')}
                      </span>
                    </div>

                    <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
                      <p {...visualMember(visuals.journeyRecords, "description")} className="text-[11px] text-gray-300 font-medium leading-relaxed max-w-sm">
                        {visuals.journeyRecords.description}
                      </p>
                      <div className="space-y-1.5 pt-2">
                        <div className="h-1.5 w-11/12 bg-[#1267E5]/30 rounded" />
                        <div className="h-1.5 w-8/12 bg-[#1267E5]/20 rounded" />
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-gray-400 font-mono z-10">
                      <span {...visualField('actual-times-fuel-and-journey-records', 'label5')} className="text-[#39BFF8]">{text('actual-times-fuel-and-journey-records', 'label5')}</span>
                      <span {...visualField('actual-times-fuel-and-journey-records', 'label6')}>{text('actual-times-fuel-and-journey-records', 'label6')}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      </section>
    ),
    'operational-history-and-visibility': (
      <section id="operational-history-and-visibility" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('operational-history-and-visibility', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              {text('operational-history-and-visibility', 'label')}
            </span>
            <h2 {...visualField('operational-history-and-visibility', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('operational-history-and-visibility', 'heading')}
            </h2>
            <p {...visualField('operational-history-and-visibility', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('operational-history-and-visibility', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {traceabilityCards.map((card, idx) => (
              <div 
                key={idx}
                data-aos="fade-up"
                data-aos-duration="650"
                data-aos-delay={idx * 100}
                className="bg-white/80 backdrop-blur-md p-6 rounded-xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs text-start flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#1267E5] text-white flex items-center justify-center text-xs font-mono font-bold mb-4 shadow-sm">
                    <span {...visualField('operational-history-and-visibility', 'text')}>{text('operational-history-and-visibility', 'text')}</span>{idx + 1}
                  </div>
                  <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-base mb-2">{card.title}</h3>
                  <p {...visualMember(card, "text")} className="text-xs text-gray-600 leading-relaxed">{card.text}</p>
                </div>
                <div {...visualField('operational-history-and-visibility', 'text2')} className="mt-4 pt-3 border-t border-gray-100 text-[10px] text-[#1267E5] font-mono font-semibold">
                  {text('operational-history-and-visibility', 'text2')}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    ),
    'role-based-operations': (
      <section id="role-based-operations" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('role-based-operations', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              {text('role-based-operations', 'label')}
            </span>
            <h2 {...visualField('role-based-operations', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('role-based-operations', 'heading')}
            </h2>
            <p {...visualField('role-based-operations', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('role-based-operations', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roleCards.map((role, idx) => (
              <div 
                key={idx} 
                data-aos="fade-up"
                data-aos-duration="650"
                data-aos-delay={idx * 100}
                className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs text-start flex flex-col justify-between"
              >
                <div>
                  <h3 {...visualMember(role, "title")} className="font-bold text-gray-900 text-lg mb-3">
                    {role.title}
                  </h3>
                  <p {...visualMember(role, "description")} className="text-xs text-gray-600 leading-relaxed mb-6">
                    {role.description}
                  </p>
                </div>
                <div>
                  <span {...visualField('role-based-operations', 'label2')} className="text-[9px] font-mono tracking-wider text-[#1267E5] block uppercase mb-2 font-semibold">{text('role-based-operations', 'label2')}</span>
                  <div className="space-y-1.5">
                    {role.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex gap-2 items-center text-[11px] text-gray-800 font-medium">
                        <Check size={12} className="text-[#1267E5] shrink-0" aria-hidden="true" />
                        <span {...visualMember(role, "points." + pIdx)}>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    ),
    'connected-to-the-platform': (
      <section id="connected-to-the-platform" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('connected-to-the-platform', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              {text('connected-to-the-platform', 'label')}
            </span>
            <h2 {...visualField('connected-to-the-platform', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('connected-to-the-platform', 'heading')}
            </h2>
            <p {...visualField('connected-to-the-platform', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('connected-to-the-platform', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {connectedModules.map((mod, idx) => (
              <Link 
                key={idx} 
                to={mod.path}
                data-aos="fade-up"
                data-aos-duration="650"
                data-aos-delay={idx * 80}
                className="bg-white/80 backdrop-blur-md p-6 rounded-xl border border-[#1267E5]/15 hover:border-[#1267E5] shadow-xs text-start flex flex-col justify-between group transition-all focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:outline-none"
              >
                <div>
                  <h3 {...visualMember(mod, "title")} className="font-bold text-gray-900 text-sm group-hover:text-[#1267E5] transition-colors mb-2">
                    {mod.title}
                  </h3>
                  <p {...visualMember(mod, "text")} className="text-[11px] text-gray-600 leading-relaxed mb-4">
                    {mod.text}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1267E5] mt-2">
                  <span {...visualField('connected-to-the-platform', 'label2')}>{text('connected-to-the-platform', 'label2')}</span>
                  <ArrowRight size={12} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>
    ),
    'configured-around-your-operation': (
      <section id="configured-around-your-operation" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('configured-around-your-operation', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              {text('configured-around-your-operation', 'label')}
            </span>
            <h2 {...visualField('configured-around-your-operation', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('configured-around-your-operation', 'heading')}
            </h2>
            <p {...visualField('configured-around-your-operation', 'body')} className="text-lg text-gray-700 leading-relaxed">
              {text('configured-around-your-operation', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {configCards.map((card, idx) => (
              <div 
                key={idx} 
                data-aos="fade-up"
                data-aos-duration="650"
                data-aos-delay={idx * 100}
                className="bg-white/80 backdrop-blur-md p-6 rounded-xl border border-[#1267E5]/15 hover:border-[#1267E5]/40 transition-all shadow-xs text-start"
              >
                <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-base mb-2">
                  {card.title}
                </h3>
                <p {...visualMember(card, "text")} className="text-xs text-gray-600 leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <div 
            data-aos="zoom-in"
            data-aos-duration="600"
            className="text-center pt-4"
          >
            <Link {...visualField('configured-around-your-operation', 'link')}
              to="/contact?intent=customization&module=operations-dispatch"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold rounded-lg transition-colors text-sm sm:text-base shadow-lg shadow-[#1267E5]/25 focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {text('configured-around-your-operation', 'link')}
              <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </div>

        </div>
      </section>
    ),
    'operations-workflow-visual': (
      <section id="operations-workflow-visual" className="py-20 sm:py-28 relative isolate">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start mx-auto text-center"
          >
            <span {...visualField('operations-workflow-visual', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              {text('operations-workflow-visual', 'label')}
            </span>
            <h2 {...visualField('operations-workflow-visual', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              {text('operations-workflow-visual', 'heading')}
            </h2>
            <p {...visualField('operations-workflow-visual', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
              {text('operations-workflow-visual', 'body')}
            </p>
          </div>

          {/* Large Workflow Visual Area */}
          <div 
            data-aos="zoom-in-up"
            data-aos-duration="850"
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#1267E5]/20 shadow-xl overflow-hidden">
              <div className="flex justify-between items-center border-b border-gray-200 pb-3.5 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                </div>
                <span {...visualField('operations-workflow-visual', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                  {text('operations-workflow-visual', 'label2')}
                </span>
              </div>

              {visuals.operationsWorkspace.imageUrl ? (
                <img {...visualImage(visuals.operationsWorkspace)}
                  id={visuals.operationsWorkspace.id}
                  src={visuals.operationsWorkspace.imageUrl}
                  width={visuals.operationsWorkspace.width}
                  height={visuals.operationsWorkspace.height}
                  loading="lazy"
                  alt={visuals.operationsWorkspace.alt}
                  className="w-full h-auto object-cover rounded-xl aspect-[16/9] border border-gray-200 shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              ) : (
                <div className="bg-gradient-to-b from-[#071B33] to-[#0A2240] text-white rounded-xl aspect-[16/9] p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden border border-[#1267E5]/30">
                  <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                  
                  <div className="z-10 flex justify-between items-start">
                    <div>
                      <span {...visualField('operations-workflow-visual', 'label3')} className="text-[10px] font-mono tracking-widest text-[#39BFF8] bg-[#1267E5]/20 px-2.5 py-0.5 rounded border border-[#39BFF8]/30 uppercase block w-fit mb-2 font-semibold">
                        {text('operations-workflow-visual', 'label3')}
                      </span>
                      <h3 {...visualMember(visuals.operationsWorkspace, "title")} className="text-lg sm:text-2xl font-bold text-white tracking-tight uppercase font-mono">
                        {visuals.operationsWorkspace.title}
                      </h3>
                    </div>
                    <span {...visualField('operations-workflow-visual', 'label4')} className="text-[10px] font-mono border border-[#1267E5]/40 px-2 py-1 rounded text-[#39BFF8] bg-[#1267E5]/20 uppercase">
                      {text('operations-workflow-visual', 'label4')}
                    </span>
                  </div>

                  <div className="my-6 flex-1 flex flex-col justify-center space-y-4 z-10 text-start">
                    <p {...visualMember(visuals.operationsWorkspace, "description")} className="text-xs sm:text-sm text-gray-300 font-medium leading-relaxed max-w-xl">
                      {visuals.operationsWorkspace.description}
                    </p>
                    <div className="space-y-2 pt-2 max-w-md">
                      <div className="h-2 w-full bg-[#1267E5]/30 rounded" />
                      <div className="h-2 w-11/12 bg-[#1267E5]/20 rounded" />
                      <div className="h-2 w-9/12 bg-[#1267E5]/15 rounded" />
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex justify-between items-center text-[10px] text-gray-400 font-mono z-10">
                    <span {...visualField('operations-workflow-visual', 'label5')} className="text-[#39BFF8]">{text('operations-workflow-visual', 'label5')}</span>
                    <span {...visualField('operations-workflow-visual', 'label6')}>{text('operations-workflow-visual', 'label6')}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>
    ),
    'operations-dispatch-cta-section': (
      <section id="operations-dispatch-cta-section" className="py-20 sm:py-28 relative isolate overflow-hidden">
        <div className="px-5 sm:px-8 max-w-5xl mx-auto w-full">
          <div className="aviation-cta-bg relative overflow-hidden rounded-3xl p-8 sm:p-14 text-white border border-[#1267E5]/30 shadow-2xl text-center">
            {/* Background glowing decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#39BFF8]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1267E5]/25 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span {...visualField('operations-dispatch-cta-section', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/30 text-[#39BFF8] border border-[#1267E5]/40 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono">
                <Sparkles size={12} className="text-[#39BFF8]" aria-hidden="true" />{text('operations-dispatch-cta-section', 'label')}
              </span>

              <h2 {...visualField('operations-dispatch-cta-section', 'heading')} className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                {text('operations-dispatch-cta-section', 'heading')}
              </h2>
              <p {...visualField('operations-dispatch-cta-section', 'body')} className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed mb-10">
                {text('operations-dispatch-cta-section', 'body')}
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 w-full sm:max-w-md mx-auto mb-8">
                <Link {...visualField('operations-dispatch-cta-section', 'link')}
                  to="/contact?intent=demo&module=operations-dispatch"
                  className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-3.5 rounded-lg text-sm sm:text-base shadow-lg shadow-[#EE1C25]/25 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33] focus-visible:outline-none"
                >
                  {text('operations-dispatch-cta-section', 'link')}
                </Link>
              </div>

              <p {...visualField('operations-dispatch-cta-section', 'body2')} className="text-xs text-gray-300 font-medium tracking-wide">
                {text('operations-dispatch-cta-section', 'body2')}
              </p>
            </div>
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
