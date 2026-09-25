"use client";

import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';

export function NewsletterSignup() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterSubmitted, setIsNewsletterSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent) => { event.preventDefault(); setIsNewsletterSubmitted(true); };
  return <form onSubmit={handleSubmit} className="w-full lg:w-auto relative z-10"><label htmlFor="newsletter-email" className="sr-only">Email address</label><div className="flex flex-col sm:flex-row gap-3"><div className="relative w-full sm:w-80"><Mail size={17} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-200/70" /><input id="newsletter-email" type="email" required autoComplete="email" value={newsletterEmail} onChange={(event) => { setNewsletterEmail(event.target.value); setIsNewsletterSubmitted(false); }} placeholder="Enter your email address" className="w-full px-5 py-3.5 pl-11 bg-[#071B33]/80 border border-[#1267E5]/30 rounded-xl text-sm text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#39BFF8]" /></div><button type="submit" className="px-8 py-3.5 rounded-xl bg-[#EE1C25] hover:bg-[#D4151D] text-white font-bold text-sm transition-all whitespace-nowrap shadow-lg shadow-[#EE1C25]/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B33]">Subscribe</button></div><p className="mt-3 max-w-md text-[11px] leading-relaxed text-blue-100/70">By subscribing, you agree to receive the JoyaFleet newsletter. Please review our Privacy Policy to understand how we process personal data.</p>{isNewsletterSubmitted && <p role="status" className="mt-3 text-xs font-semibold text-emerald-300">Thank you — your newsletter subscription request has been received.</p>}</form>;
}
