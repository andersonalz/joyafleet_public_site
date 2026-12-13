'use client';
import { RevisionHistory } from './revisions';
import { MediaPicker } from './media-picker';

import { useEffect, useState, type FormEvent } from 'react';
import { articleDetails, AUTHOR_TEXT_FIELDS } from '../../../content/article-author';
import { ContentArticle } from '../../../components/ContentArticle';
import { BLOG_POSTS } from '../../../content/blog';
import { legacyArticleFromDocument } from '../../../content/legacy-article';
import { BlogArticleView } from '../../../views/BlogArticleView';
import type { ContentDocument, ContentLocale, ContentSection } from '../../../content/site-contract';

interface Article {
  id: string;
  entry: { path: string; kind: string };
  draft: ContentDocument;
  draftVersion: number;
  deletedAt: string | null;
  publishedRevisionId: string | null;
}

type AdminFetch = (path: string, method?: string, body?: object) => Promise<Response>;
const editorInput = 'admin-field';
const action = 'admin-button';
const fieldLabels: Record<string, string> = {
  heading: 'تیتر بخش', body: 'متن بخش', executiveSummary: 'خلاصهٔ مدیریتی',
  category: 'دسته‌بندی', date: 'تاریخ', readTime: 'مدت مطالعه', authorName: 'نام نویسنده',
  authorRole: 'سمت نویسنده', tags: 'برچسب‌ها', featured: 'مقالهٔ ویژه',
  quote: 'نقل‌قول', bulletPoints: 'نکته‌ها، هر مورد در یک سطر',
};

export function Articles({ request, onUnauthorized }: { request: AdminFetch; onUnauthorized: () => void }) {
  const [locale, setLocale] = useState<ContentLocale>('fa');
  const [articles, setArticles] = useState<Article[]>([]);
  const [selected, setSelected] = useState<Article | null>(null);
  const [document, setDocument] = useState<ContentDocument | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const details = document && articleDetails(document);
  const legacy = locale === 'en' ? BLOG_POSTS.find((post) => selected?.entry.path === `/blog/${post.slug}`) : undefined;

  function editAuthor(update: (section: ContentSection) => ContentSection) {
    setDocument(current => {
      if (!current) return current;
      const details = update(articleDetails(current));
      return { ...current, sections: [details, ...current.sections.filter(({ id }) => id !== details.id)] };
    });
  }

  function editSection(id: string, update: (section: ContentSection) => ContentSection) {
    setDocument((current) => current && ({
      ...current, sections: current.sections.map((section) => section.id === id ? update(section) : section),
    }));
  }

  function moveSection(from: number, to: number) {
    setDocument((current) => {
      if (!current) return current;
      const sections = [...current.sections];
      const [moved] = sections.splice(from, 1);
      sections.splice(to, 0, moved);
      return { ...current, sections };
    });
  }

  async function check(response: Response) {
    if (response.status === 401) onUnauthorized();
    if (response.status === 409) throw new Error('نسخهٔ مقاله تغییر کرده یا این آدرس قبلاً ثبت شده است.');
    if (!response.ok) throw new Error('عملیات انجام نشد. اطلاعات را بررسی و دوباره تلاش کنید.');
    return response;
  }

  async function list() {
    const response = await check(await request(`content?locale=${locale}`));
    const result = await response.json() as Article[];
    return result.filter(({ entry }) => entry.kind === 'article');
  }

  useEffect(() => {
    let active = true;
    void request(`content?locale=${locale}`).then(async (response) => {
      if (!active) return;
      if (!response.ok) throw new Error();
      const entries = await response.json() as Article[];
      if (active) setArticles(entries.filter(({ entry }) => entry.kind === 'article'));
    }).catch(() => { if (active) setError('فهرست مقاله‌ها دریافت نشد.'); });
    return () => { active = false; };
  }, [locale, request]);

  function select(article: Article | null) {
    setSelected(article);
    setDocument(article?.draft ?? null);
    setMessage('');
    setError('');
  }

  async function perform(update: () => Promise<void>, success: string) {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await update();
      const updated = await list();
      setArticles(updated);
      setSelected((current) => updated.find(({ id }) => id === current?.id) ?? null);
      setMessage(success);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'عملیات انجام نشد.');
    } finally {
      setBusy(false);
    }
  }

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const draft: ContentDocument = { title: String(data.get('title')).trim(), description: '', sections: [] };
    const path = `/blog/${String(data.get('slug')).trim()}`;
    void perform(async () => {
      const response = await check(await request('content', 'POST', { path, kind: 'article', locale, document: draft }));
      const created = await response.json() as Omit<Article, 'entry'>;
      select({ ...created, entry: { path, kind: 'article' } });
      form.reset();
    }, 'پیش‌نویس مقاله ایجاد شد.');
  }

  function change(actionName: 'save' | 'publish' | 'unpublish' | 'trash' | 'restore') {
    if (!selected || !document) return;
    const path = `content/${selected.id}`;
    const changed = JSON.stringify(document) !== JSON.stringify(selected.draft);
    void perform(async () => {
      if (actionName === 'trash') await check(await request(path, 'DELETE'));
      if (actionName === 'restore') await check(await request(`${path}/restore`, 'POST'));
      if (actionName === 'unpublish') await check(await request(`${path}/publication`, 'DELETE'));
      if (actionName === 'save' || actionName === 'publish') {
        let version = selected.draftVersion;
        if (changed) {
          const response = await check(await request(`${path}/draft`, 'PUT', { version, document }));
          version = (await response.json() as { version: number }).version;
        }
        if (actionName === 'publish') await check(await request(`${path}/publish`, 'POST', { version }));
      }
    }, 'تغییر ثبت شد.');
  }

  return (
    <section className="admin-panel space-y-5" aria-labelledby="articles-heading">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="articles-heading" className="admin-heading">مدیریت بلاگ</h2>
        <label className="flex items-center gap-2">
          زبان مقاله
          <select className={editorInput} value={locale} disabled={busy} onChange={(event) => {
            setArticles([]);
            select(null);
            setLocale(event.target.value as ContentLocale);
          }}>
            <option value="fa">فارسی</option><option value="en">English</option>
          </select>
        </label>
      </header>
      {message && <p role="status">{message}</p>}
      {error && <p className="text-red-700" role="alert">{error}</p>}
      <form className="grid gap-3 sm:grid-cols-3 sm:items-end" onSubmit={create}>
        <label>عنوان مقاله<input name="title" required maxLength={200} className={editorInput} /></label>
        <label>نامک مقاله<input name="slug" required dir="ltr" maxLength={100} className={editorInput} /></label>
        <button className={action + " admin-primary"} disabled={busy} type="submit">مقالهٔ جدید</button>
      </form>
      <label className="block">
        انتخاب مقاله
        <select className={editorInput} value={selected?.id ?? ''} disabled={busy}
          onChange={(event) => select(articles.find(({ id }) => id === event.target.value) ?? null)}>
          <option value="">انتخاب کنید</option>
          {articles.map((article) => <option key={article.id} value={article.id}>
            {article.draft.title} · {article.deletedAt ? 'حذف‌شده' : article.publishedRevisionId ? 'منتشرشده' : 'پیش‌نویس'}
          </option>)}
        </select>
      </label>
      {selected && document && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {selected.deletedAt
              ? <button className={action} disabled={busy} onClick={() => change('restore')}>بازیابی</button>
              : <>
                  <button className={action} disabled={busy} onClick={() => change('save')}>ذخیرهٔ پیش‌نویس</button>
                  <button className={action} disabled={busy || !document.title.trim()} onClick={() => change('publish')}>انتشار</button>
                  {selected.publishedRevisionId && <button className={action + " admin-danger"} disabled={busy} onClick={() => change('unpublish')}>لغو انتشار</button>}
                  <button className={action + " admin-danger"} disabled={busy} onClick={() => change('trash')}>انتقال به سطل زباله</button>
                </>}
          </div>
          {!selected.deletedAt && <RevisionHistory key={selected.id} id={selected.id} publishedId={selected.publishedRevisionId}
            request={request} disabled={busy} onRestore={setDocument} />}
          {!selected.deletedAt && (
            <fieldset disabled={busy} className="space-y-4">
              <label className="block">عنوان<input dir="auto" className={editorInput} value={document.title}
                onChange={(event) => setDocument({ ...document, title: event.target.value })} /></label>
              <label className="block">خلاصه<textarea dir="auto" className={editorInput} value={document.description}
                onChange={(event) => setDocument({ ...document, description: event.target.value })} /></label>
              {details && <section className="admin-editor-card space-y-3" aria-labelledby="author-heading">
                <h3 id="author-heading" className="font-semibold">معرفی و مجوز انتشار نویسنده</h3>
                {Object.entries(AUTHOR_TEXT_FIELDS).map(([field, label]) => (
                  <label key={field} className="block">{label}
                    <textarea dir={field === 'authorProfileUrl' ? 'ltr' : 'auto'} className={editorInput}
                      maxLength={field === 'authorProfileUrl' ? 2048 : field === 'authorBio' ? 500 : 160}
                      value={String(details.fields[field] ?? '')}
                      onChange={(event) => {
                        const value = event.target.value;
                        const approval = field === 'authorProfileUrl' ? 'authorProfileApproved' : 'authorVerified';
                        editAuthor(item => ({ ...item, fields: { ...item.fields, [field]: value, [approval]: false } }));
                      }} />
                  </label>
                ))}
                <MediaPicker key={selected.id + '-author'} label="تصویر نویسنده" image={details.images.authorPhoto}
                  request={request} onUpload={setBusy} disabled={busy}
                  onChange={authorPhoto => editAuthor(item => ({
                    ...item, fields: { ...item.fields, authorPhotoApproved: false }, images: { ...item.images, authorPhoto },
                  }))} />
                {[
                  ['authorVerified', 'نام، سمت و معرفی نویسنده تأیید شده است'],
                  ['authorPhotoApproved', 'اجازهٔ نمایش تصویر نویسنده ثبت شده است'],
                  ['authorProfileApproved', 'اجازهٔ نمایش لینک پروفایل ثبت شده است'],
                ].map(([field, label]) => <label key={field} className="flex items-center gap-2">
                  <input type="checkbox" checked={details.fields[field] === true}
                    onChange={event => {
                      const checked = event.target.checked;
                      editAuthor(item => ({ ...item, fields: { ...item.fields, [field]: checked } }));
                    }} />{label}
                </label>)}
              </section>}
              {document.sections.map((section, index) => (
                <div key={section.id} className="admin-editor-card space-y-3">
                  {Object.entries(section.fields).filter(([field]) => section.id !== 'article-details' || !field.startsWith('author')).map(([field, value]) => typeof value === 'boolean' ? (
                    <label key={field} className="flex items-center gap-2">
                      <input type="checkbox" checked={value} onChange={(event) => editSection(section.id, (item) => ({
                        ...item, fields: { ...item.fields, [field]: event.target.checked },
                      }))} />{fieldLabels[field] ?? field}
                    </label>
                  ) : (
                    <label className="block" key={field}>{fieldLabels[field] ?? field}
                      <textarea dir="auto" className={editorInput} value={String(value ?? '')}
                        onChange={(event) => editSection(section.id, (item) => ({
                          ...item, fields: { ...item.fields, [field]: event.target.value },
                        }))} />
                    </label>
                  ))}
                  {!['article-details', 'article-intro', 'article-takeaways'].includes(section.id) &&
                    <MediaPicker key={selected.id} label="تصویر بخش" image={section.images.image}
                      request={request} onUpload={setBusy} disabled={busy}
                      onChange={(image) => editSection(section.id, (item) => ({ ...item, images: { ...item.images, image } }))} />}
                  {section.id !== 'article-details' && <div className="flex flex-wrap gap-2">
                    <button className={action} type="button" disabled={index === 0} onClick={() => moveSection(index, index - 1)}>بالا</button>
                    <button className={action} type="button" disabled={index === document.sections.length - 1} onClick={() => moveSection(index, index + 1)}>پایین</button>
                    <button className={action + " admin-danger"} type="button" onClick={() => setDocument({ ...document, sections: document.sections.filter((item) => item.id !== section.id) })}>حذف بخش</button>
                  </div>}
                </div>
              ))}
              <button className={action} onClick={() => setDocument({ ...document, sections: [...document.sections,
                { id: crypto.randomUUID(), visible: true, fields: { heading: '', body: '' }, images: {} }] })}>افزودن بخش</button>
            </fieldset>
          )}
          <section aria-label="پیش‌نمایش مقاله" lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'}>
            <h3 className="mb-2 font-semibold" lang="fa" dir="rtl">پیش‌نمایش مقاله</h3>
            <div className="admin-preview max-h-[70vh] overflow-auto">
              {legacy
                ? <BlogArticleView slug={legacy.slug} article={legacyArticleFromDocument(legacy, document, locale)} locale={locale} />
                : <ContentArticle document={document} locale={locale} />}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
