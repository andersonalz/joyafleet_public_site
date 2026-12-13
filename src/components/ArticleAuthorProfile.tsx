import type { ArticleAuthor } from '../content/article-author';
import type { ContentLocale } from '../content/site-contract';
import { AuthorInitials } from './AuthorInitials';

export function ArticleAuthorProfile({ author, locale }: { author: ArticleAuthor; locale: ContentLocale }) {
  return (
    <div className="flex items-start gap-4 text-sky-100">
      {author.photo
        ? <img src={author.photo.src} alt={author.photo.alt} width={author.photo.width} height={author.photo.height}
            className="h-12 w-12 shrink-0 rounded-full object-cover" loading="lazy" decoding="async" />
        : <AuthorInitials name={author.name} className="h-12 w-12" />}
      <div className="space-y-1">
        <p className="text-sm font-bold text-white">{author.name}</p>
        {author.role && <p className="text-sm">{author.role}</p>}
        {author.bio && <p className="max-w-prose whitespace-pre-line text-sm leading-6">{author.bio}</p>}
        {author.profileUrl && <a className="inline-block text-sm font-semibold underline" href={author.profileUrl}>
          {locale === 'fa' ? 'پروفایل نویسنده' : 'Author profile'}
        </a>}
      </div>
    </div>
  );
}
