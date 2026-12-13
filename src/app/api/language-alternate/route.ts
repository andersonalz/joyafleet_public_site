import { getPublication } from '../../../content/published';
import { PERSIAN_PAGES } from '../../../content/persian';
import { localizePath } from '../../../lib/locales';
import { isCustomPagePath } from '../../../content/custom-page';
import { BLOG_POSTS } from '../../../content/blog';

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const path = query.get('path') ?? '/';
  const valid = path.length <= 512 && /^\/(?:[\p{L}\p{M}\p{N}_-]+(?:\/[\p{L}\p{M}\p{N}_-]+)*)?$/u.test(path);
  if (!valid) return Response.json({ href: null }, { status: 400 });

  if (query.get('locale') === 'fa' && (path === '/fa' || path.startsWith('/fa/'))) {
    const englishPath = path.slice(3) || '/';
    const baseline = Object.hasOwn(PERSIAN_PAGES, englishPath) ||
      BLOG_POSTS.some(({ slug }) => englishPath === `/blog/${slug}`);
    const { content, withdrawn } = await getPublication(englishPath, 'en');
    const href = !withdrawn && (baseline || content) ? englishPath : '/';
    return Response.json({ href }, { headers: { 'Cache-Control': 'no-store' } });
  }

  const canHaveTranslation = Object.hasOwn(PERSIAN_PAGES, path) || isCustomPagePath(path) || /^\/blog\/[^/]+$/u.test(path);
  if (canHaveTranslation) {
    const { content, withdrawn } = await getPublication(path, 'fa');
    if (!withdrawn && (content || Object.hasOwn(PERSIAN_PAGES, path))) {
      return Response.json({ href: localizePath(path, 'fa') }, { headers: { 'Cache-Control': 'no-store' } });
    }
  }
  const { withdrawn } = await getPublication('/', 'fa');
  return Response.json({ href: withdrawn ? null : '/fa' }, { headers: { 'Cache-Control': 'no-store' } });
}
