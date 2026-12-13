import Solutions from '../../../views/Solutions';
import { createManagedPageMetadata } from '../../metadata';
import { SOLUTIONS_CONTENT } from '../../../content/solutions';
import { getPublication } from '../../../content/published';
import { notFound } from 'next/navigation';

async function solutionsDocument() {
  const { content, withdrawn } = await getPublication('/solutions', 'en');
  if (withdrawn) notFound();
  return content?.document ?? SOLUTIONS_CONTENT;
}

export async function generateMetadata() {
  const { title, description } = await solutionsDocument();
  return createManagedPageMetadata({ title, description, path: '/solutions' });
}

export default async function Page() {
  return <Solutions document={await solutionsDocument()} />;
}
