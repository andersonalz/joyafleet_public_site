import { getPublication } from '../../../content/published';
import { PERSIAN_PAGES } from '../../../content/persian';
import { localizePath } from '../../../lib/locales';
import { isCustomPagePath } from '../../../content/custom-page';
import { BLOG_POSTS } from '../../../content/blog';

const headers = { 'Cache-Control': 'no-store' };

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const current = query.get('locale');
  const requested = query.get('path') ?? '/';
  if ((current !== 'en' && current !== 'fa') || requested.length > 512 ||
    !/^\/(?:[\p{L}\p{M}\p{N}_-]+(?:\/[\p{L}\p{M}\p{N}_-]+)*)?$/u.test(requested)) {
    return Response.json({ href: null }, { status: 400, headers });
  }
  const prefix = '/' + current;
  const path = requested === prefix ? '/' : requested.startsWith(prefix + '/') ? requested.slice(prefix.length) : requested;
  const locale = current === 'fa' ? 'en' : 'fa';
  const baseline = Object.hasOwn(PERSIAN_PAGES, path) ||
    (locale === 'en' && BLOG_POSTS.some(({ slug }) => path === '/blog/' + slug));
  if (baseline || isCustomPagePath(path) || /^\/blog\/[^/]+$/u.test(path)) {
    const { content, withdrawn } = await getPublication(path, locale);
    if (!withdrawn && (baseline || content)) {
      return Response.json({ href: localizePath(path, locale) }, { headers });
    }
  }
  const { withdrawn } = await getPublication('/', locale);
  return Response.json({ href: withdrawn ? null : localizePath('/', locale) }, { headers });
}
