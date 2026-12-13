import type { ContentDocument, ContentSection } from './site-contract';
import { BLOG_LIST_COPY, RELEASE_LIST_COPY } from './index-copy';

function intro(fields: ContentSection['fields']): ContentSection {
  return { id: 'intro', visible: true, fields, images: {} };
}

export const BLOG_INDEX_CONTENT: ContentDocument = {
  title: 'Aviation Insights & Airline Management Blog | Joya Fleet',
  description: 'Explore in-depth articles on airline digital transformation, OCC flight dispatch, automated FTL compliance, and fleet maintenance synchronization with Joya Fleet.',
  sections: [
    intro({
      eyebrow: 'Aviation Technology & Operations Journal',
      heading: 'Insights for Modern Airline Leaders',
      body: 'In-depth technical analysis, operational strategies, and regulatory guides on flight scheduling, OCC dispatch, automated FTL compliance, and fleet management.',
    }),
    { id: 'articles', visible: true, fields: BLOG_LIST_COPY, images: {} },
  ],
};

export const UPDATES_INDEX_CONTENT: ContentDocument = {
  title: 'System Release Updates & Patch Notes | Joya Fleet',
  description: 'Explore the latest Joya Fleet software release updates, version patch notes, system settings, admin permissions, and schedule features.',
  sections: [
    intro({
      eyebrow: 'Software Releases & System Changelog',
      heading: 'Joya Fleet System Release Updates',
      body: 'Track official release versions (JOYA-222-released, leon-221-released, leon-220-released) featuring complete SETTINGS, ADMIN, and SCHEDULE module documentation and external JoyaWiki references.',
    }),
    { id: 'releases', visible: true, fields: RELEASE_LIST_COPY, images: {} },
  ],
};
