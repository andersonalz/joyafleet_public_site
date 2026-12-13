import { getPublication } from './published';
import { EN_RELEASE_PAGES, FA_RELEASE_PAGES, releaseWithDocument } from './release-pages';
import type { ContentLocale } from './site-contract';
import { RELEASE_UPDATES, type UpdateRelease } from './updates';

export async function publishedReleaseDocument(path: string, locale: ContentLocale) {
  const baseline = locale === 'fa' ? FA_RELEASE_PAGES[path] : EN_RELEASE_PAGES[path];
  if (!baseline) return null;
  const { content, withdrawn } = await getPublication(path, locale);
  return withdrawn ? null : content?.document ?? baseline;
}

export async function publishedReleases(locale: ContentLocale): Promise<UpdateRelease[]> {
  const releases = await Promise.all(RELEASE_UPDATES.map(async (release) => {
    const document = await publishedReleaseDocument(`/updates/${release.slug}`, locale);
    return document ? releaseWithDocument(release, document) : null;
  }));
  return releases.filter((release) => release !== null);
}
