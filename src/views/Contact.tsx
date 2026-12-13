import { CompanyDetails } from '../components/CompanyDetails';
import type { CompanyProfile } from '../content/company-profile';
import { visualField, visualMember } from '../content/visual-binding';
import { Fragment } from 'react';
import { CONTACT_CONTENT, contactFormSection } from '../content/contact';
import { productText } from '../content/product-copy';
import { editableCopy } from '../content/editable-copy';
import type { ContentDocument, ContentLocale } from '../content/site-contract';
import Link from '../components/RouterLink';
import { ArrowRight, Check, Clock, FileText, Headphones, MapPin, Radio } from 'lucide-react';
import { ContactForm, type ContactIntent, type ContactModule } from '../components/ContactForm';
import { NewsletterSignup } from '../components/NewsletterSignup';

const SCOPE_ITEMS = [
  { title: 'Trial Access Qualification', description: 'Trial access is subject to operational review, scope specification and environment readiness.' },
  { title: 'Data Migration & Legacy Imports', description: 'Historical schedule, crew and fleet records migration is validated during onboarding assessment.' },
  { title: 'Dedicated Support & SLA', description: 'Direct support from our engineering and aviation operations dispatch leads.' },
  { title: 'Regulatory & Authority Scoping', description: 'Assessment of CAO IRI workflows, FTL compliance sets, and regional operational requirements.' }
];

export default function Contact({ initialIntent, initialModule, document = CONTACT_CONTENT, preview = false, locale = 'en', company }: { initialIntent: ContactIntent; initialModule: ContactModule | ''; document?: ContentDocument; preview?: boolean; locale?: ContentLocale; company?: CompanyProfile }) {
  const sections = new Map(document.sections.map((section) => [section.id, section]));
  const text = (id: string, key: string) => productText(sections.get(id), CONTACT_CONTENT, id, key);
  const scope = editableCopy(SCOPE_ITEMS, 'scope', sections.get('contact'));
  const blocks = {
    contact: (<section id="contact" className="pt-24 sm:pt-28 pb-24 sm:pb-32 relative isolate overflow-hidden w-full"><div className="px-5 sm:px-8 max-w-7xl mx-auto w-full"><div className="mb-8 sm:mb-10"><h1 {...visualField('contact', 'heading')} className="text-4xl sm:text-5xl font-bold text-[#10233F] tracking-tight">{text('contact', 'heading')}</h1></div><div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <ContactForm locale={locale} initialIntent={initialIntent} initialModule={initialModule} copySection={contactFormSection(sections.get('contact'))} />
      <div className="lg:col-span-5 space-y-6"><CompanyDetails profile={company} locale={locale} /><div className="bg-white/90 backdrop-blur-xl p-6 sm:p-8 rounded-[32px] border border-[#1267E5]/20 shadow-xl"><span {...visualField('contact', 'label')} className="text-[10px] font-mono tracking-widest text-[#0B549F] block uppercase font-bold mb-1">{text('contact', 'label')}</span><h3 {...visualField('contact', 'subheading')} className="text-xl sm:text-2xl font-bold text-gray-950 tracking-tight mb-3">{text('contact', 'subheading')}</h3><p {...visualField('contact', 'body')} className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">{text('contact', 'body')}</p><div className="space-y-4">{scope.map((item, index) => <div key={index} className="border-s-4 border-[#1267E5] bg-white/80 backdrop-blur-md p-4 rounded-e-xl border-y border-e border-[#1267E5]/15 shadow-xs"><h4 {...visualMember(item, "title")} className="font-bold text-gray-950 text-xs sm:text-sm mb-1 flex items-center gap-2"><Check size={14} className="text-[#0B549F]" />{item.title}</h4><p {...visualMember(item, "description")} className="text-xs text-gray-600 leading-relaxed">{item.description}</p></div>)}</div></div>
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#071B33] to-[#040E1A] p-6 sm:p-8 text-white border border-[#1267E5]/30 shadow-2xl"><div className="absolute top-0 right-0 w-40 h-40 bg-radial-gradient from-[#1267E5]/20 to-transparent pointer-events-none rounded-full" /><div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-lg bg-[#1267E5]/20 border border-[#1267E5]/40 flex items-center justify-center text-[#39BFF8]"><Radio size={16} /></div><div><span {...visualField('contact', 'label2')} className="text-[9px] font-mono tracking-widest text-[#39BFF8] block uppercase font-bold">{text('contact', 'label2')}</span><h4 {...visualField('contact', 'cardTitle')} className="text-sm font-bold text-white font-mono">{text('contact', 'cardTitle')}</h4></div></div><p {...visualField('contact', 'body2')} className="text-xs text-gray-300 leading-relaxed mb-6 font-medium">{text('contact', 'body2')}</p><div className="space-y-3 text-xs font-mono border-t border-white/10 pt-4 text-gray-300"><div className="flex items-center gap-2.5"><MapPin size={14} className="text-[#39BFF8]" /><span {...visualField('contact', 'label3')}>{text('contact', 'label3')}</span></div><div className="flex items-center gap-2.5"><Clock size={14} className="text-[#39BFF8]" /><span {...visualField('contact', 'label4')}>{text('contact', 'label4')}</span></div><div className="flex items-center gap-2.5"><Headphones size={14} className="text-[#39BFF8]" /><span {...visualField('contact', 'label5')}>{text('contact', 'label5')}</span></div></div></div>
        <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-[#1267E5]/20 shadow-sm flex justify-between items-center"><div className="flex items-center gap-3"><FileText size={18} className="text-[#0B549F]" /><div><h4 {...visualField('contact', 'cardTitle2')} className="text-xs font-bold text-gray-950">{text('contact', 'cardTitle2')}</h4><p {...visualField('contact', 'body3')} className="text-[11px] text-gray-600">{text('contact', 'body3')}</p></div></div><Link to="/products" className="text-xs font-bold text-[#0B549F] hover:text-[#0E54BD] flex items-center gap-1 font-mono uppercase tracking-wider"><span {...visualField('contact', 'label6')}>{text('contact', 'label6')}</span><ArrowRight size={12} className="rtl:rotate-180" /></Link></div>
      </div>
    </div></div></section>),
    newsletter: (<section id="newsletter" aria-labelledby="newsletter-heading" className="pb-24 sm:pb-32 relative isolate w-full"><div className="px-5 sm:px-8 max-w-7xl mx-auto w-full"><div className="bg-gradient-to-br from-[#071B33] via-[#002D70] to-[#0A2540] text-white rounded-[36px] p-8 sm:p-14 border border-[#1267E5]/30 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden"><div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#1267E5]/20 rounded-full blur-3xl pointer-events-none" /><div className="absolute -left-20 -top-20 w-80 h-80 bg-[#EE1C25]/15 rounded-full blur-3xl pointer-events-none" /><div className="max-w-2xl relative z-10"><span {...visualField('newsletter', 'label')} className="text-xs font-bold uppercase tracking-widest text-[#39BFF8] block mb-3 font-mono">{text('newsletter', 'label')}</span><h2 {...visualField('newsletter', 'heading')} id="newsletter-heading" className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">{text('newsletter', 'heading')}</h2><p {...visualField('newsletter', 'body')} className="text-sm sm:text-base text-blue-100/90 leading-relaxed">{text('newsletter', 'body')}</p></div><NewsletterSignup section={sections.get('newsletter')} /></div></div></section>),
  };
  const order = new Set([...sections.keys(), 'contact', 'newsletter']);
  return <div inert={preview || undefined} id="contact-page" className="contact-page w-full pointer-events-auto bg-transparent min-h-screen text-gray-900 font-sans relative isolate">
    {[...order].map((id) => (id === 'contact' || id === 'newsletter') && sections.get(id)?.visible !== false
      ? <Fragment key={id}>{blocks[id]}</Fragment> : null)}
  </div>;
}
