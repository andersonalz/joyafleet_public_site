/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { CompanyDetails } from '../components/CompanyDetails';
import type { CompanyProfile } from '../content/company-profile';
import type { ContentLocale } from '../content/site-contract';
import { visualField, visualFields } from '../content/visual-binding';
import { Fragment, type ReactNode } from 'react';
import { ABOUT_CONTENT, ABOUT_COPY, aboutText } from '../content/about';
import type { ContentDocument } from '../content/site-contract';
import Link from '../components/RouterLink';
import { HeroBackground } from '../components/HeroBackground';
import {
  User,
  ArrowRight,
  ChevronRight,
  Sparkles,
  MapPin,
  Compass,
  Target,
  Globe,
  ShieldCheck,
  Cpu,
  Workflow,
} from 'lucide-react';
import { AboutFaq } from '../components/AboutFaq';
import { MotionReveal } from '../components/MotionReveal';

export default function AboutUs({ document = ABOUT_CONTENT, company, locale = 'en' }: { document?: ContentDocument; company?: CompanyProfile; locale?: ContentLocale }) {
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const text = (id: string, key: string) => aboutText(saved.get(id), id, key);
  const members = Array.from({ length: 4 }, (_, index) => {
    const key = 'member' + (index + 1);
    const field = (name: string) => text('engineering-team', key + '_' + name);
    return { key, name: field('name'), role: field('role'), initials: field('initials'), discipline: field('discipline'), location: field('location'), image: saved.get('engineering-team')?.images[key] };
  });
  const faqs = Array.from({ length: Object.keys(ABOUT_COPY.faq).length / 2 }, (_, index) => ({
    question: text('faq', 'faq' + (index + 1) + '_question'), answer: text('faq', 'faq' + (index + 1) + '_answer'),
   ...visualFields({ "question": ['faq', 'faq' + (index + 1) + '_question'], "answer": ['faq', 'faq' + (index + 1) + '_answer'] }), }));
  const blocks: Record<string, ReactNode> = {
    /* HERO SECTION */

    'hero': (
      <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0">
          <HeroBackground />
          <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
            
            {/* Breadcrumb */}
            <MotionReveal
              variant="aboutBreadcrumb"
              data-aos="fade-down"
            >
              <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 mb-8 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
                <Link {...visualField('hero', 'link')} to="/" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
                <ChevronRight size={10} aria-hidden="true" className="rtl:rotate-180 text-blue-300" />
                <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
              </nav>
            </MotionReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <MotionReveal
                variant="hero"
                data-aos="fade-right"
                className="lg:col-span-8 flex flex-col items-start text-start bg-white/95 backdrop-blur-2xl p-8 sm:p-12 rounded-3xl border border-white/80 shadow-2xl shadow-[#071E3D]/40 text-gray-900"
              >
                <span {...visualField('hero', 'label2')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/25 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono shadow-xs">
                  <Sparkles size={12} aria-hidden="true" className="text-[#1267E5]" />{text('hero', 'label2')}
                </span>
                
                <h1 {...visualField('hero', 'heading')} className="text-4xl sm:text-6xl font-bold text-[#10233f] tracking-tight leading-tight mb-4">
                  {text('hero', 'heading')}
                </h1>
                
                <p {...visualField('hero', 'body')} className="text-xl sm:text-2xl font-bold text-[#1267E5] mb-6">
                  {text('hero', 'body')}
                </p>
                
                <p {...visualField('hero', 'body2')} className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 max-w-2xl">
                  {text('hero', 'body2')}
                </p>

                <div className="flex flex-wrap gap-4 items-center">
                  <Link {...visualField('hero', 'link2')}
                    to="/about#engineering-team"
                    className="bg-[#1267E5] hover:bg-[#0E54BD] text-white font-bold px-8 py-3.5 rounded-lg text-sm transition-all shadow-lg shadow-[#1267E5]/25"
                  >
                    {text('hero', 'link2')}
                  </Link>
                  <Link {...visualField('hero', 'link3')}
                    to="/products"
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-gray-800 font-bold px-8 py-3.5 rounded-lg text-sm transition-all"
                  >
                    {text('hero', 'link3')}
                  </Link>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200/80 flex flex-wrap items-center gap-6 text-xs text-gray-600 font-mono">
                  <span {...visualField('hero', 'label4')} className="flex items-center gap-1.5">
                    <Workflow size={14} className="text-[#1267E5]" />{text('hero', 'label4')}
                  </span>
                  <span {...visualField('hero', 'label5')} className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#1267E5]" />{text('hero', 'label5')}
                  </span>
                </div>
              </MotionReveal>

              {/* Quick Aviation Facts Card */}
              <MotionReveal
                variant="aboutRight"
                data-aos="fade-left"
                className="lg:col-span-4 relative overflow-hidden rounded-3xl bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] p-8 text-white border border-[#38BDF8]/30 shadow-2xl flex flex-col justify-between h-full min-h-[380px]"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.25),transparent_70%)] pointer-events-none rounded-full" />
                
                <div>
                  <span {...visualField('hero', 'label6')} className="text-[10px] font-mono tracking-widest text-[#38BDF8] block uppercase font-bold mb-2">
                    {text('hero', 'label6')}
                  </span>
                  <h3 {...visualField('hero', 'subheading')} className="text-xl font-bold font-mono tracking-tight text-white mb-4">
                    {text('hero', 'subheading')}
                  </h3>
                  <p {...visualField('hero', 'body3')} className="text-xs text-blue-100/90 leading-relaxed mb-6 font-medium">
                    {text('hero', 'body3')}
                  </p>
                </div>

                <div className="space-y-3 font-mono text-xs border-t border-white/10 pt-4 text-blue-200">
                  <div className="flex justify-between py-1 border-b border-white/10">
                    <span {...visualField('hero', 'label9')} className="text-blue-300">{text('hero', 'label9')}</span>
                    <span {...visualField('hero', 'label10')} className="text-[#38BDF8] font-bold">{text('hero', 'label10')}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span {...visualField('hero', 'label11')} className="text-blue-300">{text('hero', 'label11')}</span>
                    <span {...visualField('hero', 'label12')} className="text-white font-bold">{text('hero', 'label12')}</span>
                  </div>
                </div>
              </MotionReveal>

            </div>
          </div>
      </section>
    ),
    /* SECTION 2 — ORIGINS & WHY JOYA FLEET WAS STARTED */

    'mission': (
      <section id="mission" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="bg-white/90 backdrop-blur-md p-8 sm:p-14 rounded-3xl border border-gray-200/80 shadow-xl">
              
              <div className="max-w-3xl mb-12 text-start">
                <span {...visualField('mission', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                  <Workflow size={12} className="text-[#1267E5]" />{text('mission', 'label')}
                </span>
                <h2 {...visualField('mission', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
                  {text('mission', 'heading')}
                </h2>
                <div className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
                  <p>
                    <span {...visualField('mission', 'body')}>{text('mission', 'body')}</span><strong {...visualField('mission', 'text')} className="text-gray-950">{text('mission', 'text')}</strong><span {...visualField('mission', 'body2')}>{text('mission', 'body2').replace(/\bin London\b\s*|در لندن\s*/giu, '')}</span>
                  </p>
                  <p {...visualField('mission', 'body3')}>
                    {text('mission', 'body3')}
                  </p>
                  <p {...visualField('mission', 'body4')}>
                    {text('mission', 'body4')}
                  </p>
                </div>
              </div>

              {/* 3 Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200/80">
                <div className="border-l-4 border-[#1267E5] bg-gray-50/80 backdrop-blur-sm p-6 rounded-r-2xl border-y border-r border-gray-200/80 shadow-xs">
                  <span {...visualField('mission', 'label2')} className="text-[10px] font-mono font-bold text-[#1267E5] tracking-wider uppercase block mb-2">{text('mission', 'label2')}</span>
                  <h4 {...visualField('mission', 'cardTitle')} className="font-bold text-gray-950 text-base mb-2">{text('mission', 'cardTitle')}</h4>
                  <p {...visualField('mission', 'body5')} className="text-xs text-gray-600 leading-relaxed">{text('mission', 'body5')}</p>
                </div>

                <div className="border-l-4 border-[#1267E5] bg-gray-50/80 backdrop-blur-sm p-6 rounded-r-2xl border-y border-r border-gray-200/80 shadow-xs">
                  <span {...visualField('mission', 'label3')} className="text-[10px] font-mono font-bold text-[#1267E5] tracking-wider uppercase block mb-2">{text('mission', 'label3')}</span>
                  <h4 {...visualField('mission', 'cardTitle2')} className="font-bold text-gray-950 text-base mb-2">{text('mission', 'cardTitle2')}</h4>
                  <p {...visualField('mission', 'body6')} className="text-xs text-gray-600 leading-relaxed">{text('mission', 'body6')}</p>
                </div>

                <div className="border-l-4 border-[#1267E5] bg-gray-50/80 backdrop-blur-sm p-6 rounded-r-2xl border-y border-r border-gray-200/80 shadow-xs">
                  <span {...visualField('mission', 'label4')} className="text-[10px] font-mono font-bold text-[#1267E5] tracking-wider uppercase block mb-2">{text('mission', 'label4')}</span>
                  <h4 {...visualField('mission', 'cardTitle3')} className="font-bold text-gray-950 text-base mb-2">{text('mission', 'cardTitle3')}</h4>
                  <p {...visualField('mission', 'body7')} className="text-xs text-gray-600 leading-relaxed">{text('mission', 'body7')}</p>
                </div>
              </div>

            </div>
          </div>
      </section>
    ),
    /* SECTION 3 — MISSION & PRODUCT DIRECTION */

    'vision': (
      <section id="vision" className="py-20 sm:py-32 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('vision', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Target size={12} className="text-[#1267E5]" />{text('vision', 'label')}
              </span>
              <h2 {...visualField('vision', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('vision', 'heading')}
              </h2>
              <p {...visualField('vision', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('vision', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-lg hover:border-[#1267E5]/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="p-3.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-2xl w-fit mb-6 text-[#1267E5]">
                    <Compass size={24} aria-hidden="true" />
                  </div>
                  <span {...visualField('vision', 'label2')} className="text-[10px] font-mono font-bold text-[#1267E5] tracking-wider uppercase block mb-2">{text('vision', 'label2')}</span>
                  <h3 {...visualField('vision', 'subheading')} className="text-2xl font-bold text-gray-950 mb-4 tracking-tight">
                    {text('vision', 'subheading')}
                  </h3>
                  <p {...visualField('vision', 'body2')} className="text-base text-gray-700 leading-relaxed">
                    {text('vision', 'body2')}
                  </p>
                </div>
                <div {...visualField('vision', 'text')} className="pt-6 mt-6 border-t border-gray-200/80 font-mono text-xs text-gray-500">
                  {text('vision', 'text')}
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-lg hover:border-[#1267E5]/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="p-3.5 bg-[#1267E5]/10 border border-[#1267E5]/20 rounded-2xl w-fit mb-6 text-[#1267E5]">
                    <Cpu size={24} aria-hidden="true" />
                  </div>
                  <span {...visualField('vision', 'label3')} className="text-[10px] font-mono font-bold text-[#1267E5] tracking-wider uppercase block mb-2">{text('vision', 'label3')}</span>
                  <h3 {...visualField('vision', 'subheading2')} className="text-2xl font-bold text-gray-950 mb-4 tracking-tight">
                    {text('vision', 'subheading2')}
                  </h3>
                  <p {...visualField('vision', 'body3')} className="text-base text-gray-700 leading-relaxed">
                    {text('vision', 'body3')}
                  </p>
                </div>
                <div {...visualField('vision', 'text2')} className="pt-6 mt-6 border-t border-gray-200/80 font-mono text-xs text-gray-500">
                  {text('vision', 'text2')}
                </div>
              </div>
            </div>

          </div>
      </section>
    ),
    /* SECTION 4 — MARKET DIRECTION */

    'offices': (
      <section id="offices" className="py-20 sm:py-28 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('offices', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Globe size={12} className="text-[#1267E5]" />{text('offices', 'label')}
              </span>
              <h2 {...visualField('offices', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('offices', 'heading')}
              </h2>
              <p {...visualField('offices', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('offices', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 shadow-md hover:border-[#1267E5]/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span {...visualField('offices', 'label2')} className="text-[10px] font-mono font-bold tracking-wider text-[#1267E5] uppercase bg-[#1267E5]/10 border border-[#1267E5]/20 px-2.5 py-1 rounded">
                      {text('offices', 'label2')}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <h3 {...visualField('offices', 'subheading')} className="text-2xl font-bold text-gray-950 mb-2 tracking-tight">
                    {text('offices', 'subheading')}
                  </h3>
                  <p {...visualField('offices', 'body2')} className="text-sm text-gray-600 leading-relaxed mb-6">
                    {text('offices', 'body2')}
                  </p>
                </div>
                <div {...visualField('offices', 'text')} className="border-t border-gray-200/80 pt-4 text-xs font-mono text-gray-500">
                  {text('offices', 'text')}
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 shadow-md hover:border-[#1267E5]/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span {...visualField('offices', 'label3')} className="text-[10px] font-mono font-bold tracking-wider text-[#1267E5] uppercase bg-[#1267E5]/10 border border-[#1267E5]/20 px-2.5 py-1 rounded">
                      {text('offices', 'label3')}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#1267E5]" />
                  </div>
                  <h3 {...visualField('offices', 'subheading2')} className="text-2xl font-bold text-gray-950 mb-2 tracking-tight">
                    {text('offices', 'subheading2')}
                  </h3>
                  <p {...visualField('offices', 'body3')} className="text-sm text-gray-600 leading-relaxed mb-6">
                    {text('offices', 'body3')}
                  </p>
                </div>
                <div {...visualField('offices', 'text2')} className="border-t border-gray-200/80 pt-4 text-xs font-mono text-gray-500">
                  {text('offices', 'text2')}
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-gray-200/80 shadow-md hover:border-[#1267E5]/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span {...visualField('offices', 'label4')} className="text-[10px] font-mono font-bold tracking-wider text-[#1267E5] uppercase bg-[#1267E5]/10 border border-[#1267E5]/20 px-2.5 py-1 rounded">
                      {text('offices', 'label4')}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-gray-400" />
                  </div>
                  <h3 {...visualField('offices', 'subheading3')} className="text-2xl font-bold text-gray-950 mb-2 tracking-tight">
                    {text('offices', 'subheading3')}
                  </h3>
                  <p {...visualField('offices', 'body4')} className="text-sm text-gray-600 leading-relaxed mb-6">
                    {text('offices', 'body4')}
                  </p>
                </div>
                <div {...visualField('offices', 'text3')} className="border-t border-gray-200/80 pt-4 text-xs font-mono text-gray-500">
                  {text('offices', 'text3')}
                </div>
              </div>
            </div>

          </div>
      </section>
    ),
    /* SECTION 5 — THE ENGINEERING & PRODUCT TEAM */

    'engineering-team': (
      <section id="engineering-team" className="scroll-mt-20 py-20 sm:py-32 relative isolate">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            
            <div className="max-w-3xl mb-16 text-start">
              <span {...visualField('engineering-team', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <User size={12} className="text-[#1267E5]" />{text('engineering-team', 'label')}
              </span>
              <h2 {...visualField('engineering-team', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-4">
                {text('engineering-team', 'heading')}
              </h2>
              <p {...visualField('engineering-team', 'body')} className="text-lg text-gray-700 leading-relaxed">
                {text('engineering-team', 'body')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {members.map((member) => (
                <div
                  key={member.key}
                  className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-md hover:border-[#1267E5]/50 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-14 h-14 bg-gradient-to-b from-[#071B33] to-[#040E1A] text-[#39BFF8] border border-[#1267E5]/40 rounded-2xl flex items-center justify-center font-mono font-bold text-lg shadow-lg group-hover:scale-105 transition-transform">
                        {member.image ? (
                        <img {...visualField("engineering-team", member.key)} src={member.image.src} alt={member.image.alt} width={member.image.width} height={member.image.height}
                          loading="lazy" decoding="async" className="size-full rounded-2xl object-cover" />
                      ) : member.initials}
                      </div>
                      <span {...visualField('engineering-team', 'label2')} className="text-[9px] font-mono font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {text('engineering-team', 'label2')}
                      </span>
                    </div>

                    <h3 className="font-bold text-gray-950 text-lg mb-1 tracking-tight">
                      {member.name}
                    </h3>
                    
                    <p className="text-xs font-bold text-[#1267E5] uppercase tracking-wider font-mono mb-3">
                      {member.role}
                    </p>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {member.discipline}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-gray-200/80 flex items-center gap-1.5 text-[10px] font-mono text-gray-500">
                    <MapPin size={10} className="text-[#1267E5]" />
                    <span>{member.location}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
      </section>
    ),

        faq: <AboutFaq faqs={faqs} />,
    /* SECTION 7 — CLOSING AVIATION CTA */

    'about-cta-section': (
      <section id="about-cta-section" className="py-20 sm:py-28 relative isolate overflow-hidden">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
            <div className="relative overflow-hidden rounded-3xl bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] p-8 sm:p-14 text-white border border-[#1267E5]/30 shadow-2xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="absolute top-0 right-0 w-96 h-96 bg-radial-gradient from-[#1267E5]/25 to-transparent pointer-events-none rounded-full blur-3xl" />

              <div className="max-w-2xl relative z-10">
                <span {...visualField('about-cta-section', 'label')} className="text-[10px] font-mono tracking-widest text-[#39BFF8] uppercase font-bold block mb-2">
                  {text('about-cta-section', 'label')}
                </span>
                <h2 {...visualField('about-cta-section', 'heading')} className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                  {text('about-cta-section', 'heading')}
                </h2>
                <p {...visualField('about-cta-section', 'body')} className="text-blue-100 text-base sm:text-lg leading-relaxed font-normal">
                  {text('about-cta-section', 'body')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto shrink-0">
                <Link
                  to="/contact?intent=demo"
                  className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-4 rounded-xl text-sm shadow-lg shadow-[#EE1C25]/25 flex items-center justify-center gap-2"
                >
                  <span {...visualField('about-cta-section', 'label2')}>{text('about-cta-section', 'label2')}</span>
                  <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                </Link>
                <Link
                  to="/products"
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-center font-bold px-6 py-4 rounded-xl text-sm flex items-center justify-center"
                >
                  <span {...visualField('about-cta-section', 'label3')}>{text('about-cta-section', 'label3')}</span>
                </Link>
              </div>
            </div>
          </div>
      </section>
    ),

  };
  const order = new Set([...saved.keys(), ...ABOUT_CONTENT.sections.map(({ id }) => id)]);
  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen text-gray-900 font-sans">
      {[...order].filter((id) => Object.hasOwn(blocks, id) && saved.get(id)?.visible !== false).map((id) => (
        <Fragment key={id}>{blocks[id]}</Fragment>
      ))}
      {company && (company.legalName || company.officeRelationship || company.address || company.email || company.phone) &&
        <div className="mx-auto max-w-7xl px-5 pb-12 text-[#10233F] sm:px-8"><CompanyDetails profile={company} locale={locale} about /></div>}
    </div>
  );
}
