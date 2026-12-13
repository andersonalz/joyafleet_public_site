'use client';
import { DocumentSections } from '../../../components/DocumentSections';
import { PersianHome } from '../../../components/PersianHome';
import type { ContentDocument, ContentLocale } from '../../../content/site-contract';
import Home from '../../../views/Home';
import AboutUs from '../../../views/AboutUs';
import Solutions from '../../../views/Solutions';
import Security from '../../../views/Security';
import OurApps from '../../../views/OurApps';
import Platform from '../../../views/Platform';
import { isProductSlug } from '../../../lib/products';
import { productViews } from '../../../views/product-views';
import Contact from '../../../views/Contact';
import Updates from '../../../views/Updates';
import Blog from '../../../views/Blog';
import { BLOG_POSTS } from '../../../content/blog';
import { PERSIAN_BLOG_POSTS } from '../../../content/persian-blog';
import { releaseWithDocument } from '../../../content/release-pages';
import { RELEASE_UPDATES } from '../../../content/updates';
import { UpdatesArticleView } from '../../../views/UpdatesArticleView';
import { FA_RELEASE_PAGES } from '../../../content/release-pages';
import { PersianLinks } from '../../../components/LinkLocale';
export function CanvasContent({path, locale, document}: {path:string; locale:ContentLocale; document:ContentDocument}) {
 const slug=path.slice('/products/'.length);
 const ProductPreview=isProductSlug(slug)?productViews[slug]:null;
 const release=RELEASE_UPDATES.find(item=>'/updates/'+item.slug===path);
 const customPage=path.startsWith('/pages/');
 const sharedPersian=['/','/about','/security','/products','/contact','/blog','/updates','/solutions','/our-apps'].includes(path)||!!release||!!ProductPreview;
 return <>
          {locale === 'en' && path === '/' && <Home document={document} />}
          {locale === 'en' && path === '/about' && <AboutUs document={document} />}
          {locale === 'en' && path === '/solutions' && <Solutions document={document} />}
          {locale === 'en' && path === '/security' && <Security document={document} />}
          {locale === 'en' && path === '/our-apps' && <OurApps document={document} />}
          {locale === 'en' && path === '/products' && <Platform document={document} />}
          {locale === 'en' && path === '/contact' && <Contact document={document} initialIntent="general" initialModule="" />}
          {locale === 'en' && path === '/updates' && <div><Updates document={document} /></div>}
          {locale === 'en' && path === '/blog' && <div><Blog document={document} posts={BLOG_POSTS} /></div>}
          {locale === 'en' && release && <div><UpdatesArticleView slug={release.slug} release={releaseWithDocument(release, document)} /></div>}
          {locale === 'en' && customPage && <div className="p-6"><DocumentSections document={document} preview /></div>}
          {locale === 'en' && ProductPreview && <ProductPreview document={document} />}
          {locale === 'fa' && path === '/' && <PersianHome document={document} preview />}
          {locale === 'fa' && path !== '/' && sharedPersian && <PersianLinks>
            {path === '/about' && <AboutUs document={document} />}
            {path === '/security' && <Security document={document} />}
            {path === '/solutions' && <Solutions document={document} />}
            {path === '/our-apps' && <OurApps document={document} />}
            {path === '/products' && <Platform document={document} locale="fa" />}
            {ProductPreview && <ProductPreview document={document} locale="fa" />}
            {path === '/contact' && <Contact document={document} locale="fa" initialIntent="demo" initialModule="" />}
            {path === '/blog' && <Blog document={document} posts={PERSIAN_BLOG_POSTS} />}
            {path === '/updates' && <Updates document={document} releases={RELEASE_UPDATES.map((item) =>
              releaseWithDocument(item, FA_RELEASE_PAGES[`/updates/${item.slug}`]))} />}
            {release && <UpdatesArticleView slug={release.slug} locale="fa" release={releaseWithDocument(release, document)} releases={[]} />}
          </PersianLinks>}
          {locale === 'fa' && !sharedPersian && <div className="p-6">
            <DocumentSections document={document} path={path} preview />
          </div>}
 </>;
}
