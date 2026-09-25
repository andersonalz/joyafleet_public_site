import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CrewManagementFtl from '../../../views/CrewManagementFtl';
import FleetMaintenance from '../../../views/FleetMaintenance';
import FlightScheduling from '../../../views/FlightScheduling';
import Integrations from '../../../views/Integrations';
import OperationsDispatch from '../../../views/OperationsDispatch';
import ReportingAnalytics from '../../../views/ReportingAnalytics';
import { createPageMetadata } from '../../metadata';
import { isProductSlug, PRODUCT_METADATA, PRODUCT_SLUGS, type ProductSlug } from '../../../lib/products';

const productViews: Record<ProductSlug, React.ComponentType> = {
  'flight-scheduling': FlightScheduling,
  'operations-dispatch': OperationsDispatch,
  'crew-management-ftl': CrewManagementFtl,
  'fleet-maintenance': FleetMaintenance,
  'reporting-analytics': ReportingAnalytics,
  integrations: Integrations,
};

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return PRODUCT_SLUGS.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isProductSlug(slug)) return {};
  const product = PRODUCT_METADATA[slug];
  return createPageMetadata({ ...product, path: `/products/${slug}` });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  if (!isProductSlug(slug)) notFound();
  const ProductView = productViews[slug];
  return <ProductView />;
}
