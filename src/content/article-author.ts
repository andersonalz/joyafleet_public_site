import type { ContentDocument, ContentLocale, ContentSection, ImageContent } from './site-contract';

export interface ArticleAuthor {
  name: string;
  role: string;
  bio?: string;
  profileUrl?: string;
  photo?: ImageContent;
  verified?: boolean;
}

export const AUTHOR_TEXT_FIELDS = {
  authorName: 'نام نویسنده',
  authorRole: 'سمت نویسنده',
  authorBio: 'معرفی کوتاه',
  authorProfileUrl: 'نشانی پروفایل نویسنده',
} as const;

export function articleDetails(document: ContentDocument): ContentSection {
  return document.sections.find(({ id }) => id === 'article-details') ??
    { id: 'article-details', visible: true, fields: {}, images: {} };
}

export function publicArticleAuthor(locale: ContentLocale, document?: ContentDocument): ArticleAuthor {
  const section = document && articleDetails(document);
  const fields = section?.fields;
  const text = (key: keyof typeof AUTHOR_TEXT_FIELDS) => {
    const value = fields?.[key];
    return typeof value === 'string' ? value.trim() : '';
  };
  if (!section?.visible || fields?.authorVerified !== true || !text('authorName')) {
    return locale === 'fa'
      ? { name: 'جویا فلیت', role: 'تحریریه' }
      : { name: 'JoyaFleet', role: 'Editorial Team' };
  }

  let profileUrl: string | undefined;
  if (fields.authorProfileApproved === true && text('authorProfileUrl')) {
    try {
      const url = new URL(text('authorProfileUrl'));
      if (url.protocol === 'https:' && !url.username && !url.password) profileUrl = url.href;
    } catch { /* Invalid profile links are omitted. */ }
  }
  return {
    name: text('authorName'), role: text('authorRole'), bio: text('authorBio'),
    verified: true, profileUrl,
    photo: fields.authorPhotoApproved === true ? section.images.authorPhoto : undefined,
  };
}
