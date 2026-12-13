import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { PageStructuredData } from '../../../components/StructuredData';
import { withSearchCopy } from '../../../content/seo-copy';
import { companyProfile } from '../../../content/company-profile';
import { publicArticleAuthor } from '../../../content/article-author';
import Contact from '../../../views/Contact';
import Security from '../../../views/Security';
import AboutUs from '../../../views/AboutUs';
import Platform from '../../../views/Platform';
import Solutions from '../../../views/Solutions';
import OurApps from '../../../views/OurApps';
import { productViews } from '../../../views/product-views';
import { isProductSlug } from '../../../lib/products';
import { getPublication, getPublishedContent, getPublishedIndex } from '../../../content/published';
import { ContentArticle } from '../../../components/ContentArticle';
import { DocumentSections } from '../../../components/DocumentSections';
import { PersianHome } from '../../../components/PersianHome';
import Blog from '../../../views/Blog';
import Updates from '../../../views/Updates';
import type { BlogCard } from '../../../components/BlogOverviewClient';
import { persianTemplate } from '../../../content/persian-templates';
import { BLOG_POSTS } from '../../../content/blog';
import { PERSIAN_BLOG_POSTS } from '../../../content/persian-blog';
import { legacyArticleFromDocument } from '../../../content/legacy-article';
import { BlogArticleView } from '../../../views/BlogArticleView';
import { FA_RELEASE_PAGES, releaseWithDocument } from '../../../content/release-pages';
import { publishedReleaseDocument, publishedReleases } from '../../../content/published-releases';
import { UpdatesArticleView } from '../../../views/UpdatesArticleView';
import { RELEASE_UPDATES } from '../../../content/updates';
import { PERSIAN_PAGES } from '../../../content/persian';
import { isCustomPagePath } from '../../../content/custom-page';
import { DEMO_INTENTS, DEMO_MODULES } from '../../../content/site-contract';
import { createPageMetadata } from '../../metadata';

interface PageProps {
  params: Promise<{ segments?: string[] }>;
  searchParams: Promise<{ intent?: string; module?: string }>;
}

async function load(params: PageProps['params']) {
  const { segments } = await params;
  const path = `/${segments?.join('/') ?? ''}`;
  const { content: published, withdrawn } = await getPublication(path, 'fa');
  if (withdrawn) notFound();
  const document = persianTemplate(path, published?.document);
  if (isCustomPagePath(path) && published && published.kind !== 'page') notFound();
  if (!document && (/^\/blog\/[^/]+$/u.test(path) || isCustomPagePath(path))) {
    if (await englishArticleExists(path)) permanentRedirect('/en' + path);
    if (BLOG_POSTS.some(({ id }) => path === '/blog/' + id)) permanentRedirect('/en' + path);
  }
  if (!document && path.startsWith('/updates/')) {
    const release = RELEASE_UPDATES.find(({ id }) => path === '/updates/' + id);
    if (release) permanentRedirect('/updates/' + release.slug);
  }
  if (!document || published?.kind === 'menu') notFound();
  return { path, document: withSearchCopy(path, 'fa', document, persianTemplate(path)), kind: published?.kind };
}

async function englishArticleExists(path: string) {
  const english = await getPublication(path, 'en');
  return !!english.content || (!english.withdrawn && BLOG_POSTS.some((post) => path === `/blog/${post.slug}`));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { path, document, kind } = await load(params);
  const release = Object.hasOwn(FA_RELEASE_PAGES, path);
  const hasEnglish = kind === 'article' ? await englishArticleExists(path)
    : release ? !!await publishedReleaseDocument(path, 'en')
    : isCustomPagePath(path) ? (await getPublishedContent(path, 'en'))?.kind === 'page'
    : Object.hasOwn(PERSIAN_PAGES, path) && !(await getPublication(path, 'en')).withdrawn;
  return createPageMetadata({
    title: document.title, description: document.description, path, locale: 'fa',
    availableLocales: hasEnglish ? ['en', 'fa'] : ['fa'],
    openGraphType: kind === 'article' || release ? 'article' : 'website',
  });
}

export default async function PersianPage({ params, searchParams }: PageProps) {
  const { path, document, kind } = await load(params);
  const graph = <PageStructuredData document={document} path={path} locale="fa"
    company={path === '/' ? companyProfile((await getPublishedContent('/navigation', 'fa'))?.document) : undefined}
    author={kind === 'article' ? publicArticleAuthor('fa', document) : undefined} />;
  if (kind === 'article') {
    const alternate = await englishArticleExists(path) ? '/en' + path : undefined;
    const original = PERSIAN_BLOG_POSTS.find(({ slug }) => `/blog/${slug}` === path);
    if (original) {
      const publishedPaths = new Set((await getPublishedIndex('fa')).map(({ path }) => path));
      const related = PERSIAN_BLOG_POSTS.filter(({ slug }) => publishedPaths.has(`/blog/${slug}`));
      return <>{graph}<BlogArticleView slug={original.slug} article={legacyArticleFromDocument(original, document, 'fa')}
        locale="fa" alternate={alternate} related={related} /></>;
    }
    return <>{graph}<ContentArticle document={document} locale="fa" alternate={alternate} /></>;
  }
  if (path === '/') return <>{graph}<PersianHome document={document} /></>;
  if (path === '/blog') {
    const articles = (await getPublishedIndex('fa')).filter((item) => item.kind === 'article');
    const cards = await Promise.all(articles.map(async (entry): Promise<BlogCard | null> => {
      const article = await getPublishedContent(entry.path, 'fa');
      if (!article) return null;
      const details = article.document.sections.find(({ id, visible }) => id === 'article-details' && visible)?.fields;
      const text = (key: string, fallback: string) => typeof details?.[key] === 'string' ? details[key] : fallback;
      return {
        id: article.id, slug: article.path.slice('/blog/'.length), title: article.document.title,
        excerpt: article.document.description, category: text('category', 'هوانوردی'),
        author: publicArticleAuthor('fa', article.document),
        date: text('date', entry.publishedAt.slice(0, 10)), readTime: text('readTime', 'مقاله'),
        tags: [], featured: details?.featured === true,
      };
    }));
    return <>{graph}<Blog document={document} posts={cards.filter((card) => card !== null)} /></>;
  }
  if (path === '/updates') {
    return <>{graph}<Updates document={document} releases={await publishedReleases('fa')} /></>;
  }
  if (path === '/security') return <>{graph}<Security document={document} /></>;
  if (path === '/about') return <>{graph}<AboutUs document={document} locale="fa" company={companyProfile((await getPublishedContent('/navigation', 'fa'))?.document)} /></>;
  if (path === '/products') return <>{graph}<Platform document={document} locale="fa" /></>;
  if (path === '/solutions') return <>{graph}<Solutions document={document} /></>;
  if (path === '/our-apps') return <>{graph}<OurApps document={document} /></>;
  const product = path.startsWith('/products/') ? path.slice('/products/'.length) : '';
  if (isProductSlug(product)) {
    const Product = productViews[product];
    return <>{graph}<Product document={document} locale="fa" /></>;
  }
  const release = RELEASE_UPDATES.find(({ slug }) => `/updates/${slug}` === path);
  if (release) {
    const [releases, english] = await Promise.all([publishedReleases('fa'), publishedReleaseDocument(path, 'en')]);
    return <>{graph}<UpdatesArticleView slug={release.slug} release={releaseWithDocument(release, document)}
      releases={releases} alternate={english ? '/en' + path : undefined} locale="fa" /></>;
  }
  const query = await searchParams;
  const intent = DEMO_INTENTS.find((value) => value === query.intent) ?? 'general';
  const module = DEMO_MODULES.find((value) => value === query.module) ?? '';
  if (path === '/contact') return <>{graph}<Contact document={document} locale="fa" company={companyProfile((await getPublishedContent('/navigation', 'fa'))?.document)} initialIntent={intent} initialModule={module} /></>;
  return (
    <>{graph}<div className="mx-auto max-w-7xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36">
      <DocumentSections document={document} path={path} />
    </div></>
  );
}
