import { visualField } from '../content/visual-binding';
import type { ReactNode } from 'react';
import { HeroBackground } from './HeroBackground';
import type { ContentDocument } from '../content/site-contract';
import { productText } from '../content/product-copy';

export function IndexPage({ document, fallback, listId, icon, children }: {
  document: ContentDocument;
  fallback: ContentDocument;
  listId: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const sections = new Map(document.sections.map((section) => [section.id, section]));
  const text = (key: string) => productText(sections.get('intro'), fallback, 'intro', key);
  const order = new Set([...sections.keys(), 'intro', listId]);
  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen pt-32 sm:pt-40 pb-24 relative isolate">
      <HeroBackground />
      <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
        {[...order].filter((id) => sections.get(id)?.visible !== false).map((id) => id === 'intro' ? (
          <section id={id} key={id} className="max-w-3xl mb-12 sm:mb-16 bg-white/88 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#002D70] text-white text-xs font-bold tracking-wider uppercase mb-6 shadow-sm border border-[#1267E5]/30">
              {icon}
              <span {...visualField("intro", 'eyebrow')}>{text('eyebrow')}</span>
            </div>
            <h1 {...visualField("intro", 'heading')} className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#10233F] tracking-tight mb-6 leading-tight">{text('heading')}</h1>
            <p {...visualField("intro", 'body')} className="text-base sm:text-xl text-gray-700 leading-relaxed">{text('body')}</p>
          </section>
        ) : id === listId ? <section id={id} key={id}>{children}</section> : null)}
      </div>
    </div>
  );
}
