'use client';
import { RevisionHistory } from './revisions';
import { MediaPicker } from './media-picker';

import { useEffect, useState } from 'react';
import { ManagedNavigation } from '../../../components/ManagedNavigation';
import { COMPANY_FIELDS, companySection } from '../../../content/company-profile';
import { DEFAULT_NAVIGATION, navigationBrand } from '../../../content/navigation';
import type { ContentDocument, ContentLocale, MenuItem } from '../../../content/site-contract';

interface MenuTranslation {
  id: string;
  entry: { kind: string };
  draft: ContentDocument;
  draftVersion: number;
  publishedRevisionId: string | null;
}

type AdminRequest = (path: string, method?: string, body?: object) => Promise<Response>;
const input = 'admin-field';
const button = 'admin-button';

function MenuItems({ items, change, depth = 0 }: { items: MenuItem[]; change: (items: MenuItem[]) => void; depth?: number }) {
  function update(id: string, patch: Partial<MenuItem>) {
    change(items.map((item) => item.id === id ? { ...item, ...patch } : item));
  }

  function move(from: number, to: number) {
    const reordered = [...items];
    const [item] = reordered.splice(from, 1);
    reordered.splice(to, 0, item);
    change(reordered);
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.id} className="admin-editor-card space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <label>عنوان<input dir="auto" className={input} value={item.label} maxLength={200} required
              onChange={(event) => update(item.id, { label: event.target.value })} /></label>
            <label>لینک<input dir="ltr" className={input} value={item.href} maxLength={2048} required
              onChange={(event) => update(item.id, { href: event.target.value })} /></label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={button} disabled={index === 0} onClick={() => move(index, index - 1)}>بالا</button>
            <button type="button" className={button} disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>پایین</button>
            <button type="button" className={button + " admin-danger"} onClick={() => change(items.filter(({ id }) => id !== item.id))}>حذف آیتم</button>
          </div>
          {depth < 3 && <MenuItems items={item.children ?? []} depth={depth + 1}
            change={(children) => update(item.id, { children })} />}
        </div>
      ))}
      <button type="button" className={button} disabled={items.length >= 100}
        onClick={() => change([...items, { id: crypto.randomUUID(), label: '', href: '/' }])}>
        {depth === 0 ? 'افزودن آیتم' : 'افزودن زیرمنو'}
      </button>
    </div>
  );
}

export function NavigationEditor({ request }: { request: AdminRequest }) {
  const [locale, setLocale] = useState<ContentLocale>('fa');
  const [items, setItems] = useState<MenuItem[]>(DEFAULT_NAVIGATION.fa);
  const [brand, setBrand] = useState(() => navigationBrand('fa'));
  const [company, setCompany] = useState(() => companySection());
  const [record, setRecord] = useState<MenuTranslation | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    void request(`content?locale=${locale}`).then(async (response) => {
      if (!response.ok) throw new Error();
      const entries = await response.json() as MenuTranslation[];
      if (!active) return;
      const current = entries.find(({ entry }) => entry.kind === 'menu') ?? null;
      setItems(current?.draft.navigation ?? DEFAULT_NAVIGATION[locale]);
      setBrand(navigationBrand(locale, current?.draft));
      setCompany(companySection(current?.draft));
      setRecord(current);
      setReady(true);
    }).catch(() => { if (active) setError('منو دریافت نشد.'); });
    return () => { active = false; };
  }, [locale, request]);

  async function send(path: string, method: string, body?: object) {
    const response = await request(path, method, body);
    if (response.status === 401) throw new Error('نشست منقضی شده است. دوباره وارد شوید.');
    if (response.status === 409) throw new Error('منو هم‌زمان تغییر کرده است. صفحه را تازه‌سازی کنید.');
    if (!response.ok) throw new Error('عملیات انجام نشد. عنوان و لینک آیتم‌ها را بررسی کنید.');
    return response.json();
  }

  async function save(publish: boolean) {
    setBusy(true);
    setMessage('');
    setError('');
    try {
      const title = locale === 'fa' ? 'منوی اصلی' : 'Main navigation';
      const document: ContentDocument = { title, description: '', sections: [...(record?.draft.sections ?? []).filter(({ id }) => id !== brand.id && id !== company.id), brand, company], navigation: items };
      let updated = record;
      if (!updated) {
        const created = await send('content', 'POST', { kind: 'menu', path: '/navigation', locale, document });
        updated = { ...created, entry: { kind: 'menu' } } as MenuTranslation;
      } else if (JSON.stringify(updated.draft) !== JSON.stringify(document)) {
        const result = await send(`content/${updated.id}/draft`, 'PUT', { version: updated.draftVersion, document });
        updated = { ...updated, draft: document, draftVersion: result.version };
      }
      setRecord(updated);
      if (publish) {
        const revision = await send(`content/${updated.id}/publish`, 'POST', { version: updated.draftVersion });
        setRecord({ ...updated, publishedRevisionId: revision.id });
      }
      setMessage(publish ? 'منو منتشر شد.' : 'پیش‌نویس منو ذخیره شد.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'عملیات انجام نشد.');
    } finally {
      setBusy(false);
    }
  }

  async function unpublish() {
    if (!record) return;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await send(`content/${record.id}/publication`, 'DELETE');
      setRecord({ ...record, publishedRevisionId: null });
      setMessage('انتشار منو لغو شد و منوی پیش‌فرض نمایش داده می‌شود.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'لغو انتشار انجام نشد.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-panel space-y-5" aria-labelledby="menu-heading">
      <h2 id="menu-heading" className="admin-heading">مدیریت منو و اطلاعات شرکت</h2>
      <label className="block max-w-xs">زبان منو
        <select className={input} disabled={busy} value={locale} onChange={(event) => {
          setReady(false);
          setMessage('');
          setError('');
          setLocale(event.target.value as ContentLocale);
        }}><option value="fa">فارسی</option><option value="en">English</option></select>
      </label>
      {message && <p role="status">{message}</p>}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {ready && <>
        <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          void save((event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'publish');
        }}>
          <fieldset disabled={busy} className="space-y-4">
            <section className="admin-editor-card space-y-3" aria-labelledby="brand-heading">
              <h3 id="brand-heading" className="font-semibold">نام و نشان سایت</h3>
              <label className="block">نام سایت
                <input dir="auto" className={input} value={String(brand.fields.label ?? '')} maxLength={120}
                  onChange={(event) => setBrand({ ...brand, fields: { ...brand.fields, label: event.target.value } })} />
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={brand.visible} onChange={(event) => setBrand({ ...brand, visible: event.target.checked })} />
                نمایش نام و نشان
              </label>
              <MediaPicker key={locale} label="تصویر نشان سایت" image={brand.images.logo} request={request}
                onUpload={setBusy} disabled={busy}
                onChange={(logo) => setBrand((current) => ({ ...current, images: { ...current.images, logo } }))} />
            </section>
            <MenuItems items={items} change={setItems} />
            <section className="admin-editor-card space-y-3" aria-labelledby="company-heading">
              <h3 id="company-heading" className="font-semibold">اطلاعات رسمی شرکت</h3>
              <p className="admin-muted text-sm">نسخهٔ منتشرشده در درباره ما، تماس و فوتر همین زبان نمایش داده می‌شود.</p>
              {Object.entries(COMPANY_FIELDS).map(([field, label]) => (
                <label key={field} className="block">{label}
                  <input className={input} dir={field === 'email' || field === 'phone' ? 'ltr' : 'auto'}
                    type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                    maxLength={field === 'address' || field === 'officeRelationship' ? 1000 : 254}
                    value={String(company.fields[field] ?? '')}
                    onChange={(event) => {
                      const value = event.target.value;
                      setCompany(current => ({ ...current, visible: false, fields: { ...current.fields, [field]: value } }));
                    }} />
                </label>
              ))}
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={company.visible}
                  onChange={(event) => {
                    const visible = event.target.checked;
                    setCompany(current => ({ ...current, visible }));
                  }} />
                اطلاعات این زبان برای انتشار تأیید شده است
              </label>
            </section>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <button className={button} type="submit" value="save" disabled={busy}>ذخیرهٔ پیش‌نویس</button>
            <button className={button + " admin-primary"} type="submit" value="publish" disabled={busy}>انتشار منو و اطلاعات شرکت</button>
            {record?.publishedRevisionId && <button className={button + " admin-danger"} type="button" disabled={busy} onClick={() => void unpublish()}>لغو انتشار</button>}
          </div>
        </form>
        {record && <RevisionHistory key={record.id} id={record.id} publishedId={record.publishedRevisionId}
          request={request} disabled={busy} onRestore={(previous) => {
            setItems(previous.navigation ?? DEFAULT_NAVIGATION[locale]);
            setBrand(navigationBrand(locale, previous));
            setCompany(companySection(previous));
          }} />}
        <ManagedNavigation locale={locale} items={items} brand={brand} preview />
      </>}
    </section>
  );
}
