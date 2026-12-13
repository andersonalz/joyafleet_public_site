import { notFound } from 'next/navigation';
import { getPublication } from './published';
import type { ContentDocument, ContentLocale } from './site-contract';

export async function publishedPage(path: string, locale: ContentLocale, fallback: ContentDocument) {
  const { content, withdrawn } = await getPublication(path, locale);
  if (withdrawn) notFound();
  return content?.document ?? fallback;
}
