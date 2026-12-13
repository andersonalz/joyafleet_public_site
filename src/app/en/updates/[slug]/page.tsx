import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { PageStructuredData } from '../../../../components/StructuredData';
import { UpdatesArticleView } from '../../../../views/UpdatesArticleView';
import { RELEASE_UPDATES } from '../../../../content/updates';
import { createPageMetadata } from '../../../metadata';
import { publishedReleaseDocument, publishedReleases } from '../../../../content/published-releases';
import { releaseWithDocument } from '../../../../content/release-pages';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return RELEASE_UPDATES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const update = RELEASE_UPDATES.find((release) => release.slug === slug);

  if (!update) return {};
  const path = `/updates/${slug}`;
  const [document, persian] = await Promise.all([
    publishedReleaseDocument(path, 'en'), publishedReleaseDocument(path, 'fa'),
  ]);
  if (!document) return {};
  const release = releaseWithDocument(update, document);
  return createPageMetadata({
    title: `${release.version}: ${release.title}`,
    description: release.summary,
    path,
    availableLocales: persian ? ['en', 'fa'] : ['en'],
    openGraphTitle: release.title,
    openGraphDescription: release.summary,
    openGraphType: 'article',
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const update = RELEASE_UPDATES.find((release) => release.slug === slug);

  if (update) {
    const path = `/updates/${slug}`;
    const [releases, persian] = await Promise.all([publishedReleases('en'), publishedReleaseDocument(path, 'fa')]);
    const release = releases.find((item) => item.slug === slug);
    if (!release) notFound();
    return <><PageStructuredData document={{ title: release.title, description: release.summary }} path={path} locale="en" />
      <UpdatesArticleView slug={slug} release={release} releases={releases} alternate={persian ? path : undefined} /></>;
  }

  const legacyUpdate = RELEASE_UPDATES.find((release) => release.id === slug);
  if (legacyUpdate) redirect(`/en/updates/${legacyUpdate.slug}`);

  notFound();
}
