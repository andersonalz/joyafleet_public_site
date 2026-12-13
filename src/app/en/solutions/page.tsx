import { PageStructuredData } from '../../../components/StructuredData';
import Solutions from '../../../views/Solutions';
import { createManagedPageMetadata } from '../../metadata';
import { SOLUTIONS_CONTENT } from '../../../content/solutions';
import { publishedPage } from '../../../content/page-publication';

const solutionsDocument = () => publishedPage('/solutions', 'en', SOLUTIONS_CONTENT);

export async function generateMetadata() {
  const { title, description } = await solutionsDocument();
  return createManagedPageMetadata({ title, description, path: '/solutions' });
}

export default async function Page() {
  const document = await solutionsDocument();
  return <><PageStructuredData document={document} path="/solutions" locale="en" /><Solutions document={document} /></>;
}
