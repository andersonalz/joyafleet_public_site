import Home from '../../views/Home';
import { createManagedPageMetadata } from '../metadata';
import { HOME_CONTENT } from '../../content/home';
import { getPublication } from '../../content/published';
import { notFound } from 'next/navigation';

async function homeDocument() {
  const { content, withdrawn } = await getPublication('/', 'en');
  if (withdrawn) notFound();
  return content?.document ?? HOME_CONTENT;
}

export async function generateMetadata() {
  const { title, description } = await homeDocument();
  return createManagedPageMetadata({ title, description, path: '/' });
}

export default async function Page() { return <Home document={await homeDocument()} />; }
