import Link from 'next/link';
import { DocumentSections } from './DocumentSections';
import type { ContentDocument } from '../content/site-contract';

export function PersianRelease({ document, alternate, preview = false }: {
  document: ContentDocument;
  alternate?: string;
  preview?: boolean;
}) {
  const details = document.sections.find((section) => section.id === 'release-details' && section.visible)?.fields;
  const content = { ...document, sections: document.sections.filter((section) => section.id !== 'release-details') };
  return (
    <article lang="fa" dir="rtl" className={`mx-auto max-w-5xl px-5 pb-16 sm:px-8 ${preview ? 'pt-6' : 'pt-28 sm:pt-36'}`}>
      {!preview && <nav aria-label="ناوبری یادداشت انتشار" className="mb-6 flex gap-5">
        <Link href="/fa/updates" className="font-semibold text-blue-700 underline">همهٔ به‌روزرسانی‌ها</Link>
        {alternate && <Link href={alternate} hrefLang="en" lang="en" className="font-semibold text-blue-700 underline">English</Link>}
      </nav>}
      <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-slate-700">
        {typeof details?.version === 'string' && <bdi className="rounded-full bg-blue-100 px-3 py-1 font-bold text-blue-950">{details.version}</bdi>}
        {typeof details?.date === 'string' && <span>{details.date}</span>}
      </div>
      <DocumentSections document={content} preview={preview} lead={document.description} />
    </article>
  );
}
