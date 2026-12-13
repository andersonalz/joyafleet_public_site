import type { ComponentType } from 'react';
import type { ProductSlug } from '../lib/products';
import type { ContentDocument } from '../content/site-contract';
import CrewManagementFtl from './CrewManagementFtl';
import FleetMaintenance from './FleetMaintenance';
import FlightScheduling from './FlightScheduling';
import Integrations from './Integrations';
import OperationsDispatch from './OperationsDispatch';
import ReportingAnalytics from './ReportingAnalytics';

export const productViews: Record<ProductSlug, ComponentType<{ document?: ContentDocument; locale?: 'en' | 'fa' }>> = {
  'flight-scheduling': FlightScheduling,
  'operations-dispatch': OperationsDispatch,
  'crew-management-ftl': CrewManagementFtl,
  'fleet-maintenance': FleetMaintenance,
  'reporting-analytics': ReportingAnalytics,
  integrations: Integrations,
};
