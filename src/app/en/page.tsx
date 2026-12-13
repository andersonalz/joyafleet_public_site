import Home from '../../views/Home';
import { createManagedPageMetadata } from '../metadata';
import { HOME_CONTENT } from '../../content/home';
import { getPublishedContent } from '../../content/published';
import { companyProfile } from '../../content/company-profile';
import { publishedPage } from '../../content/page-publication';
import { PageStructuredData } from '../../components/StructuredData';

const homeDocument = () => publishedPage('/', 'en', HOME_CONTENT);

export async function generateMetadata() {
  const { title, description } = await homeDocument();
  return createManagedPageMetadata({ title, description, path: '/' });
}

export default async function Page() {
  const [document, navigation] = await Promise.all([homeDocument(), getPublishedContent('/navigation', 'en')]);
  return <><PageStructuredData document={document} path="/" locale="en" company={companyProfile(navigation?.document)} />
    <Home document={document} /></>;
}
