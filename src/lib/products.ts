export const PRODUCT_SLUGS = [
  'flight-scheduling',
  'operations-dispatch',
  'crew-management-ftl',
  'fleet-maintenance',
  'reporting-analytics',
  'integrations',
] as const;

export type ProductSlug = (typeof PRODUCT_SLUGS)[number];

export const PRODUCT_METADATA: Record<ProductSlug, { title: string; description: string }> = {
  'flight-scheduling': { title: 'Flight Scheduling Software | JoyaFleet Flight Operations Platform', description: 'JoyaFleet Flight Scheduling Software helps aviation teams manage recurring schedules, ad-hoc flights, aircraft assignments, schedule changes and connected operational workflows.' },
  'operations-dispatch': { title: 'Flight Operations & Dispatch Software | JoyaFleet Flight Management Platform', description: 'JoyaFleet Flight Operations & Dispatch Software connects operational trips, dispatch workflows, flight records, journey history and reporting within a cloud-based Flight Management Software platform.' },
  'crew-management-ftl': { title: 'Crew Management & FTL Software for Airlines | Joya Fleet', description: 'Coordinate crew schedules, duties, assignments, qualifications, endorsements and flight-time limitations through connected airline workflows with Joya Fleet.' },
  'fleet-maintenance': { title: 'Fleet & Maintenance Planning Software for Airlines | Joya Fleet', description: 'Keep aircraft information, availability, scheduled maintenance, AOG periods and operational fleet records connected with Joya Fleet.' },
  'reporting-analytics': { title: 'Airline Reporting & Analytics Software | Joya Fleet', description: 'Build configurable airline reports with configurable columns, filters, reusable templates and PDF, Excel and CSV outputs using Joya Fleet.' },
  integrations: { title: 'Airline Operations Integrations | Joya Fleet', description: 'Configure Joya Fleet add-ons, communication channels and tailored integrations for selected aviation, operational and business workflows.' },
};

export function isProductSlug(value: string): value is ProductSlug {
  return PRODUCT_SLUGS.includes(value as ProductSlug);
}
