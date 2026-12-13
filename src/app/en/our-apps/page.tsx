import { PageStructuredData } from '../../../components/StructuredData';
import OurApps from '../../../views/OurApps';
import { createManagedPageMetadata } from '../../metadata';
import { APPS_CONTENT } from '../../../content/apps';
import { publishedPage } from '../../../content/page-publication';

export async function generateMetadata() {
  const { title, description } = await publishedPage('/our-apps', 'en', APPS_CONTENT);
  return createManagedPageMetadata({ title, description, path: '/our-apps' });
}

export default async function Page() {
  const document = await publishedPage('/our-apps', 'en', APPS_CONTENT);
  return <><PageStructuredData document={document} path="/our-apps" locale="en" /><OurApps document={document} /></>;
}
