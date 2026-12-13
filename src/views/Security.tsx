/*
 * Copyright 2026 Joya Fleet
 * SPDX-License-Identifier: Apache-2.0
 */

import { visualField, visualMember, visualFields } from '../content/visual-binding';
import { Fragment, type ReactNode } from 'react';
import { SECURITY_CONTENT, pageText } from '../content/security';
import type { ContentDocument } from '../content/site-contract';
import Link from '../components/RouterLink';
import { Shield, Lock, Users, ClipboardList, History, Sliders, CheckCircle2, ChevronRight } from 'lucide-react';
import { HeroBackground } from '../components/HeroBackground';
import { MotionReveal } from '../components/MotionReveal';

interface SecurityPillar {
  icon: typeof Lock;
  title: string;
  desc: string;
}

interface AccessControlItem {
  name: string;
  desc: string;
}

export default function Security({ document = SECURITY_CONTENT }: { document?: ContentDocument }) {
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const text = (id: string, key: string) => pageText(saved.get(id), id, key);
  const SECURITY_PILLARS: SecurityPillar[] = [
    {
      icon: Lock,
      title: text('capabilities', 'security_pillars.1.title'),
      desc: text('capabilities', 'security_pillars.1.desc')
    , ...visualFields({ "title": ['capabilities', 'security_pillars.1.title'], "desc": ['capabilities', 'security_pillars.1.desc'] }), },
    {
      icon: Users,
      title: text('capabilities', 'security_pillars.2.title'),
      desc: text('capabilities', 'security_pillars.2.desc')
    , ...visualFields({ "title": ['capabilities', 'security_pillars.2.title'], "desc": ['capabilities', 'security_pillars.2.desc'] }), },
    {
      icon: ClipboardList,
      title: text('capabilities', 'security_pillars.3.title'),
      desc: text('capabilities', 'security_pillars.3.desc')
    , ...visualFields({ "title": ['capabilities', 'security_pillars.3.title'], "desc": ['capabilities', 'security_pillars.3.desc'] }), },
    {
      icon: History,
      title: text('capabilities', 'security_pillars.4.title'),
      desc: text('capabilities', 'security_pillars.4.desc')
    , ...visualFields({ "title": ['capabilities', 'security_pillars.4.title'], "desc": ['capabilities', 'security_pillars.4.desc'] }), },
    {
      icon: Sliders,
      title: text('capabilities', 'security_pillars.5.title'),
      desc: text('capabilities', 'security_pillars.5.desc')
    , ...visualFields({ "title": ['capabilities', 'security_pillars.5.title'], "desc": ['capabilities', 'security_pillars.5.desc'] }), },
    {
      icon: Shield,
      title: text('capabilities', 'security_pillars.6.title'),
      desc: text('capabilities', 'security_pillars.6.desc')
    , ...visualFields({ "title": ['capabilities', 'security_pillars.6.title'], "desc": ['capabilities', 'security_pillars.6.desc'] }), }
  ];

  const ACCESS_CONTROLS: AccessControlItem[] = [
    {
      name: text('access', 'access_controls.1.name'),
      desc: text('access', 'access_controls.1.desc')
    , ...visualFields({ "name": ['access', 'access_controls.1.name'], "desc": ['access', 'access_controls.1.desc'] }), },
    {
      name: text('access', 'access_controls.2.name'),
      desc: text('access', 'access_controls.2.desc')
    , ...visualFields({ "name": ['access', 'access_controls.2.name'], "desc": ['access', 'access_controls.2.desc'] }), },
    {
      name: text('access', 'access_controls.3.name'),
      desc: text('access', 'access_controls.3.desc')
    , ...visualFields({ "name": ['access', 'access_controls.3.name'], "desc": ['access', 'access_controls.3.desc'] }), },
    {
      name: text('access', 'access_controls.4.name'),
      desc: text('access', 'access_controls.4.desc')
    , ...visualFields({ "name": ['access', 'access_controls.4.name'], "desc": ['access', 'access_controls.4.desc'] }), }
  ];
  const blocks: Record<string, ReactNode> = {
    'hero': (
      <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0 mb-12">
          <HeroBackground />
          
          {/* BREADCRUMB */}
          <MotionReveal
            variant="breadcrumb"
            aos="fade-down"
            aosDuration="600"
            className="mb-8 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative z-20"
          >
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
              <Link {...visualField('hero', 'link')} to="/" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
              <ChevronRight size={10} aria-hidden="true" className="rtl:rotate-180 text-blue-300" />
              <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
            </nav>
          </MotionReveal>

          <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative isolate z-10">
            <MotionReveal
              variant="hero"
              aos="fade-right"
              aosDuration="800"
              className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 lg:p-12 border border-white/80 shadow-2xl shadow-[#071E3D]/40 max-w-4xl text-gray-900"
            >
              <MotionReveal {...visualField('hero', 'text')}
                variant="badge"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 font-mono shadow-xs"
              >
                <Shield size={12} className="text-[#1267E5]" aria-hidden="true" />
                {text('hero', 'text')}
              </MotionReveal>
              <h1 {...visualField('hero', 'heading')} className="text-3xl sm:text-5xl lg:text-6xl font-bold text-gray-950 tracking-tight leading-tight mb-6">
                {text('hero', 'heading')}
              </h1>
              <p {...visualField('hero', 'body')} className="text-lg sm:text-xl text-gray-700 font-medium leading-relaxed mb-4 max-w-2xl">
                {text('hero', 'body')}
              </p>
              <p {...visualField('hero', 'body2')} className="text-sm font-semibold text-gray-600">
                {text('hero', 'body2')}
              </p>
            </MotionReveal>
          </div>
      </section>
    ),

    'capabilities': (
      <section id="capabilities" aria-labelledby="security-capabilities-heading" className="mb-20">
          <h2 {...visualField('capabilities', 'heading')} id="security-capabilities-heading" className="sr-only">
            {text('capabilities', 'heading')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white/60 backdrop-blur-md p-6 sm:p-8 rounded-[28px] border border-gray-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="p-3.5 bg-gray-900 text-white rounded-2xl w-fit mb-6 shadow-sm">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 {...visualMember(pillar, "title")} className="text-xl font-bold text-gray-900 mb-3 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p {...visualMember(pillar, "desc")} className="text-gray-700 text-sm sm:text-base leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
      </section>
    ),

    'access': (
      <section id="access" className="bg-white/60 backdrop-blur-lg rounded-[32px] border border-gray-200 p-8 sm:p-12 mb-20 shadow-sm">
          <div className="max-w-2xl mb-12">
            <h2 {...visualField('access', 'heading')} className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
              {text('access', 'heading')}
            </h2>
            <p {...visualField('access', 'body')} className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {text('access', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ACCESS_CONTROLS.map((control) => (
              <div key={control.name} className="border-t border-gray-200/80 pt-6 flex flex-col justify-between">
                <div>
                  <h3 {...visualMember(control, "name")} className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    {control.name}
                  </h3>
                  <p {...visualMember(control, "desc")} className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {control.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs text-gray-600 font-semibold uppercase tracking-wider font-mono">
                  <CheckCircle2 size={14} className="text-gray-900 shrink-0" aria-hidden="true" />
                  <span {...visualField('access', 'label')}>{text('access', 'label')}</span>
                </div>
              </div>
            ))}
          </div>
      </section>
    ),

    'security-cta': (
      <section id="security-cta" className="bg-gray-900 text-white rounded-[32px] p-8 sm:p-14 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border border-gray-800 shadow-xl">
          <div className="max-w-2xl">
            <h2 {...visualField('security-cta', 'heading')} className="text-2xl sm:text-3xl font-bold mb-3 tracking-tight text-white">
              {text('security-cta', 'heading')}
            </h2>
            <p {...visualField('security-cta', 'body')} className="text-gray-300 text-base leading-relaxed">
              {text('security-cta', 'body')}
            </p>
          </div>
          <Link {...visualField('security-cta', 'link')}
            to="/contact?intent=customization"
            className="bg-white text-gray-950 font-bold px-7 py-3.5 rounded-full text-sm hover:bg-gray-100 transition-colors shrink-0 whitespace-nowrap shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
          >
            {text('security-cta', 'link')}
          </Link>
      </section>
    ),
  };
  const order = new Set([...saved.keys(), ...SECURITY_CONTENT.sections.map(({ id }) => id)]);
  const visible = [...order].filter((id) => Object.hasOwn(blocks, id) && saved.get(id)?.visible !== false);
  return (
    <div className="w-full pointer-events-auto bg-transparent min-h-screen font-sans text-gray-900">
      {visible.map((id) => id === 'hero' ? <Fragment key={id}>{blocks[id]}</Fragment> :
        <div key={id} className="mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8">{blocks[id]}</div>)}
    </div>
  );
}
