import type { ContentDocument, ContentLocale } from '../content/site-contract';
import type { CompanyProfile } from '../content/company-profile';
import type { ArticleAuthor } from '../content/article-author';
import { localizePath } from '../lib/locales';
import { siteMetadataBase } from '../app/metadata';

type JsonLd = Record<string, unknown>;
const context = { '@context': 'https://schema.org' };

export function StructuredData({ value }: { value: JsonLd }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }} />;
}

export function PageStructuredData({ document, path, locale, company, author }: {
  document: Pick<ContentDocument, 'title' | 'description'>;
  path: string;
  locale: ContentLocale;
  company?: CompanyProfile;
  author?: ArticleAuthor;
}) {
  const fa = locale === 'fa';
  const url = (logicalPath: string) => new URL(localizePath(logicalPath, locale), siteMetadataBase).toString();
  const actual = url(path);
  const publisher = {
    '@type': 'Organization',
    name: company?.legalName || 'JoyaFleet',
    url: siteMetadataBase.toString(),
    logo: new URL('/logo/logo-312.webp', siteMetadataBase).toString(),
  };
  if (path === '/') {
    return <StructuredData value={{
      ...context, ...publisher, telephone: company?.phone || undefined, email: company?.email || undefined,
      address: company?.address || undefined,
    }} />;
  }

  const graph: JsonLd[] = [];
  if (path === '/products') {
    graph.push({
      '@type': 'SoftwareApplication', name: 'JoyaFleet', url: actual, applicationCategory: 'BusinessApplication',
      description: document.description, inLanguage: locale, publisher,
      image: new URL('/social/products.jpg', siteMetadataBase).toString(),
    });
  }
  if (author) {
    graph.push({
      '@type': 'BlogPosting', url: actual, mainEntityOfPage: actual, headline: document.title,
      description: document.description, inLanguage: locale, publisher,
      author: { '@type': author.verified ? 'Person' : 'Organization', name: author.name, url: author.profileUrl },
    });
  }

  const parent = path.startsWith('/products/') ? { path: '/products', name: fa ? 'محصولات' : 'Products' }
    : path.startsWith('/blog/') ? { path: '/blog', name: fa ? 'بلاگ' : 'Blog' }
    : path.startsWith('/updates/') ? { path: '/updates', name: fa ? 'به‌روزرسانی‌ها' : 'Updates' }
    : undefined;
  const breadcrumbs = [
    { path: '/', name: fa ? 'خانه' : 'Home' },
    ...(parent ? [parent] : []),
    { path, name: document.title },
  ];
  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem', position: index + 1, name: crumb.name, item: url(crumb.path),
    })),
  });

  return <StructuredData value={{ ...context, '@graph': graph }} />;
}
