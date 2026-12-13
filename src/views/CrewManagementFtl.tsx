import { visualField, visualMember, visualImage, visualFields } from '../content/visual-binding';
import { productUi } from '../content/product-ui';
import { Fragment, type ReactNode as ProductBlock } from 'react';
import { PRODUCT_CONTENT as productContent } from '../content/product-pages/crew-management-ftl';
import { productVisuals, productText } from '../content/product-copy';
import type { ContentDocument } from '../content/site-contract';
import React from 'react';
import Link from '../components/RouterLink';
import { CrewHeroSelector } from '../components/CrewHeroSelector';
import { InViewReveal } from '../components/MotionReveal';
import { HeroBackground } from '../components/HeroBackground';
import {
  Users,
  Calendar,
  ShieldCheck,
  Clock,
  BookOpen,
  Layers,
  Sliders,
  ChevronRight,
  Check,
  ArrowRight,
  Award,
  Radio,
  Sparkles
} from 'lucide-react';

// Operational workflow visual placeholder structure
interface ProductVisual {
  width?: number;
  height?: number;
  id: string;
  title: string;
  description: string;
  aspectRatio: "16:9" | "16:10";
  alt: string;
  imageUrl?: string;
}

const CREW_MANAGEMENT_VISUALS: Record<string, ProductVisual> = {
  profiles: {
    id: "crew-profiles-view",
    title: "Crew Profile & Operational Information View",
    description: "Crew profiles with relevant employment, home-base and operational information.",
    aspectRatio: "16:10",
    alt: "Operational workflow visual reserved for the Joya Fleet crew profiles and operational information workspace representation",
  },
  roles: {
    id: "crew-roles-view",
    title: "Crew Roles & Position Structure View",
    description: "Configurable operational positions and crew responsibilities associated with relevant aircraft types.",
    aspectRatio: "16:10",
    alt: "Operational workflow visual reserved for the Joya Fleet crew positions and operational roles representation",
  },
  ratings: {
    id: "crew-ratings-view",
    title: "Aircraft Qualification Context View",
    description: "Aircraft-type ratings, operational positions and qualification relationships used during crew planning.",
    aspectRatio: "16:10",
    alt: "Operational workflow visual reserved for the Joya Fleet crew aircraft qualifications and position relationships representation",
  },
  documents: {
    id: "crew-documents-view",
    title: "Crew Documents & Records View",
    description: "Crew documents, passport information and supporting attachments organized alongside crew profiles.",
    aspectRatio: "16:10",
    alt: "Operational workflow visual reserved for the Joya Fleet crew documents and passport records representation",
  },
  calendar: {
    id: "crew-calendar-view",
    title: "Joya Fleet Crew Calendar",
    description: "Crew schedules containing flights, duties, standby, training, simulator events, leave and positioning activity.",
    aspectRatio: "16:9",
    alt: "Operational workflow visual reserved for the Joya Fleet crew calendar and activity schedule representation",
  },
  qualifications: {
    id: "crew-qualifications-view",
    title: "Joya Fleet Qualifications & Endorsements Workspace",
    description: "Endorsements, issue and expiry information, aircraft-type relationships and configurable reminder rules.",
    aspectRatio: "16:10",
    alt: "Operational workflow visual reserved for the Joya Fleet crew qualifications and endorsements representation",
  },
  workspace: {
    id: "crew-workspace-view",
    title: "Joya Fleet Crew Management & FTL Workspace",
    description: "Crew schedules, duties, assignments, qualification information and FTL context within one connected workspace.",
    aspectRatio: "16:9",
    alt: "JoyaFleet crew planning interface",
    imageUrl: "/images/crew-planning-interface.png"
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

interface ActivityType {
  title: string;
  text: string;
  icon: React.ReactNode;
}

interface WorkflowStage {
  step: string;
  title: string;
  text: string;
  status: string;
}

interface FTLGroup {
  title: string;
  description: string;
  points: string[];
}

interface PatternCard {
  title: string;
  text: string;
}

interface ReviewCard {
  title: string;
  text: string;
}

interface CommunicationCard {
  title: string;
  text: string;
}

interface ConnectedModule {
  title: string;
  text: string;
  destination: string;
}

interface CustomizationCard {
  title: string;
  text: string;
}

export default function CrewManagementFtl({ document = productContent, locale = 'en' }: { document?: ContentDocument; locale?: 'en' | 'fa' }) {
  const ui = (value: string) => productUi(value, locale);
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const visuals = productVisuals(CREW_MANAGEMENT_VISUALS, saved.get('crew-workflow-visual'), productContent.sections.find((section) => section.id === 'crew-workflow-visual'), locale);
  const text = (id: string, key: string) => productText(saved.get(id), productContent, id, key);
  // Section 2 Data
  const challengeCards: ValueCard[] = [
    {
      title: text('the-crew-planning-challenge', 'challengeCards.1.title'),
      text: text('the-crew-planning-challenge', 'challengeCards.1.text'),
      icon: <Calendar size={20} className="text-gray-950" />
    , ...visualFields({ "title": ['the-crew-planning-challenge', 'challengeCards.1.title'], "text": ['the-crew-planning-challenge', 'challengeCards.1.text'] }), },
    {
      title: text('the-crew-planning-challenge', 'challengeCards.2.title'),
      text: text('the-crew-planning-challenge', 'challengeCards.2.text'),
      icon: <BookOpen size={20} className="text-gray-950" />
    , ...visualFields({ "title": ['the-crew-planning-challenge', 'challengeCards.2.title'], "text": ['the-crew-planning-challenge', 'challengeCards.2.text'] }), },
    {
      title: text('the-crew-planning-challenge', 'challengeCards.3.title'),
      text: text('the-crew-planning-challenge', 'challengeCards.3.text'),
      icon: <Clock size={20} className="text-gray-950" />
    , ...visualFields({ "title": ['the-crew-planning-challenge', 'challengeCards.3.title'], "text": ['the-crew-planning-challenge', 'challengeCards.3.text'] }), }
  ];

  // Section 3 Data
  const capabilities: CapabilityBlock[] = [
    {
      title: text('crew-profiles-and-operational-roles', 'capabilities.1.title'),
      description: text('crew-profiles-and-operational-roles', 'capabilities.1.description'),
      points: [
        text('crew-profiles-and-operational-roles', 'capabilities.1.points.1'),
        text('crew-profiles-and-operational-roles', 'capabilities.1.points.2'),
        text('crew-profiles-and-operational-roles', 'capabilities.1.points.3'),
        text('crew-profiles-and-operational-roles', 'capabilities.1.points.4')
      ],
      visual: visuals.profiles
    , ...visualFields({ "title": ['crew-profiles-and-operational-roles', 'capabilities.1.title'], "description": ['crew-profiles-and-operational-roles', 'capabilities.1.description'] , "points.0": ['crew-profiles-and-operational-roles', 'capabilities.1.points.1'], "points.1": ['crew-profiles-and-operational-roles', 'capabilities.1.points.2'], "points.2": ['crew-profiles-and-operational-roles', 'capabilities.1.points.3'], "points.3": ['crew-profiles-and-operational-roles', 'capabilities.1.points.4'] }), },
    {
      title: text('crew-profiles-and-operational-roles', 'capabilities.2.title'),
      description: text('crew-profiles-and-operational-roles', 'capabilities.2.description'),
      points: [
        text('crew-profiles-and-operational-roles', 'capabilities.2.points.1'),
        text('crew-profiles-and-operational-roles', 'capabilities.2.points.2'),
        text('crew-profiles-and-operational-roles', 'capabilities.2.points.3'),
        text('crew-profiles-and-operational-roles', 'capabilities.2.points.4'),
        text('crew-profiles-and-operational-roles', 'capabilities.2.points.5')
      ],
      visual: visuals.roles
    , ...visualFields({ "title": ['crew-profiles-and-operational-roles', 'capabilities.2.title'], "description": ['crew-profiles-and-operational-roles', 'capabilities.2.description'] , "points.0": ['crew-profiles-and-operational-roles', 'capabilities.2.points.1'], "points.1": ['crew-profiles-and-operational-roles', 'capabilities.2.points.2'], "points.2": ['crew-profiles-and-operational-roles', 'capabilities.2.points.3'], "points.3": ['crew-profiles-and-operational-roles', 'capabilities.2.points.4'], "points.4": ['crew-profiles-and-operational-roles', 'capabilities.2.points.5'] }), },
    {
      title: text('crew-profiles-and-operational-roles', 'capabilities.3.title'),
      description: text('crew-profiles-and-operational-roles', 'capabilities.3.description'),
      points: [
        text('crew-profiles-and-operational-roles', 'capabilities.3.points.1'),
        text('crew-profiles-and-operational-roles', 'capabilities.3.points.2'),
        text('crew-profiles-and-operational-roles', 'capabilities.3.points.3'),
        text('crew-profiles-and-operational-roles', 'capabilities.3.points.4')
      ],
      visual: visuals.ratings
    , ...visualFields({ "title": ['crew-profiles-and-operational-roles', 'capabilities.3.title'], "description": ['crew-profiles-and-operational-roles', 'capabilities.3.description'] , "points.0": ['crew-profiles-and-operational-roles', 'capabilities.3.points.1'], "points.1": ['crew-profiles-and-operational-roles', 'capabilities.3.points.2'], "points.2": ['crew-profiles-and-operational-roles', 'capabilities.3.points.3'], "points.3": ['crew-profiles-and-operational-roles', 'capabilities.3.points.4'] }), },
    {
      title: text('crew-profiles-and-operational-roles', 'capabilities.4.title'),
      description: text('crew-profiles-and-operational-roles', 'capabilities.4.description'),
      points: [
        text('crew-profiles-and-operational-roles', 'capabilities.4.points.1'),
        text('crew-profiles-and-operational-roles', 'capabilities.4.points.2'),
        text('crew-profiles-and-operational-roles', 'capabilities.4.points.3'),
        text('crew-profiles-and-operational-roles', 'capabilities.4.points.4')
      ],
      visual: visuals.documents
    , ...visualFields({ "title": ['crew-profiles-and-operational-roles', 'capabilities.4.title'], "description": ['crew-profiles-and-operational-roles', 'capabilities.4.description'] , "points.0": ['crew-profiles-and-operational-roles', 'capabilities.4.points.1'], "points.1": ['crew-profiles-and-operational-roles', 'capabilities.4.points.2'], "points.2": ['crew-profiles-and-operational-roles', 'capabilities.4.points.3'], "points.3": ['crew-profiles-and-operational-roles', 'capabilities.4.points.4'] }), }
  ];

  // Section 4 Data
  const activityTypes: ActivityType[] = [
    {
      title: text('one-calendar-for-crew-activity', 'activityTypes.1.title'),
      text: text('one-calendar-for-crew-activity', 'activityTypes.1.text'),
      icon: <Layers size={18} className="text-gray-900" />
    , ...visualFields({ "title": ['one-calendar-for-crew-activity', 'activityTypes.1.title'], "text": ['one-calendar-for-crew-activity', 'activityTypes.1.text'] }), },
    {
      title: text('one-calendar-for-crew-activity', 'activityTypes.2.title'),
      text: text('one-calendar-for-crew-activity', 'activityTypes.2.text'),
      icon: <Clock size={18} className="text-gray-900" />
    , ...visualFields({ "title": ['one-calendar-for-crew-activity', 'activityTypes.2.title'], "text": ['one-calendar-for-crew-activity', 'activityTypes.2.text'] }), },
    {
      title: text('one-calendar-for-crew-activity', 'activityTypes.3.title'),
      text: text('one-calendar-for-crew-activity', 'activityTypes.3.text'),
      icon: <Sliders size={18} className="text-gray-900" />
    , ...visualFields({ "title": ['one-calendar-for-crew-activity', 'activityTypes.3.title'], "text": ['one-calendar-for-crew-activity', 'activityTypes.3.text'] }), },
    {
      title: text('one-calendar-for-crew-activity', 'activityTypes.4.title'),
      text: text('one-calendar-for-crew-activity', 'activityTypes.4.text'),
      icon: <Award size={18} className="text-gray-900" />
    , ...visualFields({ "title": ['one-calendar-for-crew-activity', 'activityTypes.4.title'], "text": ['one-calendar-for-crew-activity', 'activityTypes.4.text'] }), },
    {
      title: text('one-calendar-for-crew-activity', 'activityTypes.5.title'),
      text: text('one-calendar-for-crew-activity', 'activityTypes.5.text'),
      icon: <Calendar size={18} className="text-gray-900" />
    , ...visualFields({ "title": ['one-calendar-for-crew-activity', 'activityTypes.5.title'], "text": ['one-calendar-for-crew-activity', 'activityTypes.5.text'] }), },
    {
      title: text('one-calendar-for-crew-activity', 'activityTypes.6.title'),
      text: text('one-calendar-for-crew-activity', 'activityTypes.6.text'),
      icon: <ArrowRight size={18} className="rtl:rotate-180 text-gray-900" />
    , ...visualFields({ "title": ['one-calendar-for-crew-activity', 'activityTypes.6.title'], "text": ['one-calendar-for-crew-activity', 'activityTypes.6.text'] }), }
  ];

  // Section 5 Data
  const workflowStages: WorkflowStage[] = [
    {
      step: "01",
      title: text('draft-review-and-publish-crew-duties', 'workflowStages.1.title'),
      text: text('draft-review-and-publish-crew-duties', 'workflowStages.1.text'),
      status: ui("DRAFT")
    , ...visualFields({ "title": ['draft-review-and-publish-crew-duties', 'workflowStages.1.title'], "text": ['draft-review-and-publish-crew-duties', 'workflowStages.1.text'] }), },
    {
      step: "02",
      title: text('draft-review-and-publish-crew-duties', 'workflowStages.2.title'),
      text: text('draft-review-and-publish-crew-duties', 'workflowStages.2.text'),
      status: ui("REVIEW")
    , ...visualFields({ "title": ['draft-review-and-publish-crew-duties', 'workflowStages.2.title'], "text": ['draft-review-and-publish-crew-duties', 'workflowStages.2.text'] }), },
    {
      step: "03",
      title: text('draft-review-and-publish-crew-duties', 'workflowStages.3.title'),
      text: text('draft-review-and-publish-crew-duties', 'workflowStages.3.text'),
      status: ui("PUBLISHED")
    , ...visualFields({ "title": ['draft-review-and-publish-crew-duties', 'workflowStages.3.title'], "text": ['draft-review-and-publish-crew-duties', 'workflowStages.3.text'] }), }
  ];

  // Section 6 Data
  const ftlGroups: FTLGroup[] = [
    {
      title: text('ftl-visibility-during-planning', 'ftlGroups.1.title'),
      description: text('ftl-visibility-during-planning', 'ftlGroups.1.description'),
      points: [
        text('ftl-visibility-during-planning', 'ftlGroups.1.points.1'),
        text('ftl-visibility-during-planning', 'ftlGroups.1.points.2'),
        text('ftl-visibility-during-planning', 'ftlGroups.1.points.3'),
        text('ftl-visibility-during-planning', 'ftlGroups.1.points.4')
      ]
    , ...visualFields({ "title": ['ftl-visibility-during-planning', 'ftlGroups.1.title'], "description": ['ftl-visibility-during-planning', 'ftlGroups.1.description'] , "points.0": ['ftl-visibility-during-planning', 'ftlGroups.1.points.1'], "points.1": ['ftl-visibility-during-planning', 'ftlGroups.1.points.2'], "points.2": ['ftl-visibility-during-planning', 'ftlGroups.1.points.3'], "points.3": ['ftl-visibility-during-planning', 'ftlGroups.1.points.4'] }), },
    {
      title: text('ftl-visibility-during-planning', 'ftlGroups.2.title'),
      description: text('ftl-visibility-during-planning', 'ftlGroups.2.description'),
      points: [
        text('ftl-visibility-during-planning', 'ftlGroups.2.points.1'),
        text('ftl-visibility-during-planning', 'ftlGroups.2.points.2'),
        text('ftl-visibility-during-planning', 'ftlGroups.2.points.3'),
        text('ftl-visibility-during-planning', 'ftlGroups.2.points.4')
      ]
    , ...visualFields({ "title": ['ftl-visibility-during-planning', 'ftlGroups.2.title'], "description": ['ftl-visibility-during-planning', 'ftlGroups.2.description'] , "points.0": ['ftl-visibility-during-planning', 'ftlGroups.2.points.1'], "points.1": ['ftl-visibility-during-planning', 'ftlGroups.2.points.2'], "points.2": ['ftl-visibility-during-planning', 'ftlGroups.2.points.3'], "points.3": ['ftl-visibility-during-planning', 'ftlGroups.2.points.4'] }), },
    {
      title: text('ftl-visibility-during-planning', 'ftlGroups.3.title'),
      description: text('ftl-visibility-during-planning', 'ftlGroups.3.description'),
      points: [
        text('ftl-visibility-during-planning', 'ftlGroups.3.points.1'),
        text('ftl-visibility-during-planning', 'ftlGroups.3.points.2'),
        text('ftl-visibility-during-planning', 'ftlGroups.3.points.3'),
        text('ftl-visibility-during-planning', 'ftlGroups.3.points.4')
      ]
    , ...visualFields({ "title": ['ftl-visibility-during-planning', 'ftlGroups.3.title'], "description": ['ftl-visibility-during-planning', 'ftlGroups.3.description'] , "points.0": ['ftl-visibility-during-planning', 'ftlGroups.3.points.1'], "points.1": ['ftl-visibility-during-planning', 'ftlGroups.3.points.2'], "points.2": ['ftl-visibility-during-planning', 'ftlGroups.3.points.3'], "points.3": ['ftl-visibility-during-planning', 'ftlGroups.3.points.4'] }), },
    {
      title: text('ftl-visibility-during-planning', 'ftlGroups.4.title'),
      description: text('ftl-visibility-during-planning', 'ftlGroups.4.description'),
      points: [
        text('ftl-visibility-during-planning', 'ftlGroups.4.points.1'),
        text('ftl-visibility-during-planning', 'ftlGroups.4.points.2'),
        text('ftl-visibility-during-planning', 'ftlGroups.4.points.3'),
        text('ftl-visibility-during-planning', 'ftlGroups.4.points.4')
      ]
    , ...visualFields({ "title": ['ftl-visibility-during-planning', 'ftlGroups.4.title'], "description": ['ftl-visibility-during-planning', 'ftlGroups.4.description'] , "points.0": ['ftl-visibility-during-planning', 'ftlGroups.4.points.1'], "points.1": ['ftl-visibility-during-planning', 'ftlGroups.4.points.2'], "points.2": ['ftl-visibility-during-planning', 'ftlGroups.4.points.3'], "points.3": ['ftl-visibility-during-planning', 'ftlGroups.4.points.4'] }), }
  ];

  // Section 7 Data
  const patternCards: PatternCard[] = [
    {
      title: text('standby-and-disruptive-schedule-context', 'patternCards.1.title'),
      text: text('standby-and-disruptive-schedule-context', 'patternCards.1.text')
    , ...visualFields({ "title": ['standby-and-disruptive-schedule-context', 'patternCards.1.title'], "text": ['standby-and-disruptive-schedule-context', 'patternCards.1.text'] }), },
    {
      title: text('standby-and-disruptive-schedule-context', 'patternCards.2.title'),
      text: text('standby-and-disruptive-schedule-context', 'patternCards.2.text')
    , ...visualFields({ "title": ['standby-and-disruptive-schedule-context', 'patternCards.2.title'], "text": ['standby-and-disruptive-schedule-context', 'patternCards.2.text'] }), },
    {
      title: text('standby-and-disruptive-schedule-context', 'patternCards.3.title'),
      text: text('standby-and-disruptive-schedule-context', 'patternCards.3.text')
    , ...visualFields({ "title": ['standby-and-disruptive-schedule-context', 'patternCards.3.title'], "text": ['standby-and-disruptive-schedule-context', 'patternCards.3.text'] }), },
    {
      title: text('standby-and-disruptive-schedule-context', 'patternCards.4.title'),
      text: text('standby-and-disruptive-schedule-context', 'patternCards.4.text')
    , ...visualFields({ "title": ['standby-and-disruptive-schedule-context', 'patternCards.4.title'], "text": ['standby-and-disruptive-schedule-context', 'patternCards.4.text'] }), },
    {
      title: text('standby-and-disruptive-schedule-context', 'patternCards.5.title'),
      text: text('standby-and-disruptive-schedule-context', 'patternCards.5.text')
    , ...visualFields({ "title": ['standby-and-disruptive-schedule-context', 'patternCards.5.title'], "text": ['standby-and-disruptive-schedule-context', 'patternCards.5.text'] }), },
    {
      title: text('standby-and-disruptive-schedule-context', 'patternCards.6.title'),
      text: text('standby-and-disruptive-schedule-context', 'patternCards.6.text')
    , ...visualFields({ "title": ['standby-and-disruptive-schedule-context', 'patternCards.6.title'], "text": ['standby-and-disruptive-schedule-context', 'patternCards.6.text'] }), }
  ];

  // Section 8 Data
  const qualifications: CapabilityBlock[] = [
    {
      title: text('qualifications-endorsements-and-validity', 'qualifications.1.title'),
      description: text('qualifications-endorsements-and-validity', 'qualifications.1.description'),
      points: [
        text('qualifications-endorsements-and-validity', 'qualifications.1.points.1'),
        text('qualifications-endorsements-and-validity', 'qualifications.1.points.2'),
        text('qualifications-endorsements-and-validity', 'qualifications.1.points.3'),
        text('qualifications-endorsements-and-validity', 'qualifications.1.points.4')
      ],
      visual: visuals.qualifications
    , ...visualFields({ "title": ['qualifications-endorsements-and-validity', 'qualifications.1.title'], "description": ['qualifications-endorsements-and-validity', 'qualifications.1.description'] , "points.0": ['qualifications-endorsements-and-validity', 'qualifications.1.points.1'], "points.1": ['qualifications-endorsements-and-validity', 'qualifications.1.points.2'], "points.2": ['qualifications-endorsements-and-validity', 'qualifications.1.points.3'], "points.3": ['qualifications-endorsements-and-validity', 'qualifications.1.points.4'] }), },
    {
      title: text('qualifications-endorsements-and-validity', 'qualifications.2.title'),
      description: text('qualifications-endorsements-and-validity', 'qualifications.2.description'),
      points: [
        text('qualifications-endorsements-and-validity', 'qualifications.2.points.1'),
        text('qualifications-endorsements-and-validity', 'qualifications.2.points.2'),
        text('qualifications-endorsements-and-validity', 'qualifications.2.points.3'),
        text('qualifications-endorsements-and-validity', 'qualifications.2.points.4')
      ],
      visual: visuals.roles
    , ...visualFields({ "title": ['qualifications-endorsements-and-validity', 'qualifications.2.title'], "description": ['qualifications-endorsements-and-validity', 'qualifications.2.description'] , "points.0": ['qualifications-endorsements-and-validity', 'qualifications.2.points.1'], "points.1": ['qualifications-endorsements-and-validity', 'qualifications.2.points.2'], "points.2": ['qualifications-endorsements-and-validity', 'qualifications.2.points.3'], "points.3": ['qualifications-endorsements-and-validity', 'qualifications.2.points.4'] }), },
    {
      title: text('qualifications-endorsements-and-validity', 'qualifications.3.title'),
      description: text('qualifications-endorsements-and-validity', 'qualifications.3.description'),
      points: [
        text('qualifications-endorsements-and-validity', 'qualifications.3.points.1'),
        text('qualifications-endorsements-and-validity', 'qualifications.3.points.2'),
        text('qualifications-endorsements-and-validity', 'qualifications.3.points.3'),
        text('qualifications-endorsements-and-validity', 'qualifications.3.points.4')
      ],
      visual: visuals.profiles
    , ...visualFields({ "title": ['qualifications-endorsements-and-validity', 'qualifications.3.title'], "description": ['qualifications-endorsements-and-validity', 'qualifications.3.description'] , "points.0": ['qualifications-endorsements-and-validity', 'qualifications.3.points.1'], "points.1": ['qualifications-endorsements-and-validity', 'qualifications.3.points.2'], "points.2": ['qualifications-endorsements-and-validity', 'qualifications.3.points.3'], "points.3": ['qualifications-endorsements-and-validity', 'qualifications.3.points.4'] }), },
    {
      title: text('qualifications-endorsements-and-validity', 'qualifications.4.title'),
      description: text('qualifications-endorsements-and-validity', 'qualifications.4.description'),
      points: [
        text('qualifications-endorsements-and-validity', 'qualifications.4.points.1'),
        text('qualifications-endorsements-and-validity', 'qualifications.4.points.2'),
        text('qualifications-endorsements-and-validity', 'qualifications.4.points.3'),
        text('qualifications-endorsements-and-validity', 'qualifications.4.points.4')
      ],
      visual: visuals.documents
    , ...visualFields({ "title": ['qualifications-endorsements-and-validity', 'qualifications.4.title'], "description": ['qualifications-endorsements-and-validity', 'qualifications.4.description'] , "points.0": ['qualifications-endorsements-and-validity', 'qualifications.4.points.1'], "points.1": ['qualifications-endorsements-and-validity', 'qualifications.4.points.2'], "points.2": ['qualifications-endorsements-and-validity', 'qualifications.4.points.3'], "points.3": ['qualifications-endorsements-and-validity', 'qualifications.4.points.4'] }), }
  ];

  // Section 9 Data
  const reviewCards: ReviewCard[] = [
    {
      title: text('assignment-review-and-ftl-reporting', 'reviewCards.1.title'),
      text: text('assignment-review-and-ftl-reporting', 'reviewCards.1.text')
    , ...visualFields({ "title": ['assignment-review-and-ftl-reporting', 'reviewCards.1.title'], "text": ['assignment-review-and-ftl-reporting', 'reviewCards.1.text'] }), },
    {
      title: text('assignment-review-and-ftl-reporting', 'reviewCards.2.title'),
      text: text('assignment-review-and-ftl-reporting', 'reviewCards.2.text')
    , ...visualFields({ "title": ['assignment-review-and-ftl-reporting', 'reviewCards.2.title'], "text": ['assignment-review-and-ftl-reporting', 'reviewCards.2.text'] }), },
    {
      title: text('assignment-review-and-ftl-reporting', 'reviewCards.3.title'),
      text: text('assignment-review-and-ftl-reporting', 'reviewCards.3.text')
    , ...visualFields({ "title": ['assignment-review-and-ftl-reporting', 'reviewCards.3.title'], "text": ['assignment-review-and-ftl-reporting', 'reviewCards.3.text'] }), },
    {
      title: text('assignment-review-and-ftl-reporting', 'reviewCards.4.title'),
      text: text('assignment-review-and-ftl-reporting', 'reviewCards.4.text')
    , ...visualFields({ "title": ['assignment-review-and-ftl-reporting', 'reviewCards.4.title'], "text": ['assignment-review-and-ftl-reporting', 'reviewCards.4.text'] }), }
  ];

  // Section 10 Data
  const communicationCards: CommunicationCard[] = [
    {
      title: text('crew-communication-and-schedule-access', 'communicationCards.1.title'),
      text: text('crew-communication-and-schedule-access', 'communicationCards.1.text')
    , ...visualFields({ "title": ['crew-communication-and-schedule-access', 'communicationCards.1.title'], "text": ['crew-communication-and-schedule-access', 'communicationCards.1.text'] }), },
    {
      title: text('crew-communication-and-schedule-access', 'communicationCards.2.title'),
      text: text('crew-communication-and-schedule-access', 'communicationCards.2.text')
    , ...visualFields({ "title": ['crew-communication-and-schedule-access', 'communicationCards.2.title'], "text": ['crew-communication-and-schedule-access', 'communicationCards.2.text'] }), },
    {
      title: text('crew-communication-and-schedule-access', 'communicationCards.3.title'),
      text: text('crew-communication-and-schedule-access', 'communicationCards.3.text')
    , ...visualFields({ "title": ['crew-communication-and-schedule-access', 'communicationCards.3.title'], "text": ['crew-communication-and-schedule-access', 'communicationCards.3.text'] }), },
    {
      title: text('crew-communication-and-schedule-access', 'communicationCards.4.title'),
      text: text('crew-communication-and-schedule-access', 'communicationCards.4.text')
    , ...visualFields({ "title": ['crew-communication-and-schedule-access', 'communicationCards.4.title'], "text": ['crew-communication-and-schedule-access', 'communicationCards.4.text'] }), }
  ];

  // Section 11 Data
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
      destination: "/products/fleet-maintenance"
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

  // Section 12 Data
  const customizationCards: CustomizationCard[] = [
    {
      title: text('configured-around-your-crew-operation', 'customizationCards.1.title'),
      text: text('configured-around-your-crew-operation', 'customizationCards.1.text')
    , ...visualFields({ "title": ['configured-around-your-crew-operation', 'customizationCards.1.title'], "text": ['configured-around-your-crew-operation', 'customizationCards.1.text'] }), },
    {
      title: text('configured-around-your-crew-operation', 'customizationCards.2.title'),
      text: text('configured-around-your-crew-operation', 'customizationCards.2.text')
    , ...visualFields({ "title": ['configured-around-your-crew-operation', 'customizationCards.2.title'], "text": ['configured-around-your-crew-operation', 'customizationCards.2.text'] }), },
    {
      title: text('configured-around-your-crew-operation', 'customizationCards.3.title'),
      text: text('configured-around-your-crew-operation', 'customizationCards.3.text')
    , ...visualFields({ "title": ['configured-around-your-crew-operation', 'customizationCards.3.title'], "text": ['configured-around-your-crew-operation', 'customizationCards.3.text'] }), },
    {
      title: text('configured-around-your-crew-operation', 'customizationCards.4.title'),
      text: text('configured-around-your-crew-operation', 'customizationCards.4.text')
    , ...visualFields({ "title": ['configured-around-your-crew-operation', 'customizationCards.4.title'], "text": ['configured-around-your-crew-operation', 'customizationCards.4.text'] }), }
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
            <nav aria-label={ui("Breadcrumb")} className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
              <Link {...visualField('hero', 'link')} to="/products" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
              <ChevronRight size={10} className="rtl:rotate-180 text-blue-300 shrink-0" aria-hidden="true" />
              <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
            </nav>
          </div>

          <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative isolate z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              <div 
                data-aos="fade-right"
                data-aos-duration="800"
                className="lg:col-span-7 flex flex-col items-start text-start bg-white/95 backdrop-blur-2xl border border-white/80 p-8 sm:p-10 lg:p-12 rounded-3xl shadow-2xl shadow-[#071E3D]/40 text-gray-900"
              >
                <span {...visualField('hero', 'label2')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono">
                  <Users size={12} aria-hidden="true" className="text-[#1267E5]" />{text('hero', 'label2')}
                </span>
                
                <h1 {...visualField('hero', 'heading')} className="text-4xl sm:text-6xl font-bold text-gray-950 tracking-tight leading-[1.1] mb-2">
                  {text('hero', 'heading')}
                  <span {...visualField('hero', 'label3')} className="block text-[#1267E5] font-bold text-2xl sm:text-4xl mt-3">
                    {text('hero', 'label3')}
                  </span>
                </h1>
                
                <p {...visualField('hero', 'body')} className="text-base sm:text-lg text-gray-800 font-normal leading-relaxed mb-4 max-w-xl">
                  {text('hero', 'body')}
                </p>
                
                <p {...visualField('hero', 'body2')} className="text-sm text-gray-600 font-normal leading-relaxed mb-8 max-w-lg">
                  {text('hero', 'body2')}
                </p>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-6">
                  <Link {...visualField('hero', 'link2')}
                    to="/products"
                    className="bg-[#1267E5] hover:bg-[#0E54BD] text-white text-center font-bold px-7 py-3.5 rounded-lg text-sm transition-all shadow-lg shadow-[#1267E5]/25 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {text('hero', 'link2')}
                  </Link>
                </div>
                
                <p {...visualField('hero', 'body3')} className="text-xs font-semibold text-gray-500 uppercase tracking-widest font-mono">
                  {text('hero', 'body3')}
                </p>
              </div>

              <CrewHeroSelector />

            </div>
          </div>
        </section>
    ),
    'the-crew-planning-challenge': (
      <section id="the-crew-planning-challenge" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('the-crew-planning-challenge', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Radio size={12} className="text-[#1267E5]" aria-hidden="true" />{text('the-crew-planning-challenge', 'label')}
              </span>
              <h2 {...visualField('the-crew-planning-challenge', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('the-crew-planning-challenge', 'heading')}
              </h2>
              <p {...visualField('the-crew-planning-challenge', 'body')} className="text-lg text-gray-800 leading-relaxed mb-4">
                {text('the-crew-planning-challenge', 'body')}
              </p>
              <p {...visualField('the-crew-planning-challenge', 'body2')} className="text-base text-gray-600 leading-relaxed">
                {text('the-crew-planning-challenge', 'body2')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {challengeCards.map((card, idx) => (
                <div key={idx} className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-md flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 flex items-center justify-center text-[#1267E5] mb-6 font-bold font-mono text-xs border border-[#1267E5]/20">
                      {card.icon}
                    </div>
                    <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                      {card.title}
                    </h3>
                    <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                  <div {...visualField('the-crew-planning-challenge', 'text')} className="mt-6 pt-4 border-t border-gray-200/80 text-[10px] font-semibold text-[#1267E5] uppercase tracking-wider font-mono">
                    {text('the-crew-planning-challenge', 'text')}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
    ),
    'crew-profiles-and-operational-roles': (
      <section id="crew-profiles-and-operational-roles" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-20 text-start">
              <span {...visualField('crew-profiles-and-operational-roles', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Users size={12} className="text-[#1267E5]" aria-hidden="true" />{text('crew-profiles-and-operational-roles', 'label')}
              </span>
              <h2 {...visualField('crew-profiles-and-operational-roles', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('crew-profiles-and-operational-roles', 'heading')}
              </h2>
              <p {...visualField('crew-profiles-and-operational-roles', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('crew-profiles-and-operational-roles', 'body')}
              </p>
            </div>

            <div className="space-y-24">
              {capabilities.map((cap, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} flex flex-col items-start text-start`}>
                      <span className="text-xs font-bold text-[#1267E5] font-mono mb-3 block"><span {...visualField('crew-profiles-and-operational-roles', 'label2')}>{text('crew-profiles-and-operational-roles', 'label2')}</span>{idx + 1}</span>
                      <h3 {...visualMember(cap, "title")} className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-4">
                        {cap.title}
                      </h3>
                      <p {...visualMember(cap, "description")} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
                        {cap.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 w-full mb-8">
                        {cap.points.map((point, pIdx) => (
                          <div key={pIdx} className="flex gap-2.5 items-center text-sm font-semibold text-gray-800">
                            <div className="w-5 h-5 rounded-md bg-[#1267E5]/10 flex items-center justify-center shrink-0 border border-[#1267E5]/20">
                              <Check size={13} aria-hidden="true" className="text-[#1267E5]" />
                            </div>
                            <span {...visualMember(cap, "points." + pIdx)}>{point}</span>
                          </div>
                        ))}
                      </div>

                      <div {...visualField('crew-profiles-and-operational-roles', 'text')} className="px-4 py-2.5 bg-gray-50/90 border-s-2 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r shadow-2xs">
                        {text('crew-profiles-and-operational-roles', 'text')}
                      </div>
                    </div>

                    {/* Configurable Visual Container */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} w-full`}>
                      <div className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden">
                        <div className="flex justify-between items-center border-b border-gray-200/80 pb-3.5 mb-6">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                          </div>
                          <span {...visualField('crew-profiles-and-operational-roles', 'label3')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                            {text('crew-profiles-and-operational-roles', 'label3')}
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
                            className="w-full h-auto object-cover rounded-2xl aspect-[16/10] border border-gray-200 shadow-xs" 
                            referrerPolicy="no-referrer" 
                          />
                        ) : (
                          <div className="bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white rounded-2xl aspect-[16/10] p-6 flex flex-col justify-between relative overflow-hidden border border-[#38BDF8]/30 shadow-inner">
                            <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                            
                            <div className="z-10">
                              <span {...visualField('crew-profiles-and-operational-roles', 'label4')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-semibold">{text('crew-profiles-and-operational-roles', 'label4')}</span>
                              <h4 {...visualMember(cap.visual, "title")} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                                {cap.visual.title}
                              </h4>
                            </div>

                            <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
                              <p {...visualMember(cap.visual, "description")} className="text-[11px] text-gray-200 font-medium leading-relaxed max-w-sm">
                                {cap.visual.description}
                              </p>
                              <div className="space-y-1.5 pt-2">
                                <div className="h-1.5 w-11/12 bg-[#1267E5]/60 rounded" />
                                <div className="h-1.5 w-8/12 bg-[#39BFF8]/40 rounded" />
                              </div>
                            </div>

                            <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-[#39BFF8] font-mono z-10">
                              <span {...visualField('crew-profiles-and-operational-roles', 'label5')}>{text('crew-profiles-and-operational-roles', 'label5')}</span>
                              <span {...visualField('crew-profiles-and-operational-roles', 'label6')}>{text('crew-profiles-and-operational-roles', 'label6')}</span>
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
    'one-calendar-for-crew-activity': (
      <section id="one-calendar-for-crew-activity" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('one-calendar-for-crew-activity', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Calendar size={12} className="text-[#1267E5]" aria-hidden="true" />{text('one-calendar-for-crew-activity', 'label')}
              </span>
              <h2 {...visualField('one-calendar-for-crew-activity', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('one-calendar-for-crew-activity', 'heading')}
              </h2>
              <p {...visualField('one-calendar-for-crew-activity', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('one-calendar-for-crew-activity', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
              
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {activityTypes.map((item, index) => (
                  <div key={index} className="flex gap-4 items-start p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-xs">
                    <div className="w-9 h-9 rounded-xl bg-[#1267E5]/10 flex items-center justify-center text-[#1267E5] shrink-0 border border-[#1267E5]/20">
                      {item.icon}
                    </div>
                    <div>
                      <h4 {...visualMember(item, "title")} className="font-bold text-gray-900 text-sm mb-1">{item.title}</h4>
                      <p {...visualMember(item, "text")} className="text-xs text-gray-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Joya Fleet Crew Calendar Large Representation */}
              <div className="lg:col-span-7">
                <div className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden">
                  <div className="flex justify-between items-center border-b border-gray-200/80 pb-3.5 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    </div>
                    <span {...visualField('one-calendar-for-crew-activity', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                      {text('one-calendar-for-crew-activity', 'label2')}
                    </span>
                  </div>

                  {visuals.calendar.imageUrl ? (
                    <img {...visualImage(visuals.calendar)}
                      src={visuals.calendar.imageUrl}
                      width={visuals.calendar.width}
                      height={visuals.calendar.height}
                      loading="lazy"
                      alt={visuals.calendar.alt}
                      className="w-full h-auto object-cover rounded-2xl aspect-[16/9] border border-gray-200 shadow-xs" 
                      referrerPolicy="no-referrer" 
                    />
                  ) : (
                    <div className="bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white rounded-2xl aspect-[16/9] p-6 flex flex-col justify-between relative overflow-hidden border border-[#38BDF8]/30 shadow-inner">
                      <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                      
                      <div className="z-10 flex justify-between items-start">
                        <div>
                          <span {...visualField('one-calendar-for-crew-activity', 'label3')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-semibold">{text('one-calendar-for-crew-activity', 'label3')}</span>
                          <h4 {...visualMember(visuals.calendar, "title")} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                            {visuals.calendar.title}
                          </h4>
                        </div>
                        <span {...visualField('one-calendar-for-crew-activity', 'label4')} className="text-[9px] font-mono bg-[#1267E5]/20 border border-[#1267E5]/40 text-[#39BFF8] px-2 py-0.5 rounded font-bold">
                          {text('one-calendar-for-crew-activity', 'label4')}
                        </span>
                      </div>

                      <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
                        <p {...visualMember(visuals.calendar, "description")} className="text-xs text-gray-200 font-medium leading-relaxed max-w-md">
                          {visuals.calendar.description}
                        </p>
                        
                        {/* Abstract Calendar Matrix Visual */}
                        <div className="grid grid-cols-7 gap-1.5 pt-2">
                          {Array.from({ length: 7 }).map((_, colIdx) => (
                            <div key={colIdx} className="space-y-1">
                              <div className="h-4 bg-[#0A2E5C] rounded flex items-center justify-center text-[8px] font-mono text-gray-300 border border-white/5">
                                <span {...visualField('one-calendar-for-crew-activity', 'text')}>{text('one-calendar-for-crew-activity', 'text')}</span>{colIdx + 1}
                              </div>
                              <div className={`h-8 rounded flex items-center justify-center p-1 ${
                                colIdx === 0 ? 'bg-[#1267E5]/40 border border-[#38BDF8]/60 text-[#38BDF8]' :
                                colIdx === 2 ? 'bg-amber-950/50 border border-amber-500/50 text-amber-300' :
                                colIdx === 4 ? 'bg-emerald-950/50 border border-emerald-500/50 text-emerald-300' :
                                'bg-[#0A2E5C]/60 border border-white/10 text-gray-300'
                              }`}>
                                <span className="text-[8px] font-bold uppercase tracking-widest font-mono text-center">
                                  {colIdx === 0 ? 'FLT' :
                                   colIdx === 2 ? 'STB' :
                                   colIdx === 4 ? 'OFF' : 'DUT'}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-[#39BFF8] font-mono z-10">
                        <span {...visualField('one-calendar-for-crew-activity', 'label5')}>{text('one-calendar-for-crew-activity', 'label5')}</span>
                        <span {...visualField('one-calendar-for-crew-activity', 'label6')}>{text('one-calendar-for-crew-activity', 'label6')}</span>
                      </div>
                    </div>
                  )}

                </div>
              </div>

            </div>

          </div>
        </section>
    ),
    'draft-review-and-publish-crew-duties': (
      <section id="draft-review-and-publish-crew-duties" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('draft-review-and-publish-crew-duties', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Layers size={12} className="text-[#1267E5]" aria-hidden="true" />{text('draft-review-and-publish-crew-duties', 'label')}
              </span>
              <h2 {...visualField('draft-review-and-publish-crew-duties', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('draft-review-and-publish-crew-duties', 'heading')}
              </h2>
              <p {...visualField('draft-review-and-publish-crew-duties', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('draft-review-and-publish-crew-duties', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {workflowStages.map((stage, idx) => (
                <InViewReveal key={idx} delay={idx * 0.05}
                  className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xs font-bold text-[#1267E5] font-mono"><span {...visualField('draft-review-and-publish-crew-duties', 'label2')}>{text('draft-review-and-publish-crew-duties', 'label2')}</span>{stage.step}</span>
                      <span className="text-[9px] font-mono font-bold tracking-wider px-2.5 py-1 bg-[#1267E5]/10 border border-[#1267E5]/20 text-[#1267E5] rounded uppercase">
                        {stage.status}
                      </span>
                    </div>
                    <h3 {...visualMember(stage, "title")} className="font-bold text-gray-900 text-xl mb-3">
                      {stage.title}
                    </h3>
                    <p {...visualMember(stage, "text")} className="text-sm text-gray-600 leading-relaxed">
                      {stage.text}
                    </p>
                  </div>
                </InViewReveal>
              ))}
            </div>

            <div className="max-w-3xl">
              <div {...visualField('draft-review-and-publish-crew-duties', 'text')} className="px-4 py-2.5 bg-gray-50/90 border-s-2 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r shadow-2xs">
                {text('draft-review-and-publish-crew-duties', 'text')}
              </div>
            </div>

          </div>
        </section>
    ),
    'ftl-visibility-during-planning': (
      <section id="ftl-visibility-during-planning" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('ftl-visibility-during-planning', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Clock size={12} className="text-[#1267E5]" aria-hidden="true" />{text('ftl-visibility-during-planning', 'label')}
              </span>
              <h2 {...visualField('ftl-visibility-during-planning', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('ftl-visibility-during-planning', 'heading')}
              </h2>
              <p {...visualField('ftl-visibility-during-planning', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('ftl-visibility-during-planning', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {ftlGroups.map((group, idx) => (
                <InViewReveal key={idx} delay={idx * 0.05}
                  className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-md"
                >
                  <span className="text-xs font-bold text-[#1267E5] font-mono mb-2 block"><span {...visualField('ftl-visibility-during-planning', 'label2')}>{text('ftl-visibility-during-planning', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(group, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                    {group.title}
                  </h3>
                  <p {...visualMember(group, "description")} className="text-sm text-gray-600 leading-relaxed mb-6">
                    {group.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {group.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex gap-2.5 items-center text-xs text-gray-800 font-semibold">
                        <div className="w-4 h-4 rounded bg-[#1267E5]/10 flex items-center justify-center shrink-0 border border-[#1267E5]/20">
                          <Check size={11} aria-hidden="true" className="text-[#1267E5]" />
                        </div>
                        <span {...visualMember(group, "points." + pIdx)}>{pt}</span>
                      </div>
                    ))}
                  </div>
                </InViewReveal>
              ))}
            </div>

            <div className="max-w-3xl">
              <div {...visualField('ftl-visibility-during-planning', 'text')} className="px-4 py-3 bg-gray-50/90 border-s-2 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r leading-relaxed shadow-2xs">
                <span {...visualField('ftl-visibility-during-planning', 'label3')} className="font-bold text-gray-900 block mb-1 text-sm">{text('ftl-visibility-during-planning', 'label3')}</span>
                {text('ftl-visibility-during-planning', 'text')}
              </div>
            </div>

          </div>
        </section>
    ),
    'standby-and-disruptive-schedule-context': (
      <section id="standby-and-disruptive-schedule-context" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('standby-and-disruptive-schedule-context', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Sliders size={12} className="text-[#1267E5]" aria-hidden="true" />{text('standby-and-disruptive-schedule-context', 'label')}
              </span>
              <h2 {...visualField('standby-and-disruptive-schedule-context', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('standby-and-disruptive-schedule-context', 'heading')}
              </h2>
              <p {...visualField('standby-and-disruptive-schedule-context', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('standby-and-disruptive-schedule-context', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {patternCards.map((card, idx) => (
                <InViewReveal key={idx} delay={idx * 0.05}
                  className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-md"
                >
                  <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block"><span {...visualField('standby-and-disruptive-schedule-context', 'label2')}>{text('standby-and-disruptive-schedule-context', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg mb-2">
                    {card.title}
                  </h3>
                  <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </InViewReveal>
              ))}
            </div>

          </div>
        </section>
    ),
    'qualifications-endorsements-and-validity': (
      <section id="qualifications-endorsements-and-validity" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-20 text-start">
              <span {...visualField('qualifications-endorsements-and-validity', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Award size={12} className="text-[#1267E5]" aria-hidden="true" />{text('qualifications-endorsements-and-validity', 'label')}
              </span>
              <h2 {...visualField('qualifications-endorsements-and-validity', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('qualifications-endorsements-and-validity', 'heading')}
              </h2>
              <p {...visualField('qualifications-endorsements-and-validity', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('qualifications-endorsements-and-validity', 'body')}
              </p>
            </div>

            <div className="space-y-24">
              {qualifications.map((cap, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} flex flex-col items-start text-start`}>
                      <span className="text-xs font-bold text-[#1267E5] font-mono mb-3 block"><span {...visualField('qualifications-endorsements-and-validity', 'label2')}>{text('qualifications-endorsements-and-validity', 'label2')}</span>{idx + 1}</span>
                      <h3 {...visualMember(cap, "title")} className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-4">
                        {cap.title}
                      </h3>
                      <p {...visualMember(cap, "description")} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
                        {cap.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 w-full mb-8">
                        {cap.points.map((point, pIdx) => (
                          <div key={pIdx} className="flex gap-2.5 items-center text-sm font-semibold text-gray-800">
                            <div className="w-5 h-5 rounded-md bg-[#1267E5]/10 flex items-center justify-center shrink-0 border border-[#1267E5]/20">
                              <Check size={13} aria-hidden="true" className="text-[#1267E5]" />
                            </div>
                            <span {...visualMember(cap, "points." + pIdx)}>{point}</span>
                          </div>
                        ))}
                      </div>

                      <div {...visualField('qualifications-endorsements-and-validity', 'text')} className="px-4 py-2.5 bg-gray-50/90 border-s-2 border-[#1267E5] text-xs text-gray-700 font-medium rounded-r shadow-2xs">
                        {text('qualifications-endorsements-and-validity', 'text')}
                      </div>
                    </div>

                    {/* Configurable Visual Container */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} w-full`}>
                      <div className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden">
                        <div className="flex justify-between items-center border-b border-gray-200/80 pb-3.5 mb-6">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                          </div>
                          <span {...visualField('qualifications-endorsements-and-validity', 'label3')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                            {text('qualifications-endorsements-and-validity', 'label3')}
                          </span>
                        </div>

                        {cap.visual.imageUrl ? (
                          <img {...visualImage(cap.visual)}
                            src={cap.visual.imageUrl}
                            width={cap.visual.width}
                            height={cap.visual.height}
                            loading="lazy"
                            alt={cap.visual.alt}
                            className="w-full h-auto object-cover rounded-2xl aspect-[16/10] border border-gray-200 shadow-xs" 
                            referrerPolicy="no-referrer" 
                          />
                        ) : (
                          <div className="bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white rounded-2xl aspect-[16/10] p-6 flex flex-col justify-between relative overflow-hidden border border-[#38BDF8]/30 shadow-inner">
                            <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                            
                            <div className="z-10">
                              <span {...visualField('qualifications-endorsements-and-validity', 'label4')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-0.5 font-semibold">{text('qualifications-endorsements-and-validity', 'label4')}</span>
                              <h4 {...visualMember(cap.visual, "title")} className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                                {cap.visual.title}
                              </h4>
                            </div>

                            <div className="my-4 flex-1 flex flex-col justify-center space-y-3 z-10">
                              <p {...visualMember(cap.visual, "description")} className="text-[11px] text-gray-200 font-medium leading-relaxed max-w-sm">
                                {cap.visual.description}
                              </p>
                              <div className="space-y-1.5 pt-2">
                                <div className="h-1.5 w-10/12 bg-[#1267E5]/60 rounded" />
                                <div className="h-1.5 w-7/12 bg-[#39BFF8]/40 rounded" />
                              </div>
                            </div>

                            <div className="border-t border-white/10 pt-3 flex justify-between items-center text-[9px] text-[#39BFF8] font-mono z-10">
                              <span {...visualField('qualifications-endorsements-and-validity', 'label5')}>{text('qualifications-endorsements-and-validity', 'label5')}</span>
                              <span {...visualField('qualifications-endorsements-and-validity', 'label6')}>{text('qualifications-endorsements-and-validity', 'label6')}</span>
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
    'assignment-review-and-ftl-reporting': (
      <section id="assignment-review-and-ftl-reporting" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('assignment-review-and-ftl-reporting', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <ShieldCheck size={12} className="text-[#1267E5]" aria-hidden="true" />{text('assignment-review-and-ftl-reporting', 'label')}
              </span>
              <h2 {...visualField('assignment-review-and-ftl-reporting', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('assignment-review-and-ftl-reporting', 'heading')}
              </h2>
              <p {...visualField('assignment-review-and-ftl-reporting', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('assignment-review-and-ftl-reporting', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {reviewCards.map((card, idx) => (
                <InViewReveal key={idx} delay={idx * 0.05}
                  className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-md"
                >
                  <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block"><span {...visualField('assignment-review-and-ftl-reporting', 'label2')}>{text('assignment-review-and-ftl-reporting', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                    {card.title}
                  </h3>
                  <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </InViewReveal>
              ))}
            </div>

            <div className="flex gap-3 items-center flex-wrap pt-4">
              <span {...visualField('assignment-review-and-ftl-reporting', 'label3')} className="text-xs font-semibold text-[#1267E5] font-mono uppercase tracking-wider">{text('assignment-review-and-ftl-reporting', 'label3')}</span>
              <span {...visualField('assignment-review-and-ftl-reporting', 'label4')} className="text-xs font-bold bg-[#1267E5]/10 text-[#1267E5] px-3 py-1 rounded-lg border border-[#1267E5]/20 font-mono">{text('assignment-review-and-ftl-reporting', 'label4')}</span>
              <span {...visualField('assignment-review-and-ftl-reporting', 'label5')} className="text-xs font-bold bg-[#1267E5]/10 text-[#1267E5] px-3 py-1 rounded-lg border border-[#1267E5]/20 font-mono">{text('assignment-review-and-ftl-reporting', 'label5')}</span>
              <span {...visualField('assignment-review-and-ftl-reporting', 'label6')} className="text-xs font-bold bg-[#1267E5]/10 text-[#1267E5] px-3 py-1 rounded-lg border border-[#1267E5]/20 font-mono">{text('assignment-review-and-ftl-reporting', 'label6')}</span>
            </div>

          </div>
        </section>
    ),
    'crew-communication-and-schedule-access': (
      <section id="crew-communication-and-schedule-access" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('crew-communication-and-schedule-access', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Radio size={12} className="text-[#1267E5]" aria-hidden="true" />{text('crew-communication-and-schedule-access', 'label')}
              </span>
              <h2 {...visualField('crew-communication-and-schedule-access', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('crew-communication-and-schedule-access', 'heading')}
              </h2>
              <p {...visualField('crew-communication-and-schedule-access', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('crew-communication-and-schedule-access', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {communicationCards.map((card, idx) => (
                <InViewReveal key={idx} delay={idx * 0.05}
                  className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-md"
                >
                  <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block"><span {...visualField('crew-communication-and-schedule-access', 'label2')}>{text('crew-communication-and-schedule-access', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                    {card.title}
                  </h3>
                  <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </InViewReveal>
              ))}
            </div>

          </div>
        </section>
    ),
    'connected-across-the-platform': (
      <section id="connected-across-the-platform" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('connected-across-the-platform', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Layers size={12} className="text-[#1267E5]" aria-hidden="true" />{text('connected-across-the-platform', 'label')}
              </span>
              <h2 {...visualField('connected-across-the-platform', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('connected-across-the-platform', 'heading')}
              </h2>
              <p {...visualField('connected-across-the-platform', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('connected-across-the-platform', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {connectedModules.map((mod, idx) => (
                <Link 
                  key={idx} 
                  to={mod.destination}
                  className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5] hover:shadow-lg transition-all group flex flex-col justify-between h-56 text-start focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:outline-none"
                >
                  <div>
                    <span className="text-[10px] font-mono text-[#1267E5] uppercase tracking-widest mb-3 block font-bold"><span {...visualField('connected-across-the-platform', 'label2')}>{text('connected-across-the-platform', 'label2')}</span>{idx + 1}</span>
                    <h3 {...visualMember(mod, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                      {mod.title}
                    </h3>
                    <p {...visualMember(mod, "text")} className="text-xs text-gray-600 leading-relaxed">
                      {mod.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1267E5] pt-4 border-t border-gray-100 mt-2">
                    <span {...visualField('connected-across-the-platform', 'label3')}>{text('connected-across-the-platform', 'label3')}</span>
                    <ArrowRight size={12} aria-hidden="true" className="rtl:rotate-180 group-hover:translate-x-1 transition-transform motion-reduce:transition-none text-[#1267E5]" />
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
    ),
    'configured-around-your-crew-operation': (
      <section id="configured-around-your-crew-operation" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('configured-around-your-crew-operation', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Sliders size={12} className="text-[#1267E5]" aria-hidden="true" />{text('configured-around-your-crew-operation', 'label')}
              </span>
              <h2 {...visualField('configured-around-your-crew-operation', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('configured-around-your-crew-operation', 'heading')}
              </h2>
              <p {...visualField('configured-around-your-crew-operation', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('configured-around-your-crew-operation', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
              {customizationCards.map((card, idx) => (
                <InViewReveal key={idx} delay={idx * 0.05}
                  className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 hover:border-[#1267E5]/40 transition-all shadow-md"
                >
                  <span className="text-[10px] font-mono text-[#1267E5] uppercase font-bold tracking-wider mb-2 block"><span {...visualField('configured-around-your-crew-operation', 'label2')}>{text('configured-around-your-crew-operation', 'label2')}</span>{idx + 1}</span>
                  <h3 {...visualMember(card, "title")} className="font-bold text-gray-900 text-lg sm:text-xl mb-3">
                    {card.title}
                  </h3>
                  <p {...visualMember(card, "text")} className="text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </InViewReveal>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
              <Link {...visualField('configured-around-your-crew-operation', 'link')}
                to="/contact?intent=customization&module=crew-management-ftl"
                className="bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold px-8 py-3.5 rounded-lg text-sm transition-all shadow-lg shadow-[#1267E5]/25 text-center w-full sm:w-auto motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-[#1267E5] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {text('configured-around-your-crew-operation', 'link')}
              </Link>
            </div>

          </div>
        </section>
    ),
    'crew-workflow-visual': (
      <section id="crew-workflow-visual" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('crew-workflow-visual', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Sparkles size={12} className="text-[#1267E5]" aria-hidden="true" />{text('crew-workflow-visual', 'label')}
              </span>
              <h2 {...visualField('crew-workflow-visual', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
                {text('crew-workflow-visual', 'heading')}
              </h2>
              <p {...visualField('crew-workflow-visual', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('crew-workflow-visual', 'body')}
              </p>
            </div>

            {/* Configurable Workflow Visual Placeholder */}
            <div className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden max-w-5xl mx-auto">
              <div className="flex justify-between items-center border-b border-gray-200/80 pb-3.5 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                </div>
                <span {...visualField('crew-workflow-visual', 'label2')} className="text-[10px] font-mono tracking-widest text-[#1267E5] uppercase font-bold">
                  {text('crew-workflow-visual', 'label2')}
                </span>
              </div>

              {visuals.workspace.imageUrl ? (
                <img {...visualImage(visuals.workspace)}
                  id={visuals.workspace.id}
                  src={visuals.workspace.imageUrl}
                  width={visuals.workspace.width}
                  height={visuals.workspace.height}
                  loading="lazy"
                  alt={visuals.workspace.alt}
                  className="w-full h-auto object-cover rounded-2xl aspect-[16/9] border border-gray-200 shadow-xs" 
                  referrerPolicy="no-referrer" 
                />
              ) : (
                <div className="bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white rounded-2xl aspect-[16/9] p-8 flex flex-col justify-between relative overflow-hidden border border-[#38BDF8]/30 shadow-inner">
                  <div className="absolute inset-0 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none" />
                  
                  <div className="z-10">
                    <span {...visualField('crew-workflow-visual', 'label3')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase mb-1 font-semibold">{text('crew-workflow-visual', 'label3')}</span>
                    <h3 {...visualMember(visuals.workspace, "title")} className="text-sm sm:text-base font-bold text-white tracking-wide uppercase font-mono">
                      {visuals.workspace.title}
                    </h3>
                  </div>

                  <div className="my-6 flex-1 flex flex-col justify-center space-y-4 max-w-lg z-10">
                    <p {...visualMember(visuals.workspace, "description")} className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed">
                      {visuals.workspace.description}
                    </p>
                    
                    {/* Subtle decorative operational graphics without fictional elements */}
                    <div className="space-y-2 pt-2">
                      <div className="h-2 w-11/12 bg-[#1267E5]/60 rounded" />
                      <div className="h-2 w-10/12 bg-[#39BFF8]/40 rounded" />
                      <div className="h-2 w-7/12 bg-[#1267E5]/40 rounded" />
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex justify-between items-center text-[9px] text-[#39BFF8] font-mono z-10">
                    <span {...visualField('crew-workflow-visual', 'label4')}>{text('crew-workflow-visual', 'label4')}</span>
                    <span {...visualField('crew-workflow-visual', 'label5')}>{text('crew-workflow-visual', 'label5')}</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </section>
    ),
    'crew-management-ftl-cta-section': (
      <section id="crew-management-ftl-cta-section" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="relative overflow-hidden rounded-3xl bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] p-8 sm:p-14 text-white border border-[#38BDF8]/30 shadow-2xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="absolute top-0 right-0 w-96 h-96 bg-radial-gradient from-[#1267E5]/25 to-transparent pointer-events-none rounded-full blur-3xl" />

              <div className="max-w-2xl relative z-10">
                <span {...visualField('crew-management-ftl-cta-section', 'label')} className="text-[10px] font-mono tracking-widest text-[#38BDF8] uppercase font-bold block mb-2">
                  {text('crew-management-ftl-cta-section', 'label')}
                </span>
                <h2 {...visualField('crew-management-ftl-cta-section', 'heading')} className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                  {text('crew-management-ftl-cta-section', 'heading')}
                </h2>
                <p {...visualField('crew-management-ftl-cta-section', 'body')} className="text-gray-300 text-base sm:text-lg leading-relaxed font-medium">
                  {text('crew-management-ftl-cta-section', 'body')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto shrink-0">
                <Link
                  to="/contact?intent=demo&module=crew-management-ftl"
                  className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-4 rounded-xl text-sm shadow-lg shadow-[#EE1C25]/25 flex items-center justify-center gap-2"
                >
                  <span {...visualField('crew-management-ftl-cta-section', 'label2')}>{text('crew-management-ftl-cta-section', 'label2')}</span>
                  <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                </Link>
                <Link
                  to="/products"
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-center font-bold px-6 py-4 rounded-xl text-sm flex items-center justify-center"
                >
                  <span {...visualField('crew-management-ftl-cta-section', 'label3')}>{text('crew-management-ftl-cta-section', 'label3')}</span>
                </Link>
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
