import { publicArticleAuthor } from '../../../content/article-author';
import { PageStructuredData } from '../../../components/StructuredData';
import Blog from '../../../views/Blog';
import { createManagedPageMetadata } from '../../metadata';
import { BLOG_POSTS } from '../../../content/blog';
import { getPublication, getPublishedContent, getPublishedIndex } from '../../../content/published';
import type { BlogCard } from '../../../components/BlogOverviewClient';
import { legacyArticleFromDocument } from '../../../content/legacy-article';
import { BLOG_INDEX_CONTENT } from '../../../content/index-pages';
import { publishedPage } from '../../../content/page-publication';
export async function generateMetadata() {
  const { title, description } = await publishedPage('/blog', 'en', BLOG_INDEX_CONTENT);
  return createManagedPageMetadata({ title, description, path: '/blog' });
}
export default async function Page() {
  const [legacy, index, document] = await Promise.all([
    Promise.all(BLOG_POSTS.map(async ({ content: _content, ...post }) =>
      (await getPublication(`/blog/${post.slug}`, 'en')).withdrawn ? null : { ...post, author: publicArticleAuthor('en') })),
    getPublishedIndex('en'),
    publishedPage('/blog', 'en', BLOG_INDEX_CONTENT),
  ]);
  const cards = new Map(legacy.filter((post): post is BlogCard => post !== null).map((post) => [post.slug, post]));
  const publishedCards = await Promise.all(index.filter((entry) => entry.kind === 'article').map(async (entry): Promise<BlogCard | null> => {
    const article = await getPublishedContent(entry.path, 'en');
    if (!article) return null;
    const slug = article.path.slice('/blog/'.length);
    const original = BLOG_POSTS.find((post) => post.slug === slug);
    if (original) {
      const { content: _content, ...card } = legacyArticleFromDocument(original, article.document);
      return card;
    }
    return {
      id: article.id, slug, title: article.document.title, excerpt: article.document.description,
      category: 'Aviation', date: entry.publishedAt.slice(0, 10), readTime: 'Article',
      author: publicArticleAuthor('en', article.document), tags: [],
    };
  }));
  for (const card of publishedCards) {
    if (card) cards.set(card.slug, card);
  }
  return <><PageStructuredData document={document} path="/blog" locale="en" /><Blog document={document} posts={[...cards.values()]} /></>;
}
