import type { ContentDocument, ContentLocale } from './site-contract';

export function isCustomPagePath(path: string) {
  return /^\/pages\/[\p{L}\p{M}\p{N}]+(?:-[\p{L}\p{M}\p{N}]+)*$/u.test(path) && path.length <= 160;
}

export function newPageDocument(title: string, locale: ContentLocale): ContentDocument {
  return {
    title,
    description: '',
    sections: [{
      id: 'intro',
      visible: true,
      fields: { heading: locale === 'fa' ? 'معرفی' : 'Overview', body: '' },
      images: {},
    }],
  };
}
