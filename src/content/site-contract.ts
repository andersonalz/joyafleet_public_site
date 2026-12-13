import { PRODUCT_SLUGS } from '../lib/products';

export const CONTENT_LOCALES = ['en', 'fa'] as const;
export type ContentLocale = (typeof CONTENT_LOCALES)[number];

export const SITE_PAGE_PATHS = [
  '/', '/about', '/products',
  ...PRODUCT_SLUGS.map((slug) => `/products/${slug}` as const),
  '/solutions', '/security', '/blog', '/updates', '/contact', '/our-apps',
] as const;

export type PagePath = (typeof SITE_PAGE_PATHS)[number];
export type ContentKind = 'page' | 'article' | 'menu';
export type EditableValue = string | number | boolean | null;

export interface ImageContent {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ContentSection {
  id: string;
  visible: boolean;
  fields: Record<string, EditableValue>;
  images: Record<string, ImageContent>;
}

export interface MenuItem {
  id: string;
  label: string;
  href: string;
  children?: MenuItem[];
}

export interface ContentDocument {
  title: string;
  description: string;
  sections: ContentSection[];
  navigation?: MenuItem[];
}

export interface PublishedContent {
  id: string;
  kind: ContentKind;
  path: string;
  locale: ContentLocale;
  revision: number;
  document: ContentDocument;
}

export const DEMO_INTENTS = ['demo', 'trial', 'customization', 'general'] as const;
export type DemoIntent = (typeof DEMO_INTENTS)[number];
export const DEMO_MODULES = PRODUCT_SLUGS;
export type DemoModule = (typeof DEMO_MODULES)[number];

export interface DemoInquiry {
  locale: ContentLocale;
  intent: DemoIntent;
  module?: DemoModule;
  name: string;
  email: string;
  company: string;
  message?: string;
}
