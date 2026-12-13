import { publicArticleAuthor } from './article-author';
import type { BlogPost } from './blog';
import type { ContentDocument, ContentLocale, ContentSection } from './site-contract';

function section(id: string, fields: ContentSection['fields']): ContentSection {
  return { id, visible: true, fields, images: {} };
}

export function legacyArticleDocument(post: BlogPost): ContentDocument {
  return {
    title: post.title,
    description: post.excerpt,
    sections: [
      section('article-details', {
        category: post.category, date: post.date, readTime: post.readTime,
        authorName: post.author.name, authorRole: post.author.role,
        tags: post.tags.join('\n'), featured: post.featured === true,
      }),
      section('article-intro', { body: post.content.intro, executiveSummary: post.content.executiveSummary }),
      ...post.content.sections.map((item, index) => section(`article-body-${index + 1}`, {
        heading: item.heading, body: item.body.join('\n\n'),
        quote: item.quote ?? '', bulletPoints: item.bulletPoints?.join('\n') ?? '',
      })),
      section('article-takeaways', { body: post.content.takeaways.join('\n') }),
    ],
  };
}

export function legacyArticleFromDocument(post: BlogPost, document: ContentDocument, locale: ContentLocale = 'en'): BlogPost {
  const details = document.sections.find(({ id }) => id === 'article-details')?.fields;
  const intro = document.sections.find(({ id, visible }) => id === 'article-intro' && visible)?.fields;
  const takeaways = document.sections.find(({ id, visible }) => id === 'article-takeaways' && visible)?.fields;
  const lines = (value: string) => value.split('\n').map((line) => line.trim()).filter(Boolean);
  const text = (value: unknown) => typeof value === 'string' ? value : '';
  return {
    ...post,
    title: document.title,
    excerpt: document.description,
    category: text(details?.category) || post.category,
    date: text(details?.date) || post.date,
    readTime: text(details?.readTime) || post.readTime,
    author: publicArticleAuthor(locale, document),
    tags: details ? lines(text(details.tags)) : post.tags,
    featured: typeof details?.featured === 'boolean' ? details.featured : post.featured,
    content: {
      intro: text(intro?.body),
      executiveSummary: text(intro?.executiveSummary),
      takeaways: lines(text(takeaways?.body)),
      sections: document.sections.filter(({ id, visible }) => visible && !['article-details', 'article-intro', 'article-takeaways'].includes(id)).map(({ fields, images }) => ({
        heading: text(fields.heading),
        body: text(fields.body).split(/\n\s*\n/).filter(Boolean),
        quote: text(fields.quote) || undefined,
        bulletPoints: lines(text(fields.bulletPoints)),
        images: Object.values(images),
      })),
    },
  };
}
