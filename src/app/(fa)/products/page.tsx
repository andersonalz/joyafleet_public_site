import { PageStructuredData } from '../../../components/StructuredData';
import Platform from '../../../views/Platform';
import { publishedPersianMetadata, publishedPersianPage } from '../published-page';

// The CMS URL is injected at runtime by Compose, after the image build.
export const dynamic = 'force-dynamic';

export function generateMetadata() {
  return publishedPersianMetadata('/products');
}

export default async function PersianProductsPage() {
  const document = await publishedPersianPage('/products');
  return <>
    <PageStructuredData document={document} path="/products" locale="fa" />
    <Platform document={document} locale="fa" />
  </>;
}
