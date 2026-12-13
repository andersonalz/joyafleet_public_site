import { withPageDefaults } from './editable-copy';
import { PERSIAN_HOME } from './persian-home';
import { PERSIAN_BLOG_INDEX, PERSIAN_UPDATES_INDEX } from './persian-index';
import { PERSIAN_PAGES } from './persian';
import { PERSIAN_ABOUT, PERSIAN_CONTACT, PERSIAN_SECURITY } from './persian-company';
import { PERSIAN_PLATFORM } from './persian-platform';
import { PERSIAN_SOLUTIONS } from './persian-solutions';
import { PERSIAN_APPS } from './persian-apps';
import { PERSIAN_PRODUCT_PAGES } from './persian-product-copy';
import { isProductSlug } from '../lib/products';
import type { ContentDocument, ContentSection } from './site-contract';

export const PERSIAN_TEMPLATES: Readonly<Record<string, ContentDocument>> = {
  ...PERSIAN_PAGES,
  '/': PERSIAN_HOME,
  '/blog': PERSIAN_BLOG_INDEX,
  '/updates': PERSIAN_UPDATES_INDEX,
  '/contact': PERSIAN_CONTACT,
  '/security': PERSIAN_SECURITY,
  '/about': PERSIAN_ABOUT,
  '/products': PERSIAN_PLATFORM,
  '/solutions': PERSIAN_SOLUTIONS,
  '/our-apps': PERSIAN_APPS,
  ...Object.fromEntries(Object.entries(PERSIAN_PRODUCT_PAGES).map(([slug, document]) => [`/products/${slug}`, document])),
};

const productAliases: Record<keyof typeof PERSIAN_PRODUCT_PAGES, Record<string, string>> = {
  'flight-scheduling': {
    schedule: 'schedule-deep-dive', recurrence: 'schedule-the-way-your-airline-operates',
    review: 'draft-review-and-publish', 'schedule-changes': 'manage-change-at-scale',
  },
  'operations-dispatch': {
    dispatch: 'the-operational-challenge', 'multi-leg': 'trip-management',
    release: 'structured-dispatch-release', 'flight-records': 'actual-times-fuel-and-journey-records',
  },
  'crew-management-ftl': {
    'crew-roster': 'one-calendar-for-crew-activity', 'duty-limits': 'ftl-visibility-during-planning',
    'crew-qualifications': 'qualifications-endorsements-and-validity', 'roster-publication': 'draft-review-and-publish-crew-duties',
  },
  'fleet-maintenance': {
    fleet: 'aircraft-availability-in-context', 'maintenance-schedule': 'maintenance-planning-alongside-operations',
    'grounded-aircraft': 'aog-visibility', 'fleet-context': 'fleet-visibility-for-different-roles',
  },
  'reporting-analytics': {
    reporting: 'quick-reports-and-custom-reports', 'columns-and-filters': 'configurable-columns-and-filters',
    'operational-reports': 'specialized-operational-reports', 'report-exports': 'outputs-for-different-reporting-requirements',
  },
  integrations: {
    'integration-scope': 'integration-approach', 'aviation-connections': 'supported-integrations',
    messaging: 'communications', 'custom-connections': 'tailored-integration-development',
  },
};

const productVisualSlots = {
  'flight-scheduling': ['product-visual', 'visual-workspace'],
  'operations-dispatch': ['operations-workflow-visual', 'visual-operationsWorkspace'],
  'crew-management-ftl': ['crew-workflow-visual', 'visual-workspace'],
  'fleet-maintenance': ['product-visual', 'visual-workspace'],
  'reporting-analytics': ['product-visual', 'visual-reportingWorkspace'],
  integrations: ['cao-iri-operational-integration', 'visual-cao-iri-workspace'],
} as const;

function productDraft(slug: keyof typeof PERSIAN_PRODUCT_PAGES, draft: ContentDocument) {
  const defaults = PERSIAN_PRODUCT_PAGES[slug];
  const sections = new Map(defaults.sections.map((section) => [section.id, section]));
  const aliases = productAliases[slug];
  const legacy = draft.sections.some(({ id, fields }) => id === 'demo' || Object.hasOwn(aliases, id) || (id === 'hero' && 'eyebrow' in fields));
  if (!legacy) return withPageDefaults(defaults, draft);

  const saved = new Map(draft.sections.filter(({ id }) => sections.has(id)).map((section) => [section.id, section]));
  const cta = defaults.sections.at(-1)!;
  const [visualSection, visualSlot] = productVisualSlots[slug];
  for (const section of draft.sections) {
    const target = section.id === 'demo' ? cta.id : aliases[section.id];
    if (target && !saved.has(target)) {
      const fields = { ...section.fields };
      if (section.id === 'demo' && typeof fields.actionLabel === 'string') {
        fields[Object.hasOwn(cta.fields, 'link') ? 'link' : 'label2'] = fields.actionLabel;
      }
      saved.set(target, { ...section, id: target, fields });
    }
    if (section.images.screenshot) {
      const visual = saved.get(visualSection) ?? sections.get(visualSection);
      if (visual && (!saved.has(visualSection) || !visual.images[visualSlot])) {
        saved.set(visualSection, { ...visual, images: { ...visual.images, [visualSlot]: section.images.screenshot } });
      }
    }
  }
  const hero = saved.get('hero');
  if (hero && 'eyebrow' in hero.fields) {
    const { eyebrow, body, actionLabel, ...fields } = hero.fields;
    if (typeof eyebrow === 'string') fields.label = eyebrow;
    if (typeof body === 'string') fields[slug === 'flight-scheduling' || slug === 'operations-dispatch' ? 'body2' : 'body'] = body;
    if (typeof actionLabel === 'string' && slug !== 'crew-management-ftl') fields.link2 = actionLabel;
    saved.set('hero', { ...hero, fields });
  }
  return withPageDefaults(defaults, { ...draft, sections: defaults.sections.map((section) => saved.get(section.id) ?? section) });
}

const aliases: Record<string, Record<string, string>> = {
  '/': {
    operations: 'executive-value',
    'flight-lifecycle': 'workflow',
    'connected-products': 'platform-overview',
    demo: 'cta',
  },
  '/blog': { overview: 'intro' },
  '/updates': { overview: 'intro', 'release-notes': 'releases' },
  '/about': { about: 'hero', onboarding: 'offices', demo: 'about-cta-section' },
  '/solutions': { demo: 'solutions-cta-section' },
  '/our-apps': { 'mobile-schedule': 'schedule-deep-dive', 'operational-tools': 'architecture', demo: 'apps-cta' },
};

const groupedSlots: Record<string, Record<string, [string, string, string]>> = {
  '/products': Object.fromEntries(['scheduling', 'dispatch', 'crew', 'maintenance', 'reporting', 'integrations']
    .map((id, index) => {
      const prefix = `platformModules.${index + 1}`;
      return [id, ['platform-modules', `${prefix}.title`, `${prefix}.description`]];
    })),
  '/solutions': Object.fromEntries([
    ['business-aviation', 'business'], ['charter', 'charter'], ['scheduled', 'scheduled'], ['cargo', 'cargo'],
  ].map(([id, model]) => [id, ['selector', `models.${model}.title`, `models.${model}.summary`]])),
  '/security': Object.fromEntries(['authentication', 'permissions', 'activity', 'deployment']
    .map((id, index) => {
      const prefix = `security_pillars.${index === 3 ? 6 : index + 1}`;
      return [id, ['capabilities', `${prefix}.title`, `${prefix}.desc`]];
    })),
  '/our-apps': { 'personal-roster': ['mobile-features', 'appfeatures.2.name', 'appfeatures.2.fullDesc'] },
  '/contact': { preparation: ['contact', 'scope.1.title', 'scope.1.description'] },
};

export function persianTemplate(path: string, draft?: ContentDocument): ContentDocument | undefined {
  const defaults = PERSIAN_TEMPLATES[path];
  if (!defaults || !draft) return defaults ?? draft;
  const slug = path.startsWith('/products/') ? path.slice('/products/'.length) : '';
  if (isProductSlug(slug)) return productDraft(slug, draft);
  const renamed = aliases[path] ?? {};
  const grouped = groupedSlots[path] ?? {};
  if (!aliases[path] && !groupedSlots[path]) {
    return withPageDefaults(defaults, draft);
  }

  const ids = new Set(draft.sections.map(({ id }) => id));
  const imported = new Map<string, ContentSection>();
  const sections = draft.sections.flatMap((section): ContentSection[] => {
    const slot = grouped[section.id];
    if (slot) {
      const [target, title, description] = slot;
      if (!ids.has(target) && section.visible) {
        const entry = imported.get(target) ?? { id: target, visible: true, fields: {}, images: {} };
        if (typeof section.fields.heading === 'string') entry.fields[title] = section.fields.heading;
        if (typeof section.fields.body === 'string') entry.fields[description] = section.fields.body;
        imported.set(target, entry);
      }
      return [];
    }
    const id = renamed[section.id];
    if (!id) return [section];
    if (ids.has(id)) return [];
    const fields = { ...section.fields };
    if (id === 'cta' && typeof fields.actionLabel === 'string') fields.demo = fields.actionLabel;
    return [{ ...section, id, fields }];
  });
  const merged = withPageDefaults(defaults, { ...draft, sections: [...sections, ...imported.values()] });
  if (imported.size > 0) {
    const order = new Map(defaults.sections.map(({ id }, index) => [id, index]));
    merged.sections.sort((first, second) =>
      (order.get(first.id) ?? defaults.sections.length) - (order.get(second.id) ?? defaults.sections.length));
  }
  return merged;
}
