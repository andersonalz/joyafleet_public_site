import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { BlogArticleView } from '../../../../views/BlogArticleView';
import { BLOG_POSTS } from '../../../../content/blog';
import { legacyArticleFromDocument } from '../../../../content/legacy-article';
import { getPublication, getPublishedContent } from '../../../../content/published';
import { publicArticleAuthor } from '../../../../content/article-author';
import { PageStructuredData } from '../../../../components/StructuredData';
import { ContentArticle } from '../../../../components/ContentArticle';
import { createPageMetadata } from '../../../metadata';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = `/blog/${slug}`;
  const { content, withdrawn } = await getPublication(path, 'en');
  if (withdrawn) return {};
  const persian = await getPublishedContent(path, 'fa');
  const availableLocales = persian ? ['en', 'fa'] as const : ['en'] as const;
  const article = BLOG_POSTS.find((post) => post.slug === slug);
  if (content) return createPageMetadata({
    title: article ? `${content.document.title} | Joya Fleet Journal` : content.document.title,
    description: content.document.description,
    openGraphTitle: content.document.title,
    path, availableLocales, openGraphType: 'article',
  });

  if (!article) return {};

  return createPageMetadata({
    title: `${article.title} | Joya Fleet Journal`,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    openGraphTitle: article.title,
    openGraphDescription: article.excerpt,
    openGraphType: 'article',
    availableLocales,
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const { content, withdrawn } = await getPublication(`/blog/${slug}`, 'en');
  if (withdrawn) notFound();
  const article = BLOG_POSTS.find((post) => post.slug === slug);
  const persian = await getPublishedContent(`/blog/${slug}`, 'fa');
  const alternate = persian ? `/blog/${slug}` : undefined;
  const data = content?.document ?? (article && { title: article.title, description: article.excerpt });
  const graph = data && <PageStructuredData document={data} path={'/blog/' + slug} locale="en"
    author={publicArticleAuthor('en', content?.document)} />;
  if (content && article) {
    return <>{graph}<BlogArticleView slug={slug} article={legacyArticleFromDocument(article, content.document)} alternate={alternate} /></>;
  }
  if (content) return <>{graph}<ContentArticle document={content.document} locale="en" alternate={alternate} /></>;

  if (article) return <>{graph}<BlogArticleView slug={slug} alternate={alternate} /></>;

  const legacyArticle = BLOG_POSTS.find((post) => post.id === slug);
  if (legacyArticle) redirect(`/en/blog/${legacyArticle.slug}`);

  notFound();
}
