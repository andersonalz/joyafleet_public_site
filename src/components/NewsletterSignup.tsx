'use client';

import { useContext, useId, useRef, useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { visualField } from '../content/visual-binding';
import { LinkLocale } from './LinkLocale';
import type { ContentSection } from '../content/site-contract';
import { BLOG_LIST_COPY, NEWSLETTER_COPY, indexText } from '../content/index-copy';

const digestFields: Record<string, string> = {
  emailPlaceholder: 'digestEmailPlaceholder', subscribeAction: 'digestSubscribeAction', confirmation: 'newsletterFeedback',
};

export function NewsletterSignup({ section, digest = false }: { section?: ContentSection; digest?: boolean }) {
  const locale = useContext(LinkLocale);
  const fa = locale === 'fa';
  const id = useId();
  const inFlight = useRef(false);
  const [state, setState] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const copy = (key: string) => digest && digestFields[key]
    ? indexText(section, BLOG_LIST_COPY, digestFields[key])
    : indexText(section, NEWSLETTER_COPY, key, 'signup.');

  const binding = (key: string) => section && visualField(section.id, digestFields[key] && digest ? digestFields[key] : 'signup.' + key);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || state === 'success') return;
    const data = new FormData(event.currentTarget);
    inFlight.current = true;
    setState('pending');
    try {
      const response = await fetch('/api/newsletter-subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.get('email'), locale, consent: data.has('consent') }),
      });
      setState(response.ok ? 'success' : 'error');
    } catch {
      setState('error');
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form onSubmit={submit} className="relative z-10 w-full lg:w-auto" onChange={() => {
      if (state !== 'pending') setState('idle');
    }}>
      <fieldset disabled={state === 'pending'}>
        <label htmlFor={id} className="sr-only">{fa ? 'نشانی ایمیل' : copy('emailLabel')}</label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full sm:w-80">
            <Mail size={17} aria-hidden="true" className="absolute start-4 top-1/2 -translate-y-1/2 text-blue-200/70" />
            <input {...binding('emailPlaceholder')} id={id} name="email" type="email" required maxLength={254} autoComplete="email" placeholder={copy('emailPlaceholder')}
              className="w-full rounded-xl border border-[#1267E5]/30 bg-[#071B33]/80 px-5 py-3.5 ps-11 text-sm text-white placeholder-blue-200 focus:ring-2 focus:ring-[#39BFF8] focus:outline-none" />
          </div>
          <button {...binding('subscribeAction')} type="submit" disabled={state === 'success'} className="rounded-xl bg-[#C71326] px-8 py-3.5 text-sm font-bold text-white hover:bg-[#A40F20] focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60">
            {state === 'pending' ? (fa ? 'در حال ثبت…' : 'Submitting…') : copy('subscribeAction')}
          </button>
        </div>
        <label className="mt-3 flex max-w-md items-start gap-2 text-xs leading-relaxed text-blue-100">
          <input name="consent" type="checkbox" required className="mt-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300" />
          {fa ? 'مایلم خبرنامهٔ جویا فلیت را از طریق ایمیل دریافت کنم.' : 'I agree to receive the JoyaFleet newsletter by email.'}
        </label>
        {!digest && <p {...binding('privacyText')} className="mt-2 max-w-md text-[11px] leading-relaxed text-blue-100/70">{copy('privacyText')}</p>}
      </fieldset>
      {state === 'success' && <p {...binding('confirmation')} role="status" className="mt-3 text-xs font-semibold text-emerald-300">{copy('confirmation')}</p>}
      {state === 'error' && <p role="alert" className="mt-3 text-xs font-semibold text-rose-200">
        {fa ? 'درخواست ثبت نشد. دوباره تلاش کنید.' : 'Your request could not be saved. Please try again.'}
      </p>}
    </form>
  );
}
