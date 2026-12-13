import { PRODUCT_PAGES } from './product-pages';
import { PERSIAN_PRODUCTS } from './persian-products';
import type { ProductSlug } from '../lib/products';
import type { ContentDocument } from './site-contract';
import { scheduling } from './persian-product-copy/scheduling';
import { operations } from './persian-product-copy/operations';
import { crew } from './persian-product-copy/crew';
import { fleet } from './persian-product-copy/fleet';
import { reporting } from './persian-product-copy/reporting';
import { integrations } from './persian-product-copy/integrations';

const translations: Record<ProductSlug, Readonly<Record<string, Record<string, string>>>> = {
  'flight-scheduling': scheduling,
  'operations-dispatch': operations,
  'crew-management-ftl': crew,
  'fleet-maintenance': fleet,
  'reporting-analytics': reporting,
  integrations,
};

export const PERSIAN_PRODUCT_PAGES = Object.fromEntries(
  (Object.keys(PRODUCT_PAGES) as ProductSlug[]).map((slug) => {
    const source = PRODUCT_PAGES[slug];
    const localized = PERSIAN_PRODUCTS[slug];
    const copy = translations[slug];
    const sections = source.sections.map((section) => {
      const fields = { ...section.fields, ...copy[section.id] };
      return {
        ...section,
        fields,
        images: Object.fromEntries(Object.entries(section.images).map(([key, image]) => [
          key, { ...image, alt: String(fields[`${key}.alt`] ?? fields.heading ?? localized.title) },
        ])),
      };
    });
    return [slug, { ...localized, sections }];
  }),
) as Record<ProductSlug, ContentDocument>;
