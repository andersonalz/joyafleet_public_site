import { PageStructuredData } from '../../../components/StructuredData';
import Security from '../../../views/Security';
import { createManagedPageMetadata } from '../../metadata';
import { SECURITY_CONTENT } from '../../../content/security';
import { publishedPage } from '../../../content/page-publication';

export async function generateMetadata() {
  const { title, description } = await publishedPage('/security', 'en', SECURITY_CONTENT);
  return createManagedPageMetadata({ title, description, path: '/security' });
}

export default async function Page() {
  const document = await publishedPage('/security', 'en', SECURITY_CONTENT);
  return <><PageStructuredData document={document} path="/security" locale="en" /><Security document={document} /></>;
}
