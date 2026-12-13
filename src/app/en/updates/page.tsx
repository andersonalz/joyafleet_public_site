import { PageStructuredData } from '../../../components/StructuredData';
import Updates from '../../../views/Updates';
import { createManagedPageMetadata } from '../../metadata';
import { UPDATES_INDEX_CONTENT } from '../../../content/index-pages';
import { publishedPage } from '../../../content/page-publication';
import { publishedReleases } from '../../../content/published-releases';

export async function generateMetadata() {
  const { title, description } = await publishedPage('/updates', 'en', UPDATES_INDEX_CONTENT);
  return createManagedPageMetadata({ title, description, path: '/updates' });
}

export default async function Page() {
  const [document, releases] = await Promise.all([
    publishedPage('/updates', 'en', UPDATES_INDEX_CONTENT), publishedReleases('en'),
  ]);
  return <><PageStructuredData document={document} path="/updates" locale="en" /><Updates document={document} releases={releases} /></>;
}
