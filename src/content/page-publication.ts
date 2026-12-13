import { notFound } from 'next/navigation';
import { withSearchCopy } from './seo-copy';
import { getPublication } from './published';
import type { ContentDocument, ContentLocale } from './site-contract';

export async function publishedPage(path: string, locale: ContentLocale, fallback: ContentDocument) {
  const { content, withdrawn } = await getPublication(path, locale);
  if (withdrawn) notFound();
  return withSearchCopy(path, locale, content?.document ?? fallback, fallback);
}
