import type { ContentSection } from './site-contract';

export const BLOG_LIST_COPY: Record<string, string> = {
  "searchPlaceholder": "Search articles or topics...",
  "featuredLabel": "Featured Journal Deep-Dive",
  "featuredReadAction": "Read Full Article",
  "emptyHeading": "No matching articles found",
  "emptyBody": "Try clearing your search query or switching categories.",
  "resetFilters": "Reset Filters",
  "readAction": "Read",
  "digestEyebrow": "Stay Informed",
  "digestHeading": "Subscribe to Joya Aviation Technology Digest",
  "digestBody": "Receive quarterly technical whitepapers, regulatory updates (CAO, EASA, FAA), and operational case studies directly in your inbox.",
  "digestEmailPlaceholder": "Enter your corporate email",
  "digestSubscribeAction": "Subscribe",
  "allCategories": "All",
  "newsletterFeedback": "Thank you for subscribing to Joya Aviation Digest!"
};

export const RELEASE_LIST_COPY: Record<string, string> = {
  "listCaption": "Showing Official Software Releases",
  "searchPlaceholder": "Search release version (e.g., JOYA-222, leon-221)...",
  "wikiLabel": "joyawiki",
  "releaseAction": "Full Release Notes",
  "wikiEyebrow": "Official Knowledge Base",
  "wikiHeading": "Access the Complete JoyaWiki Portal",
  "wikiBody": "Detailed software architecture documents, API integration guides, database schema definitions, and regulatory compliance whitepapers are maintained on our official wiki.",
  "wikiAction": "Visit joyawiki.com"
};

export const NEWSLETTER_COPY: Record<string, string> = {
  "emailLabel": "Email address",
  "emailPlaceholder": "Enter your email address",
  "subscribeAction": "Subscribe",
  "privacyText": "By subscribing, you agree to receive the JoyaFleet newsletter. Please review our Privacy Policy to understand how we process personal data.",
  "confirmation": "Thank you — your newsletter subscription request has been received."
};

export function indexText(section: ContentSection | undefined, defaults: Record<string, string>, key: string, prefix = ''): string {
  const value = section?.fields[`${prefix}${key}`];
  return typeof value === 'string' ? value : defaults[key] ?? '';
}
