'use client';

import { useId, useRef, useState } from 'react';
import type { ImageContent } from '../../../content/site-contract';

interface LibraryImage {
  id: string;
  originalName: string;
  src: string;
  width: number | null;
  height: number | null;
}

export function MediaPicker({ label, image, request, onChange, onUpload, disabled, browseOnly = false }: {
  label: string;
  image?: ImageContent;
  request: (path: string, method?: string, body?: object) => Promise<Response>;
  onChange: (image: ImageContent) => void;
  onUpload: (busy: boolean) => void;
  disabled?: boolean;
  browseOnly?: boolean;
}) {
  const [images, setImages] = useState<LibraryImage[] | null>(null);
  const [selectedId, setSelectedId] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [query, setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const field = 'admin-field';
  const button = 'admin-button';
  const selected = images?.find((asset) => asset.id === selectedId);

  function apply(asset: LibraryImage) {
    if (!asset.width || !asset.height || !asset.src.startsWith('/media/')) {
      setMessage('ابعاد یا مسیر تصویر در دسترس نیست.');
      return;
    }
    if (!browseOnly) onChange({ src: asset.src, width: asset.width, height: asset.height, alt: image?.alt ?? '' });
    setMessage(browseOnly ? 'تصویر در کتابخانه ذخیره شد.' : 'تصویر به پیش‌نویس اضافه شد.');
  }

  async function loadLibrary() {
    setLoading(true);
    setMessage('');
    try {
      const result = await request('media');
      if (!result.ok) throw new Error();
      const list = await result.json() as LibraryImage[];
      setImages(list.filter(({ width, height }) => width && height));
    } catch {
      setMessage('کتابخانهٔ تصاویر دریافت نشد.');
    } finally {
      setLoading(false);
    }
  }

  async function upload(file?: File) {
    if (!file) return;
    setMessage('');
    onUpload(true);
    try {
      const body = new FormData();
      body.set('image', file);
      const result = await request('media', 'POST', body);
      if (!result.ok) throw new Error();
      const asset = await result.json() as LibraryImage;
      apply(asset);
      setImages((current) => current && [asset, ...current]);
    } catch {
      setMessage('بارگذاری انجام نشد. یک فایل تصویر معتبر انتخاب کنید.');
    } finally {
      onUpload(false);
    }
  }

  const uploadInput = <input className="sr-only" type="file" disabled={disabled}
    accept="image/png,image/jpeg,image/webp,image/avif,image/gif" onChange={event => {
      const file = event.target.files?.[0];
      event.target.value = '';
      void upload(file);
    }} />;
  return (
    <div className="space-y-2">
      <label className="admin-button visual-upload">{label}
        {uploadInput}
      </label>
      <div className="flex flex-wrap gap-2">
        <button className={button} type="button" disabled={disabled} onClick={() => {
          setQuery(''); setSelectedId(''); dialog.current?.showModal(); void loadLibrary();
        }}>
          {browseOnly ? 'باز کردن کتابخانهٔ رسانه' : 'انتخاب از کتابخانهٔ تصاویر'}
        </button>
      </div>
      <dialog ref={dialog} className="visual-dialog visual-library" aria-labelledby={titleId}>
        <h3 id={titleId}>کتابخانهٔ رسانه</h3>
        <label className="admin-button visual-upload">بارگذاری تصویر {uploadInput}</label>
        <label>جست‌وجوی تصاویر<input className={field} value={query} onChange={event => setQuery(event.target.value)} /></label>
        {loading && <p role="status">در حال بارگیری تصاویر…</p>}
        {!loading && images?.filter(asset => asset.originalName.toLowerCase().includes(query.toLowerCase())).length === 0 &&
          <p>تصویری یافت نشد.</p>}
        <div className="visual-media-grid">
          {images?.filter(asset => asset.originalName.toLowerCase().includes(query.toLowerCase())).map(asset =>
            <button type="button" key={asset.id} aria-pressed={selectedId === asset.id} onClick={() => setSelectedId(asset.id)}>
              <img src={asset.src} alt="" width={asset.width ?? 1} height={asset.height ?? 1} loading="lazy" />
              <bdi>{asset.originalName}</bdi><small dir="ltr">{asset.width} × {asset.height}</small>
            </button>)}
        </div>
        {message && <p role="status">{message}</p>}
        <div className="flex flex-wrap gap-3">
          <button type="button" className={button} onClick={() => dialog.current?.close()}>بستن</button>
          {!browseOnly && <button type="button" className={button + ' visual-primary'} disabled={disabled || !selected}
            onClick={() => { if (selected) { apply(selected); dialog.current?.close(); } }}>تأیید و جایگزینی</button>}
        </div>
      </dialog>
      {image && <label className="block">متن جایگزین
        <input dir="auto" className={field} value={image.alt} disabled={disabled}
          onChange={(event) => onChange({ ...image, alt: event.target.value })} />
      </label>}
      {message && <p role="status">{message}</p>}
    </div>
  );
}
