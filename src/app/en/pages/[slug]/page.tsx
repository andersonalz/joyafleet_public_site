import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageStructuredData } from '../../../../components/StructuredData';
import { DocumentSections } from '../../../../components/DocumentSections';
import { isCustomPagePath } from '../../../../content/custom-page';
import { getPublishedContent } from '../../../../content/published';
import { createPageMetadata } from '../../../metadata';

type Props = { params: Promise<{ slug: string }> };

async function load(params: Props['params']) {
  const { slug } = await params;
  const path = `/pages/${slug}`;
  if (!isCustomPagePath(path)) notFound();
  const [english, persian] = await Promise.all([getPublishedContent(path, 'en'), getPublishedContent(path, 'fa')]);
  if (!english || english.kind !== 'page') notFound();
  return { path, document: english.document, hasPersian: persian?.kind === 'page' };
}

export async function generateMetadata({ params }: Props) {
  const { path, document, hasPersian } = await load(params);
  return createPageMetadata({
    title: document.title, description: document.description, path, availableLocales: hasPersian ? ['en', 'fa'] : ['en'],
  });
}

export default async function CustomPage({ params }: Props) {
  const { path, document, hasPersian } = await load(params);
  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-32">
      <PageStructuredData document={document} path={path} locale="en" />
      {hasPersian && <Link href={path} hrefLang="fa" lang="fa"
        className="mb-6 inline-block font-semibold text-blue-700 underline">فارسی</Link>}
      <DocumentSections document={document} />
    </div>
  );
}
