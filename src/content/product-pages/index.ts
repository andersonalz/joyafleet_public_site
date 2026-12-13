import type { ProductSlug } from '../../lib/products';
import type { ContentDocument } from '../site-contract';
import { PRODUCT_CONTENT as scheduling } from './flight-scheduling';
import { PRODUCT_CONTENT as operations } from './operations-dispatch';
import { PRODUCT_CONTENT as crew } from './crew-management-ftl';
import { PRODUCT_CONTENT as maintenance } from './fleet-maintenance';
import { PRODUCT_CONTENT as reporting } from './reporting-analytics';
import { PRODUCT_CONTENT as integrations } from './integrations';

export const PRODUCT_PAGES: Record<ProductSlug, ContentDocument> = {
  'flight-scheduling': scheduling,
  'operations-dispatch': operations,
  'crew-management-ftl': crew,
  'fleet-maintenance': maintenance,
  'reporting-analytics': reporting,
  integrations,
};
