import { companyProfile } from '../../../content/company-profile';
import { getPublishedContent } from '../../../content/published';
import { PageStructuredData } from '../../../components/StructuredData';
import AboutUs from '../../../views/AboutUs';
import { createManagedPageMetadata } from '../../metadata';
import { ABOUT_CONTENT } from '../../../content/about';
import { getPublication } from '../../../content/published';
import { notFound } from 'next/navigation';

async function aboutDocument() {
  const { content, withdrawn } = await getPublication('/about', 'en');
  if (withdrawn) notFound();
  return content?.document ?? ABOUT_CONTENT;
}

export async function generateMetadata() {
  const { title, description } = await aboutDocument();
  return createManagedPageMetadata({ title, description, path: '/about' });
}

export default async function Page() {
  const [document, navigation] = await Promise.all([aboutDocument(), getPublishedContent('/navigation', 'en')]);
  return <><PageStructuredData document={document} path="/about" locale="en" /><AboutUs document={document} company={companyProfile(navigation?.document)} /></>;
}
