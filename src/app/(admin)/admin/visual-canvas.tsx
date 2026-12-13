'use client';

import { useEffect, useRef, useState } from 'react';
import type { ContentDocument, ContentLocale } from '../../../content/site-contract';
import { CanvasContent } from './canvas-content';
import { PersianLinks } from '../../../components/LinkLocale';
import { Navbar } from '../../../components/Navbar';

export type Selection = { section: string; key: string; kind: 'text' | 'image'; tag: string };
export type CanvasState = { path: string; locale: ContentLocale; document: ContentDocument; selection: Selection | null };

export function VisualCanvas() {
  const [state, setState] = useState<CanvasState>();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.parent === window) return;
    let active = true;
    function receive(event: MessageEvent) {
      if (event.origin === location.origin && event.source === window.parent && event.data?.type === 'joya-canvas-state') {
        setState(event.data.state);
      }
    }
    void fetch('/api/admin/content?locale=fa', { cache: 'no-store' }).then(response => {
      if (!active || !response.ok) return;
      window.addEventListener('message', receive);
      window.parent.postMessage({ type: 'joya-canvas-ready' }, location.origin);
    }).catch(() => undefined);
    return () => { active = false; window.removeEventListener('message', receive); };
  }, []);

  useEffect(() => {
    if (!state || !root.current) return;
    const container = root.current;
    const { document, selection } = state;
    const marked = new WeakMap<Element, Selection>();
    function index() {
      for (const element of container.querySelectorAll<HTMLElement>('[data-visual-field], [data-visual-state]')) {
        const owner = element.dataset.visualSectionId;
        const key = element.dataset.visualField;
        const section = document.sections.find(item => item.id === owner);
        const img = element instanceof HTMLImageElement || element.dataset.visualKind === 'image';
        const documentField = owner === '$document' && (key === 'title' || key === 'description') && !img;
        const sectionField = section && key && (img
          ? Object.hasOwn(section.images, key) || typeof section.fields[key + '.alt'] === 'string'
          : typeof section.fields[key] === 'string');
        const binding = owner && key && (documentField || sectionField) ? { section: owner, key } : undefined;
        if (!binding) { delete element.dataset.visualState; marked.delete(element); continue; }
        marked.set(element, { ...binding, kind: img ? 'image' : 'text', tag: element.tagName });
        element.dataset.visualState = selection?.section === binding.section && selection.key === binding.key && selection.kind === (img ? 'image' : 'text') ? 'selected' : 'editable';
      }
    }
    index();
    const observer = new MutationObserver(index);
    observer.observe(container, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['data-visual-field', 'data-visual-section-id', 'data-visual-kind'] });
    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest('[data-visual-state]');
      const hero = event.target.closest('#hero');
      const background = hero?.querySelector('img[data-visual-field="background"]');
      const selected = target ? marked.get(target) : background && !event.target.closest('a,button,input') ? marked.get(background) : undefined;
      const toggle = event.target.closest('button[role=tab],button[aria-pressed],button[aria-expanded]');
      if ((selected && !toggle) || event.target.closest('a')) { event.preventDefault(); event.stopPropagation(); }
      if (selected) window.parent.postMessage({ type: 'joya-canvas-select', selection: selected }, location.origin);
    }
    function preventSubmit(event: SubmitEvent) {
      event.preventDefault();
      event.stopPropagation();
    }
    container.addEventListener('submit', preventSubmit, true);
    container.addEventListener('click', click, true);
    return () => {
      observer.disconnect();
      container.removeEventListener('click', click, true);
      container.removeEventListener('submit', preventSubmit, true);
      for (const element of container.querySelectorAll<HTMLElement>('[data-visual-state]')) delete element.dataset.visualState;
    };
  }, [state]);

  if (!state) return <p className="p-6">در انتظار پیش‌نمایش ویرایشگر…</p>;
  return <div lang={state.locale} dir={state.locale === 'fa' ? 'rtl' : 'ltr'}>
    <div inert>{state.locale === 'fa' ? <PersianLinks><Navbar locale="fa" /></PersianLinks> : <Navbar />}</div>
    <main ref={root} className="visual-canvas">
      <CanvasContent key={state.locale + state.path} path={state.path} locale={state.locale} document={state.document} />
    </main>
  </div>;
}
