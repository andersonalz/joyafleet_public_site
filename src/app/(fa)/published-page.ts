import { notFound } from 'next/navigation';
import { getPublication } from '../../content/published';
import { persianTemplate } from '../../content/persian-templates';
import { withSearchCopy } from '../../content/seo-copy';
import { createManagedPageMetadata } from '../metadata';

export async function publishedPersianPage(path: '/' | '/products') {
  const { content, withdrawn } = await getPublication(path, 'fa');
  if (withdrawn || content?.kind === 'menu') notFound();
  const fallback = persianTemplate(path);
  const document = persianTemplate(path, content?.document);
  if (!document) notFound();
  return withSearchCopy(path, 'fa', document, fallback);
}

export async function publishedPersianMetadata(path: '/' | '/products') {
  const { title, description } = await publishedPersianPage(path);
  return createManagedPageMetadata({ title, description, path, locale: 'fa' });
}
