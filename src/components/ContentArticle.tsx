import Link from 'next/link';
import { ArticleAuthorProfile } from './ArticleAuthorProfile';
import { publicArticleAuthor } from '../content/article-author';
import type { ContentDocument, ContentLocale } from '../content/site-contract';
import { localizePath } from '../lib/locales';

export function ContentArticle({ document, locale, alternate }: {
  document: ContentDocument;
  locale: ContentLocale;
  alternate?: string;
}) {
  const persian = locale === 'fa';
  const otherLocale = persian ? 'en' : 'fa';
  const details = document.sections.find(({ id, visible }) => id === 'article-details' && visible)?.fields;
  const info = [details?.date, details?.readTime]
    .filter((value): value is string => typeof value === 'string' && value.trim() !== '');
  return (
    <article lang={locale} dir={persian ? 'rtl' : 'ltr'} className={`mx-auto max-w-5xl px-5 pb-20 text-slate-950 ${persian ? 'pt-28 sm:pt-36' : 'pt-24'}`}>
      <div className="mb-6 flex flex-wrap gap-5">
        <Link href={localizePath('/blog', locale)} className="font-semibold text-blue-800 underline">
          {persian ? 'بازگشت به بلاگ' : 'Back to articles'}
        </Link>
        {alternate && <Link href={alternate} hrefLang={otherLocale} lang={otherLocale} className="font-semibold text-blue-800 underline">
          {persian ? 'English' : 'فارسی'}
        </Link>}
      </div>
      <header className="rounded-t-3xl bg-gradient-to-br from-[#071B33] via-[#002D70] to-[#0A2540] p-8 text-white md:p-12">
        {typeof details?.category === 'string' && <p className="mb-3 text-sm font-semibold text-sky-200">{details.category}</p>}
        <h1 className="text-3xl font-bold md:text-5xl">{document.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-blue-50">{document.description}</p>
        <div className="mt-6"><ArticleAuthorProfile author={publicArticleAuthor(locale, document)} locale={locale} /></div>
        {info.length > 0 && <p className="mt-5 text-sm text-sky-100">{info.join(' · ')}</p>}
      </header>
      <div className="space-y-8 rounded-b-3xl border border-slate-200 bg-white p-8 md:p-12">
        {document.sections.filter((section) => section.visible && section.id !== 'article-details').map((section) => (
          <section id={section.id} key={section.id} className="space-y-4">
            {typeof section.fields.executiveSummary === 'string' && section.fields.executiveSummary.trim() && (
              <aside className="rounded-xl bg-blue-50 p-5">
                <h2 className="mb-2 text-lg font-bold">{persian ? 'خلاصهٔ مدیریتی' : 'Executive summary'}</h2>
                <p className="leading-loose">{section.fields.executiveSummary}</p>
              </aside>
            )}
            {typeof section.fields.heading === 'string' && <h2 className="text-2xl font-bold">{section.fields.heading}</h2>}
            {section.id === 'article-takeaways' && <h2 className="text-xl font-bold">{persian ? 'نکته‌های کلیدی' : 'Key takeaways'}</h2>}
            {section.id !== 'article-takeaways' && typeof section.fields.body === 'string' && <p className="whitespace-pre-line leading-loose">{section.fields.body}</p>}
            {typeof section.fields.quote === 'string' && section.fields.quote.trim() && (
              <blockquote className="border-s-4 border-blue-700 ps-4 leading-loose">{section.fields.quote}</blockquote>
            )}
            {(() => {
              const value = section.id === 'article-takeaways' ? section.fields.body : section.fields.bulletPoints;
              if (typeof value !== 'string' || !value.trim()) return null;
              return <ul className="list-disc space-y-2 ps-6 leading-relaxed">
                {value.split('\n').map((line) => line.trim()).filter(Boolean).map((line, index) => <li key={index}>{line}</li>)}
              </ul>;
            })()}
            {Object.entries(section.images).map(([key, image]) => (
              <img key={key} src={image.src} alt={image.alt} width={image.width} height={image.height}
                loading="lazy" decoding="async" className="h-auto max-w-full rounded-xl" />
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
