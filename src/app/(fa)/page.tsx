import { PersianHome } from '../../components/PersianHome';
import { PageStructuredData } from '../../components/StructuredData';
import { companyProfile } from '../../content/company-profile';
import { getPublishedContent } from '../../content/published';
import { publishedPersianMetadata, publishedPersianPage } from './published-page';

// The CMS URL is injected at runtime by Compose, after the image build.
export const dynamic = 'force-dynamic';

export function generateMetadata() {
  return publishedPersianMetadata('/');
}

export default async function PersianHomePage() {
  const [document, navigation] = await Promise.all([
    publishedPersianPage('/'),
    getPublishedContent('/navigation', 'fa'),
  ]);
  return <>
    <PageStructuredData document={document} path="/" locale="fa" company={companyProfile(navigation?.document)} />
    <PersianHome document={document} />
  </>;
}
