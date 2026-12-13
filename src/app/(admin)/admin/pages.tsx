'use client';
import { RevisionHistory } from './revisions';
import { MediaPicker } from './media-picker';

import { useEffect, useRef, useState } from 'react';
import { ABOUT_CONTENT } from '../../../content/about';
import { HOME_CONTENT } from '../../../content/home';
import { withSearchCopy } from '../../../content/seo-copy';
import { withPageDefaults } from '../../../content/editable-copy';
import { PERSIAN_TEMPLATES, persianTemplate } from '../../../content/persian-templates';
import type { ContentDocument, ContentLocale, ContentSection } from '../../../content/site-contract';
import { SOLUTIONS_CONTENT } from '../../../content/solutions';
import { SECURITY_CONTENT } from '../../../content/security';
import { APPS_CONTENT } from '../../../content/apps';
import { PLATFORM_CONTENT } from '../../../content/platform';
import { PRODUCT_PAGES } from '../../../content/product-pages';
import { PRODUCT_SLUGS } from '../../../lib/products';
import { CONTACT_CONTENT } from '../../../content/contact';
import { BLOG_INDEX_CONTENT, UPDATES_INDEX_CONTENT } from '../../../content/index-pages';
import { EN_RELEASE_PAGES } from '../../../content/release-pages';
import { isCustomPagePath } from '../../../content/custom-page';
import { localizePath } from '../../../lib/locales';
import { Check, Clock3, Image, Monitor, MousePointer2, Pencil, Send, Smartphone, Tablet } from 'lucide-react';
import type { Selection } from './visual-canvas';
const ENGLISH_PAGES: Record<string, ContentDocument> = {
  '/': HOME_CONTENT, '/about': ABOUT_CONTENT, '/solutions': SOLUTIONS_CONTENT,
  '/security': SECURITY_CONTENT, '/our-apps': APPS_CONTENT,
  '/contact': CONTACT_CONTENT, '/blog': BLOG_INDEX_CONTENT, '/updates': UPDATES_INDEX_CONTENT,
  ...EN_RELEASE_PAGES,
  '/products': PLATFORM_CONTENT,
  ...Object.fromEntries(PRODUCT_SLUGS.map((slug) => [`/products/${slug}`, PRODUCT_PAGES[slug]])),
};

interface PageTranslation {
  id: string;
  entry: { path: string; kind: string };
  draft: ContentDocument;
  draftVersion: number;
  publishedRevisionId: string | null;
  publishedRevision?: { document: ContentDocument } | null;
}

type RequestAdmin = (path: string, method?: string, body?: object) => Promise<Response>;
const devices = [{ label: 'دسکتاپ', width: 1440, icon: Monitor }, { label: 'تبلت', width: 768, icon: Tablet },
  { label: 'موبایل', width: 390, icon: Smartphone }];

function pageDraft(path: string, locale: ContentLocale, draft?: ContentDocument) {
  const baseline = locale === 'fa' ? persianTemplate(path) : ENGLISH_PAGES[path];
  const document = locale === 'fa' ? persianTemplate(path, draft)! : baseline ? withPageDefaults(baseline, draft) : draft!;
  return withSearchCopy(path, locale, document, baseline);
}

function documentKey(document: ContentDocument) {
  return JSON.stringify(document, (_, value: unknown) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? Object.fromEntries(Object.entries(value).sort(([first], [second]) => first < second ? -1 : first > second ? 1 : 0))
      : value);
}

export function Pages({ request }: { request: RequestAdmin }) {
  const [locale, setLocale] = useState<ContentLocale>('fa');
  const [path, setPath] = useState('/');
  const [records, setRecords] = useState<PageTranslation[]>([]);
  const [document, setDocument] = useState<ContentDocument>(PERSIAN_TEMPLATES['/']);
  const [saved, setSaved] = useState(document);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [device, setDevice] = useState(0);
  const [mode, setMode] = useState<'edit' | 'media' | 'history'>('edit');
  const [connected, setConnected] = useState(false);
  const [available, setAvailable] = useState(1440);
  const frame = useRef<HTMLIFrameElement>(null);
  const updating = useRef(false);
  const stage = useRef<HTMLDivElement>(null);
  const confirm = useRef<HTMLDialogElement>(null);
  const [confirmation, setConfirmation] = useState<'publish' | 'cancel'>('publish');
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const record = records.find(({ entry }) => entry.path === path && entry.kind === 'page');
  const defaults = locale === 'fa' ? PERSIAN_TEMPLATES : ENGLISH_PAGES;
  const currentKey = documentKey(document);
  const dirty = currentKey !== documentKey(saved);
  const published = record?.publishedRevision?.document;
  const isPublished = !!published && currentKey === documentKey(pageDraft(path, locale, published));
  const canPublish = ready && !busy && !isPublished && !!document.title.trim();
  const width = devices[device].width;
  const scale = Math.min(1, available / width);
  const selectedSection = document.sections.find(({ id }) => id === selection?.section);
  function readText(source: ContentDocument) {
    if (selection?.kind !== 'text') return '';
    if (selection.section === '$document' && (selection.key === 'title' || selection.key === 'description')) {
      return source[selection.key];
    }
    return String(source.sections.find(section => section.id === selection.section)?.fields[selection.key] ?? '');
  }
  const selectedText = readText(document);
  const selectedImage = selection?.kind === 'image' ? selectedSection?.images[selection.key] : undefined;

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setAvailable(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === 'joya-canvas-ready') setConnected(true);
      if (event.data?.type === 'joya-canvas-select') {
        setSelection(event.data.selection);
        setMode('edit');
      }
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, []);

  useEffect(() => {
    if (connected && ready) frame.current?.contentWindow?.postMessage({
      type: 'joya-canvas-state', state: { path, locale, document, selection },
    }, location.origin);
  }, [connected, ready, path, locale, document, selection]);
  useEffect(() => {
    let active = true;
    void request(`content?locale=${locale}`).then(async (response) => {
      if (!response.ok) throw new Error();
      const entries = await response.json() as PageTranslation[];
      if (active) {
        setRecords(entries);
        const found = entries.find(({ entry }) => entry.path === '/' && entry.kind === 'page');
        const initial = pageDraft('/', locale, found?.draft);
        setDocument(initial);
        setSaved(initial);
        setReady(true);
      }
    }).catch(() => { if (active) setError('فهرست صفحه‌ها دریافت نشد.'); });
    return () => { active = false; };
  }, [locale, request]);

  async function send(endpoint: string, method: string, body?: object) {
    const response = await request(endpoint, method, body);
    if (response.status === 401) throw new Error('نشست منقضی شده است. دوباره وارد شوید.');
    if (response.status === 409) throw new Error('محتوا هم‌زمان تغییر کرده است. صفحه را تازه‌سازی کنید.');
    if (!response.ok) throw new Error('ذخیره یا انتشار صفحه انجام نشد.');
    return response.json();
  }

  async function update(action: 'save' | 'publish') {
    if (updating.current || busy || (action === 'publish' ? !canPublish : !ready || !dirty)) return;
    updating.current = true;
    setBusy(true);
    setError('');
    setMessage('');
    try {
        let current = record;
        if (!current) {
          const created = await send('content', 'POST', { kind: 'page', path, locale, document });
          current = { ...created, entry: { path, kind: 'page' } } as PageTranslation;
        } else if (dirty) {
          const response = await send(`content/${current.id}/draft`, 'PUT', { version: current.draftVersion, document });
          current = { ...current, draft: document, draftVersion: response.version };
        }
        const saved = current;
        setRecords((items) => [...items.filter((item) => item.id !== saved.id), saved]);
        setSaved(document);
        if (action === 'publish') {
          const revision = await send(`content/${saved.id}/publish`, 'POST', { version: saved.draftVersion });
          setRecords((items) => items.map((item) => item.id === saved.id ? {
            ...item, publishedRevisionId: revision.id, publishedRevision: { document: revision.document },
          } : item));
        }
      setMessage(action === 'publish' ? 'صفحه منتشر شد.' : 'پیش‌نویس ذخیره شد.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'عملیات انجام نشد.');
    } finally {
      updating.current = false;
      setBusy(false);
    }
  }

  function edit(apply: (section: ContentSection, key: string) => ContentSection) {
    if (!selection) return;
    setDocument(current => ({ ...current, sections: current.sections.map(section =>
      section.id === selection.section ? apply(section, selection.key) : section) }));
  }

  function changeText(value: string) {
    if (selection?.section === '$document' && (selection.key === 'title' || selection.key === 'description')) {
      setDocument(current => ({ ...current, [selection.key]: value }));
      return;
    }
    edit((section, key) => ({ ...section, fields: { ...section.fields, [key]: value } }));
  }

  function switchPage(next: string) {
    if (dirty && !window.confirm('تغییرات ذخیره‌نشده کنار گذاشته شوند؟')) return;
    const nextDocument = pageDraft(next, locale, records.find(({ entry }) => entry.path === next && entry.kind === 'page')?.draft);
    setPath(next);
    setDocument(nextDocument);
    setSaved(nextDocument);
    setSelection(null);
    setMessage('');
    setError('');
  }

  function ask(action: 'publish' | 'cancel') {
    if (action === 'publish' && !canPublish) return;
    setConfirmation(action);
    confirm.current?.showModal();
  }

  return <section className="visual-editor" aria-labelledby="pages-heading">
    <header className="visual-toolbar">
      <h2 id="pages-heading"><Pencil size={18} /> ویرایشگر بصری</h2>
      <label className="sr-only" htmlFor="visual-page">صفحه</label>
      <select id="visual-page" className="admin-field max-w-64" value={path} disabled={busy || !ready}
        onChange={event => switchPage(event.target.value)}>
        {Object.entries(defaults).map(([url, content]) => <option key={url} value={url}>{content.title}</option>)}
        {records.filter(({ entry }) => entry.kind === 'page' && isCustomPagePath(entry.path)).map(item =>
          <option key={item.id} value={item.entry.path}>{item.draft.title}</option>)}
      </select>
      <select aria-label="زبان صفحه" className="admin-field !w-auto" value={locale} disabled={busy} onChange={event => {
        if (dirty && !window.confirm('تغییرات ذخیره‌نشده کنار گذاشته شوند؟')) return;
        setReady(false); setPath('/'); setSelection(null); setMessage(''); setError('');
        setLocale(event.target.value as ContentLocale);
      }}><option value="fa">فارسی</option><option value="en">انگلیسی</option></select>
      <div className="visual-devices" aria-label="اندازهٔ پیش‌نمایش">
        {devices.map(({ label, icon: Icon }, index) => <button key={label} type="button" aria-pressed={device === index}
          aria-label={label} title={label} onClick={() => setDevice(index)}><Icon size={17} /></button>)}
      </div>
      <span className="visual-status" role="status" data-dirty={dirty}>{busy ? 'در حال پردازش…' : dirty ? 'تغییرات ذخیره نشده' : message || 'بدون تغییر ذخیره‌نشده'}</span>
      <button type="button" className="admin-button" disabled={!dirty || busy} onClick={() => ask('cancel')}>لغو تغییرات</button>
      <button type="button" className="admin-button" disabled={!dirty || busy || !ready} onClick={() => void update('save')}>ذخیرهٔ پیش‌نویس</button>
      <button type="button" className={`admin-button ${isPublished ? 'visual-published' : 'visual-primary'}`}
        disabled={!canPublish} onClick={() => ask('publish')}>
        {isPublished ? <><Check size={16} aria-hidden="true" /> منتشر شده</> : 'انتشار'}
      </button>
    </header>
    {error && <p className="admin-alert" role="alert">{error}</p>}
    <div className="visual-workspace">
      <aside className="visual-inspector">
        <h3>{mode === 'history' ? 'تاریخچه' : mode === 'media' ? 'کتابخانهٔ رسانه' : 'پنل ویرایش'}</h3>
        {mode === 'history' ? (record ? <RevisionHistory key={record.id} id={record.id} publishedId={record.publishedRevisionId}
          request={request} disabled={busy} onRestore={previous => setDocument(pageDraft(path, locale, previous))} />
          : <p className="admin-muted">این صفحه هنوز نسخهٔ ذخیره‌شده ندارد.</p>) : <>
          {mode === 'edit' && selection?.kind === 'text' && <>
            <p className="visual-pill"><bdi>{selection.tag}</bdi> · متن انتخاب‌شده</p>
            <label>محتوای فعلی<textarea dir="auto" className="admin-field" value={selectedText} disabled={busy}
              onChange={event => changeText(event.target.value)} /></label>
            <p className="admin-muted text-sm">تغییرات هم‌زمان در پیش‌نمایش نمایش داده می‌شوند.</p>
            <button type="button" className="admin-button" disabled={busy} onClick={() => changeText(readText(saved))}>بازگردانی متن ذخیره‌شده</button>
          </>}
          {mode === 'edit' && selectedImage && <>
            <img className="visual-image" src={selectedImage.src} alt={selectedImage.alt} width={selectedImage.width} height={selectedImage.height} />
            <p className="admin-muted text-sm"><bdi>{selectedImage.width} × {selectedImage.height}</bdi> پیکسل</p>
          </>}
          {(mode === 'media' || selection?.kind === 'image') &&
            <MediaPicker key={path + ':' + (selection ? selection.section + ':' + selection.key : '')} label="بارگذاری تصویر" image={selectedImage}
              browseOnly={mode === 'media' && selection?.kind !== 'image'} request={request} disabled={busy} onUpload={setBusy}
              onChange={image => edit((section, key) => ({ ...section, images: {
                ...section.images, [key]: section.images[key]
                  ? { ...image, width: section.images[key].width, height: section.images[key].height }
                  : image,
              } }))} />}
          {mode === 'edit' && !selection && <div className="visual-empty">
            <span><MousePointer2 size={26} /></span><strong>هنوز المانی انتخاب نشده</strong>
            <p>برای ویرایش، روی متن یا تصویر موردنظر در پیش‌نمایش کلیک کنید.</p>
          </div>}
        </>}
      </aside>
      <div className="visual-stage" ref={stage}>
        <div className="visual-frame" style={{ width: width * scale, height: 660 }}>
          <div className="visual-address" dir="ltr">{localizePath(path, locale)} <span>· {width}px</span></div>
          <iframe ref={frame} src="/admin/visual-preview" title="پیش‌نمایش زندهٔ صفحه" onLoad={() => {
            if (connected) frame.current?.contentWindow?.postMessage({ type: 'joya-canvas-state', state: { path, locale, document, selection } }, location.origin);
          }} style={{ width, height: 622 / scale, transform: `scale(${scale})` }} />
        </div>
      </div>
      <nav className="visual-rail" aria-label="ابزارهای ویرایش">
        {([{ id: 'edit', label: 'ویرایش', icon: Pencil }, { id: 'media', label: 'رسانه', icon: Image },
          { id: 'history', label: 'تاریخچه', icon: Clock3 }] as const).map(({ id, label, icon: Icon }) =>
          <button type="button" key={id} title={label} aria-label={label} aria-pressed={mode === id} onClick={() => setMode(id)}><Icon size={20} /></button>)}
      </nav>
    </div>
    <dialog ref={confirm} className="visual-dialog" aria-labelledby="visual-confirm-heading">
      <Send size={25} aria-hidden="true" />
      <h3 id="visual-confirm-heading">{confirmation === 'publish' ? 'انتشار تغییرات وب‌سایت؟' : 'لغو تغییرات ذخیره‌نشده؟'}</h3>
      <p>{confirmation === 'publish' ? 'نسخهٔ فعلی این صفحه پس از تأیید برای بازدیدکنندگان قابل مشاهده می‌شود.' : 'صفحه به آخرین پیش‌نویس ذخیره‌شده برمی‌گردد.'}</p>
      <p className="visual-pill" dir="auto">{document.title}{confirmation === 'publish' && (dirty ? ' · شامل تغییرات ذخیره‌نشده' : ' · نسخهٔ ذخیره‌شده')}</p>
      <form method="dialog" className="flex flex-wrap justify-center gap-3">
        <button className="admin-button" value="back" autoFocus>بازگشت به ویرایش</button>
        <button className="admin-button visual-primary" value="confirm" onClick={() => {
          if (confirmation === 'publish') void update('publish');
          else { setDocument(saved); setMessage('آخرین پیش‌نویس بازگردانی شد.'); }
        }}>{confirmation === 'publish' ? 'تأیید و انتشار' : 'تأیید لغو'}</button>
      </form>
    </dialog>
  </section>;
}
