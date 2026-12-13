import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageStructuredData } from '../../../../components/StructuredData';
import { productViews } from '../../../../views/product-views';
import { createManagedPageMetadata } from '../../../metadata';
import { isProductSlug, PRODUCT_SLUGS } from '../../../../lib/products';
import { PRODUCT_PAGES } from '../../../../content/product-pages';
import { publishedPage } from '../../../../content/page-publication';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return PRODUCT_SLUGS.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isProductSlug(slug)) return {};
  const path = `/products/${slug}`;
  const { title, description } = await publishedPage(path, 'en', PRODUCT_PAGES[slug]);
  return createManagedPageMetadata({ title, description, path });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  if (!isProductSlug(slug)) notFound();
  const ProductView = productViews[slug];
  const document = await publishedPage(`/products/${slug}`, 'en', PRODUCT_PAGES[slug]);
  return <><PageStructuredData document={document} path={'/products/' + slug} locale="en" /><ProductView document={document} /></>;
}
