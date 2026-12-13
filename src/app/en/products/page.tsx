import { PageStructuredData } from '../../../components/StructuredData';
import Platform from '../../../views/Platform';
import { createManagedPageMetadata } from '../../metadata';
import { PLATFORM_CONTENT } from '../../../content/platform';
import { publishedPage } from '../../../content/page-publication';

export async function generateMetadata() {
  const { title, description } = await publishedPage('/products', 'en', PLATFORM_CONTENT);
  return createManagedPageMetadata({ title, description, path: '/products' });
}

export default async function Page() {
  const document = await publishedPage('/products', 'en', PLATFORM_CONTENT);
  return <><PageStructuredData document={document} path="/products" locale="en" /><Platform document={document} /></>;
}
