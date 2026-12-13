import Image from 'next/image';
import Link from 'next/link';
import { visualField } from '../content/visual-binding';
import type { ContentDocument } from '../content/site-contract';
import { isProductSlug } from '../lib/products';

export function DocumentSections({ document, path, preview = false, lead }: {
  document: ContentDocument;
  path?: string;
  preview?: boolean;
  lead?: string;
}) {
  const slug = path?.startsWith('/products/') ? path.slice('/products/'.length) : '';
  const demoUrl = isProductSlug(slug) ? `/fa/contact?intent=demo&module=${slug}` : '/fa/contact?intent=demo';
  const button = 'mt-7 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#EE1C25] px-7 font-bold text-white shadow-lg shadow-[#EE1C25]/25 hover:bg-[#D4151D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EE1C25]';
  const sections = document.sections.filter((section) => section.visible);
  const home = path === '/';
  const action = (label: unknown) => typeof label === 'string' && (preview
    ? <span {...visualField('demo', 'actionLabel')} className={button}>{label}</span>
    : <Link {...visualField('demo', 'actionLabel')} href={demoUrl} className={button}>{label}</Link>);
  return <>
    {!home && <h1 {...visualField('$document', 'title')} className="mb-10 max-w-4xl text-3xl leading-tight font-bold text-[#10233F] sm:text-4xl md:text-5xl">{document.title}</h1>}
    {lead && <p className="mb-8 text-lg leading-9 text-slate-800">{lead}</p>}
    {sections.map((section) => {
      const callToAction = home && section.id === 'demo';
      return (
      <section key={section.id} id={section.id} className={home
        ? 'relative isolate mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24'
        : 'mb-8 rounded-2xl border border-[#DCE8F5] bg-white p-7 shadow-sm sm:p-9'}>
        <div className={callToAction
          ? 'aviation-cta-bg rounded-3xl border border-[#1267E5]/30 p-8 text-center text-white shadow-2xl sm:p-16'
          : home ? 'mx-auto max-w-3xl text-center text-[#10233F]' : 'text-[#10233F]'}>
        {typeof section.fields.heading === 'string' && <h2 {...visualField(section.id, 'heading')} className={home
          ? 'mb-6 text-3xl leading-tight font-bold sm:text-4xl md:text-5xl'
          : 'mb-4 text-2xl leading-tight font-bold sm:text-3xl'}>{section.fields.heading}</h2>}
        {typeof section.fields.body === 'string' && <p {...visualField(section.id, 'body')} className={`whitespace-pre-line text-base leading-8 sm:text-lg sm:leading-9 ${callToAction ? 'text-[#D7E5F3]' : 'text-[#52667F]'}`}>{section.fields.body}</p>}
        {typeof section.fields.bulletPoints === 'string' && section.fields.bulletPoints.trim() && (
          <ul {...visualField(section.id, 'bulletPoints')} className="mt-4 list-disc space-y-2 ps-6 leading-relaxed">
            {section.fields.bulletPoints.split('\n').map((line) => line.trim()).filter(Boolean)
              .map((line, index) => <li key={index}>{line}</li>)}
          </ul>
        )}
        {Object.entries(section.images).map(([key, image]) => image.src.startsWith('/') && !image.src.startsWith('//') ? (
          <Image key={key} {...visualField(section.id, key)} src={image.src} alt={image.alt} width={image.width} height={image.height}
            sizes="(min-width: 1280px) 1176px, calc(100vw - 104px)" loading="lazy"
            className="mt-6 h-auto w-full max-w-full rounded-xl" />
        ) : (
          <img key={key} {...visualField(section.id, key)} src={image.src} alt={image.alt} width={image.width} height={image.height}
            loading="lazy" decoding="async" className="mt-6 h-auto max-w-full rounded-xl" />
        ))}
        {section.id === 'demo' && action(section.fields.actionLabel)}
        </div>
      </section>
      );
    })}
  </>;
}
