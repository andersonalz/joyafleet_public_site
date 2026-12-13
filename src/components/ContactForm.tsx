"use client";

import { visualField } from '../content/visual-binding';
import type { ContentSection } from '../content/site-contract';
import { contactFormText, OPERATOR_TYPES, PRODUCT_INTERESTS, REQUEST_TYPES } from '../content/contact-form-copy';
import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import Link from './RouterLink';
import { CheckCircle2, Send, ShieldCheck } from 'lucide-react';

export type ContactIntent = 'demo' | 'trial' | 'customization' | 'general';
export type ContactModule = 'flight-scheduling' | 'operations-dispatch' | 'crew-management-ftl' | 'fleet-maintenance' | 'reporting-analytics' | 'integrations';

const inputClassName = 'w-full bg-white/90 border border-[#1267E5]/20 focus:border-[#1267E5] focus:ring-2 focus:ring-[#1267E5]/20 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none transition-all placeholder:text-gray-600';
const selectClassName = `${inputClassName} cursor-pointer`;

function Field({ htmlFor, label, required = false, children }: { htmlFor: string; label: string; required?: boolean; children: ReactNode }) {
  return <div><label {...visualField('contact', 'form.label.' + htmlFor)} htmlFor={htmlFor} className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 font-mono">{label}{required && <span className="text-[#0B549F]"> *</span>}</label>{children}</div>;
}

export function ContactForm({ initialIntent, initialModule, locale = 'en', copySection }: {
  initialIntent: ContactIntent;
  initialModule: ContactModule | '';
  locale?: 'en' | 'fa';
  copySection?: ContentSection;
}) {
  const copy = (key: string) => contactFormText(locale, copySection, key);
  const [formData, setFormData] = useState({ fullName: '', workEmail: '', company: '', role: '', operatorType: '', productInterest: initialModule, requestType: initialIntent, requirements: '' });
  const [previousInitialValues, setPreviousInitialValues] = useState({ initialIntent, initialModule });
  if (previousInitialValues.initialIntent !== initialIntent || previousInitialValues.initialModule !== initialModule) {
    setPreviousInitialValues({ initialIntent, initialModule });
    setFormData((previous) => ({ ...previous, requestType: initialIntent, productInterest: initialModule }));
  }
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  const requestId = useRef<string | null>(null);
  const submitting = useRef(false);
  const [submissionError, setSubmissionError] = useState('');
  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setSubmissionError('');
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch('/api/demo-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          requestId: requestId.current,
          name: formData.fullName,
          email: formData.workEmail,
          company: formData.company,
          role: formData.role,
          operatorType: formData.operatorType,
          module: formData.productInterest,
          intent: formData.requestType,
          message: formData.requirements,
        }),
      });
      if (!response.ok) throw new Error('Request failed');
      const { id } = await response.json();
      if (typeof id !== 'string') throw new Error('Missing ticket ID');
      setTicketId(id);
      setIsSubmitted(true);
      requestId.current = null;
    } catch {
      setSubmissionError(copy('submissionError'));
    } finally {
      submitting.current = false;
    }
  };

  if (locale === 'fa') {
    return (
      <div className="rounded-2xl bg-white p-7 shadow-sm">
        {isSubmitted ? (
          <div role="status" className="space-y-4">
            <h2 {...visualField("contact", 'form.' + ('heading'))} className="text-2xl font-bold">{copy('heading')}</h2>
            <p {...visualField("contact", 'form.' + ('body'))}>{copy('body')}<bdi>{ticketId}</bdi></p>
            <button {...visualField("contact", 'form.' + ('button'))} type="button" className="text-blue-700 underline" onClick={() => setIsSubmitted(false)}>{copy('button')}</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <Field htmlFor="fa-name" label={copy('label.fa-name')} required>
              <input id="fa-name" name="fullName" autoComplete="name" required maxLength={200} value={formData.fullName} onChange={handleChange} className={inputClassName} />
            </Field>
            <Field htmlFor="fa-email" label={copy('label.fa-email')} required>
              <input id="fa-email" name="workEmail" dir="ltr" type="email" autoComplete="email" required maxLength={254} value={formData.workEmail} onChange={handleChange} className={inputClassName} />
            </Field>
            <Field htmlFor="fa-company" label={copy('label.fa-company')} required>
              <input id="fa-company" name="company" autoComplete="organization" required maxLength={200} value={formData.company} onChange={handleChange} className={inputClassName} />
            </Field>
            <Field htmlFor="fa-role" label={copy('label.fa-role')}>
              <input id="fa-role" name="role" autoComplete="organization-title" maxLength={200} value={formData.role} onChange={handleChange} className={inputClassName} />
            </Field>
            <Field htmlFor="fa-operator" label={copy('label.fa-operator')} required>
              <select id="fa-operator" name="operatorType" required value={formData.operatorType} onChange={handleChange} className={selectClassName}>
                {OPERATOR_TYPES.map((value) => <option key={value} {...visualField("contact", 'form.' + ('operator.' + (value || 'default')))} value={value}>{copy('operator.' + (value || 'default'))}</option>)}
              </select>
            </Field>
            <Field htmlFor="fa-product" label={copy('label.fa-product')}>
              <select id="fa-product" name="productInterest" value={formData.productInterest} onChange={handleChange} className={selectClassName}>
                {PRODUCT_INTERESTS.map((value) => <option key={value} {...visualField("contact", 'form.' + ('product.' + (value || 'default')))} value={value}>{copy('product.' + (value || 'default'))}</option>)}
              </select>
            </Field>
            <Field htmlFor="fa-intent" label={copy('label.fa-intent')}>
              <select id="fa-intent" name="requestType" value={formData.requestType} onChange={handleChange} className={selectClassName}>
                {REQUEST_TYPES.map((value) => <option key={value} {...visualField("contact", 'form.' + ('intent.' + (value || 'default')))} value={value}>{copy('intent.' + (value || 'default'))}</option>)}
              </select>
            </Field>
            <Field htmlFor="fa-message" label={copy('label.fa-message')} required>
              <textarea id="fa-message" name="requirements" required maxLength={5000} rows={4} value={formData.requirements} onChange={handleChange} className={inputClassName} />
            </Field>
            <button {...visualField("contact", 'form.' + ('button2'))} type="submit" className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white">{copy('button2')}</button>
            {submissionError && <p role="alert" className="text-red-700">{submissionError}</p>}
          </form>
        )}
      </div>
    );
  }

  return <div className="lg:col-span-7 bg-white/90 backdrop-blur-xl p-6 sm:p-10 lg:p-12 rounded-[32px] border border-[#1267E5]/20 shadow-2xl relative overflow-hidden"><div className="absolute top-0 right-0 w-48 h-48 bg-radial-gradient from-[#1267E5]/10 to-transparent pointer-events-none rounded-full blur-2xl" />
    {isSubmitted ? <div className="py-12 sm:py-16 text-center space-y-6"><div className="w-20 h-20 rounded-2xl bg-[#1267E5]/10 border border-[#1267E5]/30 text-[#0B549F] flex items-center justify-center mx-auto shadow-lg shadow-[#1267E5]/10"><CheckCircle2 size={42} className="text-[#0B549F]" /></div><div><span className="text-[10px] font-mono font-bold tracking-widest text-[#0B549F] uppercase block mb-1"><span {...visualField('contact', 'form.' + 'label')}>{copy('label')}</span>{ticketId}</span><h3 {...visualField("contact", 'form.' + ('heading'))} className="text-2xl sm:text-3xl font-bold text-gray-950 tracking-tight">{copy('heading')}</h3></div><p className="text-sm sm:text-base text-gray-700 max-w-md mx-auto leading-relaxed"><span {...visualField('contact', 'form.' + 'body')}>{copy('body')}</span><span className="font-bold text-gray-950">{formData.fullName}</span><span {...visualField('contact', 'form.' + 'body2')}>{copy('body2')}</span><span className="font-bold text-gray-950">{formData.company || 'your airline'}</span><span {...visualField('contact', 'form.' + 'body3')}>{copy('body3')}</span></p><div className="bg-[#1267E5]/5 border border-[#1267E5]/15 rounded-2xl p-4 max-w-md mx-auto text-left font-mono text-xs text-gray-700 space-y-1.5"><div className="flex justify-between"><span {...visualField("contact", 'form.' + ('label2'))} className="text-gray-600">{copy('label2')}</span><span className="font-bold text-gray-900">{formData.workEmail}</span></div><div className="flex justify-between"><span {...visualField("contact", 'form.' + ('label3'))} className="text-gray-600">{copy('label3')}</span><span className="text-[#0B549F] font-semibold">{formData.productInterest || 'General Products'}</span></div><div className="flex justify-between"><span {...visualField("contact", 'form.' + ('label4'))} className="text-gray-600">{copy('label4')}</span><span className="text-gray-900">{formData.requestType}</span></div></div><div className="pt-4 flex flex-col sm:flex-row justify-center gap-4"><button {...visualField("contact", 'form.' + ('button'))} type="button" onClick={() => setIsSubmitted(false)} className="px-6 py-3 rounded-xl bg-white border border-[#1267E5]/30 text-gray-900 font-bold text-xs hover:bg-[#1267E5]/5 transition-all shadow-xs cursor-pointer">{copy('button')}</button><Link {...visualField("contact", 'form.' + ('link'))} to="/products" className="px-6 py-3 rounded-xl bg-[#1267E5] text-white font-bold text-xs hover:bg-[#0E54BD] transition-all shadow-lg shadow-[#1267E5]/25">{copy('link')}</Link></div></div> : <><div className="flex justify-between items-center mb-8 pb-4 border-b border-[#1267E5]/15"><div><span {...visualField("contact", 'form.' + ('label5'))} className="text-[10px] font-mono tracking-widest text-[#0B549F] block uppercase font-bold">{copy('label5')}</span><h2 {...visualField("contact", 'form.' + ('heading2'))} className="text-xl sm:text-2xl font-bold text-gray-950 tracking-tight">{copy('heading2')}</h2></div><div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px]"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /><span {...visualField("contact", 'form.' + ('label6'))}>{copy('label6')}</span></div></div><form onSubmit={handleSubmit} className="space-y-6"><div className="grid grid-cols-1 sm:grid-cols-2 gap-6"><Field htmlFor="full-name" label={copy('label.full-name')} required><input {...visualField("contact", 'form.' + ('placeholder.fullName'))} id="full-name" type="text" name="fullName" required autoComplete="name" placeholder={copy('placeholder.fullName')} value={formData.fullName} onChange={handleChange} className={inputClassName} /></Field><Field htmlFor="work-email" label={copy('label.work-email')} required><input {...visualField("contact", 'form.' + ('placeholder.workEmail'))} id="work-email" type="email" name="workEmail" required autoComplete="email" placeholder={copy('placeholder.workEmail')} value={formData.workEmail} onChange={handleChange} className={inputClassName} /></Field></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-6"><Field htmlFor="company" label={copy('label.company')} required><input {...visualField("contact", 'form.' + ('placeholder.company'))} id="company" type="text" name="company" required autoComplete="organization" placeholder={copy('placeholder.company')} value={formData.company} onChange={handleChange} className={inputClassName} /></Field><Field htmlFor="role" label={copy('label.role')}><input {...visualField("contact", 'form.' + ('placeholder.role'))} id="role" type="text" name="role" autoComplete="organization-title" placeholder={copy('placeholder.role')} value={formData.role} onChange={handleChange} className={inputClassName} /></Field></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-6"><Field htmlFor="operator-type" label={copy('label.operator-type')} required><select id="operator-type" name="operatorType" required value={formData.operatorType} onChange={handleChange} className={selectClassName}>{OPERATOR_TYPES.map((value) => <option key={value} {...visualField("contact", 'form.' + ('operator.' + (value || 'default')))} value={value}>{copy('operator.' + (value || 'default'))}</option>)}</select></Field><Field htmlFor="product-interest" label={copy('label.product-interest')}><select id="product-interest" name="productInterest" value={formData.productInterest} onChange={handleChange} className={selectClassName}>{PRODUCT_INTERESTS.map((value) => <option key={value} {...visualField("contact", 'form.' + ('product.' + (value || 'default')))} value={value}>{copy('product.' + (value || 'default'))}</option>)}</select></Field></div><Field htmlFor="request-type" label={copy('label.request-type')}><select id="request-type" name="requestType" value={formData.requestType} onChange={handleChange} className={selectClassName}>{REQUEST_TYPES.map((value) => <option key={value} {...visualField("contact", 'form.' + ('intent.' + (value || 'default')))} value={value}>{copy('intent.' + (value || 'default'))}</option>)}</select></Field><Field htmlFor="requirements" label={copy('label.requirements')} required><textarea {...visualField("contact", 'form.' + ('placeholder.requirements'))} id="requirements" name="requirements" required rows={4} value={formData.requirements} onChange={handleChange} placeholder={copy('placeholder.requirements')} className={inputClassName} /></Field>{formData.requestType === 'trial' && <div className="p-4 rounded-xl bg-[#1267E5]/10 border border-[#1267E5]/25 text-gray-800 text-xs font-medium flex items-start gap-2.5"><ShieldCheck size={16} className="text-[#0B549F] shrink-0 mt-0.5" /><span {...visualField("contact", 'form.' + ('label7'))}>{copy('label7')}</span></div>}<div className="pt-2"><button type="submit" className="w-full bg-[#C71326] hover:bg-[#A40F20] text-white font-bold py-4 rounded-xl text-sm sm:text-base transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#EE1C25]/25 cursor-pointer hover:shadow-xl focus-visible:ring-2 focus-visible:ring-[#EE1C25] focus-visible:ring-offset-2"><Send size={18} /><span {...visualField("contact", 'form.' + ('label8'))}>{copy('label8')}</span></button>{submissionError && <p role="alert" className="mt-3 text-sm text-red-700">{submissionError}</p>}<p {...visualField("contact", 'form.' + ('body4'))} id="submission-status" role="status" className="text-[11px] text-gray-600 mt-3 text-center font-mono">{copy('body4')}</p></div></form></>}</div>;
}
