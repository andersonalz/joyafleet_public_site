'use client';

import { useState } from 'react';
import type { ContentDocument } from '../../../content/site-contract';

interface Revision {
  id: string;
  version: number;
  document: ContentDocument;
  createdAt: string;
}

export function RevisionHistory({ id, publishedId, request, onRestore, disabled }: {
  id: string;
  publishedId: string | null;
  request: (path: string) => Promise<Response>;
  onRestore: (document: ContentDocument) => void;
  disabled?: boolean;
}) {
  const [revisions, setRevisions] = useState<Revision[] | null>(null);
  const [selectedId, setSelectedId] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const selected = revisions?.find((revision) => revision.id === selectedId);

  async function load() {
    setBusy(true);
    setFeedback('');
    try {
      const response = await request(`content/${id}/revisions`);
      if (!response.ok) throw new Error();
      const result = await response.json() as Revision[];
      setRevisions(result);
      setSelectedId((previous) => result.some(({ id }) => id === previous) ? previous : result[0]?.id ?? '');
    } catch {
      setFeedback('دریافت تاریخچه انجام نشد.');
    } finally {
      setBusy(false);
    }
  }

  const button = 'admin-button';
  return (
    <div className="admin-editor-card space-y-3">
      <button type="button" className={button} disabled={disabled || busy} onClick={() => void load()}>
        {revisions ? 'تازه‌سازی تاریخچه' : 'تاریخچهٔ انتشار'}
      </button>
      {revisions?.length === 0 && <p>هنوز نسخه‌ای منتشر نشده است.</p>}
      {!!revisions?.length && <div className="flex flex-wrap items-end gap-3">
        <label className="grid gap-1">
          نسخهٔ منتشرشده
          <select className="admin-field" value={selectedId} disabled={disabled || busy}
            onChange={(event) => { setSelectedId(event.target.value); setFeedback(''); }}>
            {revisions.map((revision) => <option key={revision.id} value={revision.id}>
              نسخه {revision.version}، {new Date(revision.createdAt).toLocaleString('fa-IR')}
              {revision.id === publishedId ? ' (نسخهٔ عمومی فعلی)' : ''}
            </option>)}
          </select>
        </label>
        <button type="button" className={button} disabled={disabled || busy || !selected} onClick={() => {
          if (!selected) return;
          onRestore(structuredClone(selected.document));
          setFeedback('نسخه در ویرایشگر باز شد. برای ثبت، پیش‌نویس را ذخیره یا منتشر کنید.');
        }}>بازکردن در ویرایشگر</button>
      </div>}
      {feedback && <p role="status">{feedback}</p>}
    </div>
  );
}
