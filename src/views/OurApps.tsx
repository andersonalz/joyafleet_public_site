"use client";

import { visualField, visualMember, visualFields } from '../content/visual-binding';
import { Fragment, type ReactNode } from 'react';
import { APPS_CONTENT, pageText } from '../content/apps';
import type { ContentDocument } from '../content/site-contract';
import React, { useState } from 'react';
import Link from '../components/RouterLink';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { HeroBackground } from '../components/HeroBackground';
import {
  Calendar,
  CalendarDays,
  ClipboardList,
  Layers,
  FileText,
  MessageSquare,
  Bell,
  Plane,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Smartphone,
  WifiOff,
  ShieldCheck,
  CheckCircle2,
  Menu,
  Clock,
  Download,
  RotateCw,
  Filter,
  Users,
  GripHorizontal,
  Maximize2,
  Minimize2
} from 'lucide-react';

interface AppFeature {
  id: string;
  name: string;
  badge: string;
  color: string;
  borderAccent: string;
  iconBg: string;
  iconColor: string;
  icon: React.ElementType;
  shortDesc: string;
  fullDesc: string;
  capabilities: string[];
  operationalValue: string;
}

interface CalendarDayItem {
  display: string;
  key: string;
  isCurrentMonth: boolean;
  hasAlert?: boolean;
  flightsCount: number;
}

interface FlightItem {
  flightNo: string;
  depTime: string;
  depAirport: string;
  arrAirport: string;
  arrTime: string;
  aircraft: string;
  crew: string;
  status: string;
  accentColor: string;
}

export default function OurApps({ document = APPS_CONTENT }: { document?: ContentDocument }) {
  const saved = new Map(document.sections.map((section) => [section.id, section]));
  const text = (id: string, key: string) => pageText(saved.get(id), id, key);
  const [activeFeatureId, setActiveFeatureId] = useState<string>('schedule');
  const [phoneScreen, setPhoneScreen] = useState<'home' | 'schedule'>('schedule');
  const [selectedDay, setSelectedDay] = useState<string>('19');
  const [selectedFlight, setSelectedFlight] = useState<FlightItem | null>(null);
  const [filterActive, setFilterActive] = useState<boolean>(false);
  const [filterAircraft, setFilterAircraft] = useState<string>('all');

  // Interactive Bottom Sheet drag & snap state
  const [sheetHeight, setSheetHeight] = useState<number>(330);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartY, setDragStartY] = useState<number>(0);
  const [dragStartHeight, setDragStartHeight] = useState<number>(330);

  // Handle pointer down (mouse or touch on the drag handle bar)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStartY(e.clientY);
    setDragStartHeight(sheetHeight);
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Handle pointer move (dragging up/down with mouse)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const deltaY = e.clientY - dragStartY;
    // Dragging UP decreases clientY (deltaY < 0), so height increases
    const nextHeight = Math.max(160, Math.min(540, dragStartHeight - deltaY));
    setSheetHeight(nextHeight);
  };

  // Handle pointer release (snap to closest position)
  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    // Snap to 3 defined thresholds
    if (sheetHeight > 420) {
      setSheetHeight(520); // Expanded (covers calendar for deep inspection)
    } else if (sheetHeight < 230) {
      setSheetHeight(175); // Docked / Peek
    } else {
      setSheetHeight(330); // Half view
    }
  };

  // Select day with smooth slide-up animation
  const handleSelectDay = (day: string) => {
    setSelectedDay(day);
    // If sheet was collapsed to peek, smoothly slide it up
    if (sheetHeight < 280) {
      setSheetHeight(340);
    }
  };

  // Quick toggle between snap levels
  const toggleSheetExpand = () => {
    if (sheetHeight > 400) {
      setSheetHeight(330);
    } else {
      setSheetHeight(520);
    }
  };

  const appFeatures: AppFeature[] = [
    {
      id: 'schedule',
      name: text('mobile-features', 'appfeatures.1.name'),
      badge: text('mobile-features', 'appfeatures.1.badge'),
      color: '#86BF02',
      borderAccent: 'border-l-[#86BF02]',
      iconBg: 'bg-lime-50 text-[#86BF02]',
      iconColor: 'text-[#86BF02]',
      icon: CalendarDays,
      shortDesc: text('mobile-features', 'appfeatures.1.shortDesc'),
      fullDesc: text('mobile-features', 'appfeatures.1.fullDesc'),
      capabilities: [
        text('mobile-features', 'appfeatures.1.capabilities.1'),
        text('mobile-features', 'appfeatures.1.capabilities.2'),
        text('mobile-features', 'appfeatures.1.capabilities.3'),
        text('mobile-features', 'appfeatures.1.capabilities.4'),
        text('mobile-features', 'appfeatures.1.capabilities.5'),
        text('mobile-features', 'appfeatures.1.capabilities.6')
      ],
      operationalValue: text('mobile-features', 'appfeatures.1.operationalValue')
    , ...visualFields({ "name": ['mobile-features', 'appfeatures.1.name'], "badge": ['mobile-features', 'appfeatures.1.badge'], "shortDesc": ['mobile-features', 'appfeatures.1.shortDesc'], "fullDesc": ['mobile-features', 'appfeatures.1.fullDesc'], "operationalValue": ['mobile-features', 'appfeatures.1.operationalValue'] , "capabilities.0": ['mobile-features', 'appfeatures.1.capabilities.1'], "capabilities.1": ['mobile-features', 'appfeatures.1.capabilities.2'], "capabilities.2": ['mobile-features', 'appfeatures.1.capabilities.3'], "capabilities.3": ['mobile-features', 'appfeatures.1.capabilities.4'], "capabilities.4": ['mobile-features', 'appfeatures.1.capabilities.5'], "capabilities.5": ['mobile-features', 'appfeatures.1.capabilities.6'] }), },
    {
      id: 'my-schedule',
      name: text('mobile-features', 'appfeatures.2.name'),
      badge: text('mobile-features', 'appfeatures.2.badge'),
      color: '#1267E5',
      borderAccent: 'border-l-[#1267E5]',
      iconBg: 'bg-blue-50 text-[#1267E5]',
      iconColor: 'text-[#1267E5]',
      icon: Calendar,
      shortDesc: text('mobile-features', 'appfeatures.2.shortDesc'),
      fullDesc: text('mobile-features', 'appfeatures.2.fullDesc'),
      capabilities: [
        text('mobile-features', 'appfeatures.2.capabilities.1'),
        text('mobile-features', 'appfeatures.2.capabilities.2'),
        text('mobile-features', 'appfeatures.2.capabilities.3'),
        text('mobile-features', 'appfeatures.2.capabilities.4'),
        text('mobile-features', 'appfeatures.2.capabilities.5')
      ],
      operationalValue: text('mobile-features', 'appfeatures.2.operationalValue')
    , ...visualFields({ "name": ['mobile-features', 'appfeatures.2.name'], "badge": ['mobile-features', 'appfeatures.2.badge'], "shortDesc": ['mobile-features', 'appfeatures.2.shortDesc'], "fullDesc": ['mobile-features', 'appfeatures.2.fullDesc'], "operationalValue": ['mobile-features', 'appfeatures.2.operationalValue'] , "capabilities.0": ['mobile-features', 'appfeatures.2.capabilities.1'], "capabilities.1": ['mobile-features', 'appfeatures.2.capabilities.2'], "capabilities.2": ['mobile-features', 'appfeatures.2.capabilities.3'], "capabilities.3": ['mobile-features', 'appfeatures.2.capabilities.4'], "capabilities.4": ['mobile-features', 'appfeatures.2.capabilities.5'] }), },
    {
      id: 'duties',
      name: text('mobile-features', 'appfeatures.3.name'),
      badge: text('mobile-features', 'appfeatures.3.badge'),
      color: '#F97316',
      borderAccent: 'border-l-[#F97316]',
      iconBg: 'bg-orange-50 text-[#F97316]',
      iconColor: 'text-[#F97316]',
      icon: ClipboardList,
      shortDesc: text('mobile-features', 'appfeatures.3.shortDesc'),
      fullDesc: text('mobile-features', 'appfeatures.3.fullDesc'),
      capabilities: [
        text('mobile-features', 'appfeatures.3.capabilities.1'),
        text('mobile-features', 'appfeatures.3.capabilities.2'),
        text('mobile-features', 'appfeatures.3.capabilities.3'),
        text('mobile-features', 'appfeatures.3.capabilities.4'),
        text('mobile-features', 'appfeatures.3.capabilities.5')
      ],
      operationalValue: text('mobile-features', 'appfeatures.3.operationalValue')
    , ...visualFields({ "name": ['mobile-features', 'appfeatures.3.name'], "badge": ['mobile-features', 'appfeatures.3.badge'], "shortDesc": ['mobile-features', 'appfeatures.3.shortDesc'], "fullDesc": ['mobile-features', 'appfeatures.3.fullDesc'], "operationalValue": ['mobile-features', 'appfeatures.3.operationalValue'] , "capabilities.0": ['mobile-features', 'appfeatures.3.capabilities.1'], "capabilities.1": ['mobile-features', 'appfeatures.3.capabilities.2'], "capabilities.2": ['mobile-features', 'appfeatures.3.capabilities.3'], "capabilities.3": ['mobile-features', 'appfeatures.3.capabilities.4'], "capabilities.4": ['mobile-features', 'appfeatures.3.capabilities.5'] }), },
    {
      id: 'requests',
      name: text('mobile-features', 'appfeatures.4.name'),
      badge: text('mobile-features', 'appfeatures.4.badge'),
      color: '#10B981',
      borderAccent: 'border-l-[#10B981]',
      iconBg: 'bg-emerald-50 text-[#10B981]',
      iconColor: 'text-[#10B981]',
      icon: Layers,
      shortDesc: text('mobile-features', 'appfeatures.4.shortDesc'),
      fullDesc: text('mobile-features', 'appfeatures.4.fullDesc'),
      capabilities: [
        text('mobile-features', 'appfeatures.4.capabilities.1'),
        text('mobile-features', 'appfeatures.4.capabilities.2'),
        text('mobile-features', 'appfeatures.4.capabilities.3'),
        text('mobile-features', 'appfeatures.4.capabilities.4'),
        text('mobile-features', 'appfeatures.4.capabilities.5')
      ],
      operationalValue: text('mobile-features', 'appfeatures.4.operationalValue')
    , ...visualFields({ "name": ['mobile-features', 'appfeatures.4.name'], "badge": ['mobile-features', 'appfeatures.4.badge'], "shortDesc": ['mobile-features', 'appfeatures.4.shortDesc'], "fullDesc": ['mobile-features', 'appfeatures.4.fullDesc'], "operationalValue": ['mobile-features', 'appfeatures.4.operationalValue'] , "capabilities.0": ['mobile-features', 'appfeatures.4.capabilities.1'], "capabilities.1": ['mobile-features', 'appfeatures.4.capabilities.2'], "capabilities.2": ['mobile-features', 'appfeatures.4.capabilities.3'], "capabilities.3": ['mobile-features', 'appfeatures.4.capabilities.4'], "capabilities.4": ['mobile-features', 'appfeatures.4.capabilities.5'] }), },
    {
      id: 'manuals',
      name: text('mobile-features', 'appfeatures.5.name'),
      badge: text('mobile-features', 'appfeatures.5.badge'),
      color: '#4F46E5',
      borderAccent: 'border-l-[#4F46E5]',
      iconBg: 'bg-indigo-50 text-[#4F46E5]',
      iconColor: 'text-[#4F46E5]',
      icon: FileText,
      shortDesc: text('mobile-features', 'appfeatures.5.shortDesc'),
      fullDesc: text('mobile-features', 'appfeatures.5.fullDesc'),
      capabilities: [
        text('mobile-features', 'appfeatures.5.capabilities.1'),
        text('mobile-features', 'appfeatures.5.capabilities.2'),
        text('mobile-features', 'appfeatures.5.capabilities.3'),
        text('mobile-features', 'appfeatures.5.capabilities.4'),
        text('mobile-features', 'appfeatures.5.capabilities.5')
      ],
      operationalValue: text('mobile-features', 'appfeatures.5.operationalValue')
    , ...visualFields({ "name": ['mobile-features', 'appfeatures.5.name'], "badge": ['mobile-features', 'appfeatures.5.badge'], "shortDesc": ['mobile-features', 'appfeatures.5.shortDesc'], "fullDesc": ['mobile-features', 'appfeatures.5.fullDesc'], "operationalValue": ['mobile-features', 'appfeatures.5.operationalValue'] , "capabilities.0": ['mobile-features', 'appfeatures.5.capabilities.1'], "capabilities.1": ['mobile-features', 'appfeatures.5.capabilities.2'], "capabilities.2": ['mobile-features', 'appfeatures.5.capabilities.3'], "capabilities.3": ['mobile-features', 'appfeatures.5.capabilities.4'], "capabilities.4": ['mobile-features', 'appfeatures.5.capabilities.5'] }), },
    {
      id: 'messaging',
      name: text('mobile-features', 'appfeatures.6.name'),
      badge: text('mobile-features', 'appfeatures.6.badge'),
      color: '#EC4899',
      borderAccent: 'border-l-[#EC4899]',
      iconBg: 'bg-pink-50 text-[#EC4899]',
      iconColor: 'text-[#EC4899]',
      icon: MessageSquare,
      shortDesc: text('mobile-features', 'appfeatures.6.shortDesc'),
      fullDesc: text('mobile-features', 'appfeatures.6.fullDesc'),
      capabilities: [
        text('mobile-features', 'appfeatures.6.capabilities.1'),
        text('mobile-features', 'appfeatures.6.capabilities.2'),
        text('mobile-features', 'appfeatures.6.capabilities.3'),
        text('mobile-features', 'appfeatures.6.capabilities.4'),
        text('mobile-features', 'appfeatures.6.capabilities.5')
      ],
      operationalValue: text('mobile-features', 'appfeatures.6.operationalValue')
    , ...visualFields({ "name": ['mobile-features', 'appfeatures.6.name'], "badge": ['mobile-features', 'appfeatures.6.badge'], "shortDesc": ['mobile-features', 'appfeatures.6.shortDesc'], "fullDesc": ['mobile-features', 'appfeatures.6.fullDesc'], "operationalValue": ['mobile-features', 'appfeatures.6.operationalValue'] , "capabilities.0": ['mobile-features', 'appfeatures.6.capabilities.1'], "capabilities.1": ['mobile-features', 'appfeatures.6.capabilities.2'], "capabilities.2": ['mobile-features', 'appfeatures.6.capabilities.3'], "capabilities.3": ['mobile-features', 'appfeatures.6.capabilities.4'], "capabilities.4": ['mobile-features', 'appfeatures.6.capabilities.5'] }), },
    {
      id: 'notifications',
      name: text('mobile-features', 'appfeatures.7.name'),
      badge: text('mobile-features', 'appfeatures.7.badge'),
      color: '#002D70',
      borderAccent: 'border-l-[#002D70]',
      iconBg: 'bg-[#002D70]/10 text-[#002D70]',
      iconColor: 'text-[#002D70]',
      icon: Bell,
      shortDesc: text('mobile-features', 'appfeatures.7.shortDesc'),
      fullDesc: text('mobile-features', 'appfeatures.7.fullDesc'),
      capabilities: [
        text('mobile-features', 'appfeatures.7.capabilities.1'),
        text('mobile-features', 'appfeatures.7.capabilities.2'),
        text('mobile-features', 'appfeatures.7.capabilities.3'),
        text('mobile-features', 'appfeatures.7.capabilities.4'),
        text('mobile-features', 'appfeatures.7.capabilities.5')
      ],
      operationalValue: text('mobile-features', 'appfeatures.7.operationalValue')
    , ...visualFields({ "name": ['mobile-features', 'appfeatures.7.name'], "badge": ['mobile-features', 'appfeatures.7.badge'], "shortDesc": ['mobile-features', 'appfeatures.7.shortDesc'], "fullDesc": ['mobile-features', 'appfeatures.7.fullDesc'], "operationalValue": ['mobile-features', 'appfeatures.7.operationalValue'] , "capabilities.0": ['mobile-features', 'appfeatures.7.capabilities.1'], "capabilities.1": ['mobile-features', 'appfeatures.7.capabilities.2'], "capabilities.2": ['mobile-features', 'appfeatures.7.capabilities.3'], "capabilities.3": ['mobile-features', 'appfeatures.7.capabilities.4'], "capabilities.4": ['mobile-features', 'appfeatures.7.capabilities.5'] }), }
  ];

  // Calendar cells matching 2026 August screenshot exactly
  const augustDays: CalendarDayItem[] = [
    { display: '26', key: 'prev-26', isCurrentMonth: false, flightsCount: 2 },
    { display: '27', key: 'prev-27', isCurrentMonth: false, flightsCount: 2 },
    { display: '28', key: 'prev-28', isCurrentMonth: false, flightsCount: 3 },
    { display: '29', key: 'prev-29', isCurrentMonth: false, flightsCount: 2 },
    { display: '30', key: 'prev-30', isCurrentMonth: false, flightsCount: 4 },
    { display: '31', key: 'prev-31', isCurrentMonth: false, flightsCount: 3 },
    { display: '01', key: '01', isCurrentMonth: true, flightsCount: 4 },
    { display: '02', key: '02', isCurrentMonth: true, flightsCount: 3 },
    { display: '03', key: '03', isCurrentMonth: true, flightsCount: 4 },
    { display: '04', key: '04', isCurrentMonth: true, flightsCount: 3 },
    { display: '05', key: '05', isCurrentMonth: true, flightsCount: 5 },
    { display: '06', key: '06', isCurrentMonth: true, flightsCount: 4 },
    { display: '07', key: '07', isCurrentMonth: true, flightsCount: 4 },
    { display: '08', key: '08', isCurrentMonth: true, flightsCount: 3 },
    { display: '09', key: '09', isCurrentMonth: true, flightsCount: 4 },
    { display: '10', key: '10', isCurrentMonth: true, flightsCount: 4 },
    { display: '11', key: '11', isCurrentMonth: true, flightsCount: 3 },
    { display: '12', key: '12', isCurrentMonth: true, flightsCount: 5 },
    { display: '13', key: '13', isCurrentMonth: true, flightsCount: 4 },
    { display: '14', key: '14', isCurrentMonth: true, flightsCount: 4 },
    { display: '15', key: '15', isCurrentMonth: true, flightsCount: 3 },
    { display: '16', key: '16', isCurrentMonth: true, flightsCount: 4 },
    { display: '17', key: '17', isCurrentMonth: true, hasAlert: true, flightsCount: 3 },
    { display: '18', key: '18', isCurrentMonth: true, flightsCount: 4 },
    { display: '19', key: '19', isCurrentMonth: true, flightsCount: 3 },
    { display: '20', key: '20', isCurrentMonth: true, flightsCount: 4 },
    { display: '21', key: '21', isCurrentMonth: true, flightsCount: 4 },
    { display: '22', key: '22', isCurrentMonth: true, flightsCount: 3 },
    { display: '23', key: '23', isCurrentMonth: true, flightsCount: 4 },
    { display: '24', key: '24', isCurrentMonth: true, flightsCount: 4 },
    { display: '25', key: '25', isCurrentMonth: true, flightsCount: 3 },
    { display: '26', key: '26', isCurrentMonth: true, flightsCount: 5 },
    { display: '27', key: '27', isCurrentMonth: true, flightsCount: 4 },
    { display: '28', key: '28', isCurrentMonth: true, flightsCount: 4 },
    { display: '29', key: '29', isCurrentMonth: true, flightsCount: 3 },
    { display: '30', key: '30', isCurrentMonth: true, flightsCount: 4 },
    { display: '31', key: '31', isCurrentMonth: true, flightsCount: 4 },
    { display: '01', key: 'next-01', isCurrentMonth: false, flightsCount: 3 },
    { display: '02', key: 'next-02', isCurrentMonth: false, flightsCount: 3 },
    { display: '03', key: 'next-03', isCurrentMonth: false, flightsCount: 4 },
    { display: '04', key: 'next-04', isCurrentMonth: false, flightsCount: 2 },
    { display: '05', key: 'next-05', isCurrentMonth: false, flightsCount: 3 }
  ];

  // Flights data mapped to selected days
  const getFlightsForDay = (dayStr: string): FlightItem[] => {
    if (dayStr === '19') {
      return [
        {
          flightNo: '8257',
          depTime: '21:00 UTC',
          depAirport: 'IST',
          arrAirport: 'IKA',
          arrTime: '23:55 UTC',
          aircraft: 'EP-SIM',
          crew: 'AHAD-ASAM-ALJA-CKAV-MOBA-ANIL-MSAF',
          status: 'On Time',
          accentColor: '#10B981'
        },
        {
          flightNo: '152',
          depTime: '03:30 UTC',
          depAirport: 'THR',
          arrAirport: 'ZBR',
          arrTime: '05:45 UTC',
          aircraft: 'EP-SIJ',
          crew: 'CMJA-ASHA-AMHG-AEAK-HASO-MAMI',
          status: 'Scheduled',
          accentColor: '#1267E5'
        },
        {
          flightNo: '8244',
          depTime: '04:20 UTC',
          depAirport: 'IKA',
          arrAirport: 'NJF',
          arrTime: '05:50 UTC',
          aircraft: 'EP-SIM',
          crew: 'ALJA-CKAV-MOBA-ANIL-MSAF-REZA',
          status: 'Scheduled',
          accentColor: '#8B5CF6'
        }
      ];
    } else if (dayStr === '17') {
      return [
        {
          flightNo: '184',
          depTime: '07:05 UTC',
          depAirport: 'THR',
          arrAirport: 'PGU',
          arrTime: '08:35 UTC',
          aircraft: 'EP-SIJ',
          crew: 'AHAD-ASAM-CKAV-MOBA-MAMI',
          status: 'Roster Revised',
          accentColor: '#EE1C25'
        },
        {
          flightNo: '185',
          depTime: '09:20 UTC',
          depAirport: 'PGU',
          arrAirport: 'THR',
          arrTime: '10:50 UTC',
          aircraft: 'EP-SIJ',
          crew: 'AHAD-ASAM-CKAV-MOBA-MAMI',
          status: 'Scheduled',
          accentColor: '#10B981'
        },
        {
          flightNo: '8250',
          depTime: '14:15 UTC',
          depAirport: 'IKA',
          arrAirport: 'DXB',
          arrTime: '16:30 UTC',
          aircraft: 'EP-SIM',
          crew: 'CMJA-ASHA-ALJA-MSAF-HASO',
          status: 'Scheduled',
          accentColor: '#1267E5'
        }
      ];
    } else {
      return [
        {
          flightNo: `82${parseInt(dayStr, 10) % 90 + 10}`,
          depTime: '06:10 UTC',
          depAirport: 'THR',
          arrAirport: 'MHD',
          arrTime: '07:35 UTC',
          aircraft: parseInt(dayStr, 10) % 2 === 0 ? 'EP-SIM' : 'EP-SIJ',
          crew: 'AHAD-ASAM-ALJA-CKAV-MSAF',
          status: 'Scheduled',
          accentColor: '#10B981'
        },
        {
          flightNo: `15${parseInt(dayStr, 10) % 80 + 15}`,
          depTime: '11:45 UTC',
          depAirport: 'MHD',
          arrAirport: 'THR',
          arrTime: '13:10 UTC',
          aircraft: parseInt(dayStr, 10) % 2 === 0 ? 'EP-SIM' : 'EP-SIJ',
          crew: 'CMJA-ASHA-AMHG-AEAK-MAMI',
          status: 'Scheduled',
          accentColor: '#1267E5'
        },
        {
          flightNo: `82${parseInt(dayStr, 10) % 70 + 20}`,
          depTime: '18:30 UTC',
          depAirport: 'IKA',
          arrAirport: 'IST',
          arrTime: '21:15 UTC',
          aircraft: 'EP-SIM',
          crew: 'ALJA-CKAV-MOBA-ANIL-HASO-REZA',
          status: 'Scheduled',
          accentColor: '#8B5CF6'
        }
      ];
    }
  };

  const rawFlights = getFlightsForDay(selectedDay);
  const displayedFlights = filterAircraft === 'all' 
    ? rawFlights 
    : rawFlights.filter(f => f.aircraft === filterAircraft);

  const blocks: Record<string, ReactNode> = {
        
    'hero': (
      <section id="hero" className="w-full min-h-screen relative isolate pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-hidden flex flex-col items-center justify-center bg-[#071E3D] bg-gradient-to-b from-[#071E3D] via-[#0A2E5C] to-[#0D3B73] text-white m-0">
          <HeroBackground />
          
          {/* BREADCRUMB */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            data-aos="fade-down"
            data-aos-duration="600"
            className="mb-8 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative z-20"
          >
            <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200 tracking-wider uppercase font-mono bg-[#1267E5]/20 backdrop-blur-md px-4 py-1.5 rounded-lg border border-[#38BDF8]/30 shadow-2xs">
              <Link {...visualField('hero', 'link')} to="/" className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none rounded">{text('hero', 'link')}</Link>
              <ChevronRight size={10} aria-hidden="true" className="text-blue-300" />
              <span {...visualField('hero', 'label')} className="text-[#38BDF8] font-bold" aria-current="page">{text('hero', 'label')}</span>
            </nav>
          </motion.div>

          <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full relative isolate z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              {/* Left Hero Content - Dynamically switches explanations based on active phone screen */}
              <motion.div 
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                data-aos="fade-right"
                data-aos-duration="800"
                className="lg:col-span-6 w-full lg:w-[609px] max-w-full flex flex-col items-start text-start bg-white/95 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 lg:p-12 border border-white/80 shadow-2xl shadow-[#071E3D]/40 transition-all duration-300 text-gray-900"
              >
                
                {/* Contextual Badge */}
                <motion.span 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-6 shadow-xs font-mono"
                >
                  <Smartphone size={13} className="text-[#1267E5]" aria-hidden="true" />
                  {phoneScreen === 'schedule' ? '30-DAY MASTER FLEET CALENDAR' : 'JOYA CREW MOBILE APP • ALL-IN-ONE PORTAL'}
                </motion.span>

              {/* Dynamic Headlines & Descriptions with AnimatePresence */}
              <AnimatePresence mode="wait">
                {phoneScreen === 'schedule' ? (
                  <motion.div
                    key="schedule"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full flex flex-col items-start"
                  >
                    <h1 {...visualField('hero', 'heading')} className="text-4xl sm:text-6xl font-bold text-gray-950 tracking-tight leading-none mb-3">
                      {text('hero', 'heading')}
                    </h1>
                    <h2 {...visualField('hero', 'heading2')} className="text-2xl sm:text-4xl font-bold text-[#1267E5] tracking-tight leading-tight mb-4">
                      {text('hero', 'heading2')}
                    </h2>
                    <p {...visualField('hero', 'body')} className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed mb-6 max-w-xl">
                      {text('hero', 'body')}
                    </p>
                    
                    {/* Metric pills for 1-Month Schedule */}
                    <div className="grid grid-cols-2 gap-3 w-full mb-6 pt-4 border-t border-gray-200">
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80 text-start">
                        <div {...visualField('hero', 'text')} className="flex items-center gap-1 text-[#1267E5] mb-1 font-bold text-xs">
                          <CalendarDays size={14} />{text('hero', 'text')}
                        </div>
                        <p {...visualField('hero', 'body2')} className="text-[11px] text-gray-600">{text('hero', 'body2')}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80 text-start">
                        <div {...visualField('hero', 'text2')} className="flex items-center gap-1 text-[#1267E5] mb-1 font-bold text-xs">
                          <Clock size={14} />{text('hero', 'text2')}
                        </div>
                        <p {...visualField('hero', 'body3')} className="text-[11px] text-gray-600">{text('hero', 'body3')}</p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full flex flex-col items-start"
                  >
                    <h1 {...visualField('hero', 'heading3')} className="text-4xl sm:text-6xl font-bold text-gray-950 tracking-tight leading-none mb-3">
                      {text('hero', 'heading3')}
                    </h1>
                    <h2 {...visualField('hero', 'heading4')} className="text-2xl sm:text-4xl font-bold text-[#1267E5] tracking-tight leading-tight mb-4">
                      {text('hero', 'heading4')}
                    </h2>
                    <p {...visualField('hero', 'body4')} className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed mb-6 max-w-xl">
                      {text('hero', 'body4')}
                    </p>

                    {/* Metric pills for Overall App Suite */}
                    <div className="grid grid-cols-2 gap-3 w-full mb-6 pt-4 border-t border-gray-200">
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80 text-start">
                        <div {...visualField('hero', 'text3')} className="flex items-center gap-1 text-[#1267E5] mb-1 font-bold text-xs">
                          <WifiOff size={14} />{text('hero', 'text3')}
                        </div>
                        <p {...visualField('hero', 'body5')} className="text-[11px] text-gray-600">{text('hero', 'body5')}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-xl border border-gray-200/80 text-start">
                        <div {...visualField('hero', 'text4')} className="flex items-center gap-1 text-[#10B981] mb-1 font-bold text-xs">
                          <Layers size={14} />{text('hero', 'text4')}
                        </div>
                        <p {...visualField('hero', 'body6')} className="text-[11px] text-gray-600">{text('hero', 'body6')}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Screen Mode Switcher Pills */}
              <div className="w-full bg-[#071B33] p-1.5 rounded-xl flex items-center gap-2 mb-8 border border-[#1267E5]/30">
                <button
                  type="button"
                  onClick={() => {
                    setPhoneScreen('schedule');
                    setActiveFeatureId('schedule');
                  }}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                    phoneScreen === 'schedule'
                      ? 'bg-[#86BF02] text-gray-950 shadow-md font-extrabold'
                      : 'text-blue-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <CalendarDays size={14} />
                  <span {...visualField('hero', 'label2')}>{text('hero', 'label2')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhoneScreen('home');
                    setActiveFeatureId('my-schedule');
                  }}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                    phoneScreen === 'home'
                      ? 'bg-[#1267E5] text-white shadow-md font-extrabold'
                      : 'text-blue-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Smartphone size={14} />
                  <span {...visualField('hero', 'label3')}>{text('hero', 'label3')}</span>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <Link {...visualField('hero', 'link2')}
                  to="/contact?intent=demo"
                  className="bg-[#EE1C25] hover:bg-[#D4151D] text-white text-center font-bold px-8 py-3.5 rounded-lg text-sm sm:text-base transition-colors shadow-lg shadow-[#EE1C25]/25 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {text('hero', 'link2')}
                </Link>
                <a {...visualField('hero', 'text5')}
                  href="#schedule-deep-dive"
                  className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-900 text-center font-bold px-6 py-3.5 rounded-lg text-sm sm:text-base transition-all whitespace-nowrap shadow-xs"
                >
                  {text('hero', 'text5')}
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Phone Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              data-aos="fade-left"
              data-aos-duration="850"
              data-aos-delay="150"
              className="lg:col-span-6 flex flex-col items-center justify-center"
            >
              
              {/* Interactive Phone Screen Title Bar Indicator */}
              <div className="mb-3 px-4 py-1.5 bg-gray-900/90 backdrop-blur-md text-white rounded-full text-xs font-mono flex items-center gap-2 border border-white/20 shadow-md">
                <span className="w-2 h-2 rounded-full bg-[#86BF02] animate-pulse" />
                <span {...visualField('hero', 'label4')}>{text('hero', 'label4')}</span>
                <span className="font-bold text-[#39BFF8] uppercase">
                  {phoneScreen === 'schedule' ? 'Schedule (August 2026)' : 'Home Panel'}
                </span>
              </div>

              {/* Ultra-realistic Smartphone Device Frame */}
              <div className="relative w-full max-w-[340px] sm:max-w-[390px] bg-[#071324] p-3 sm:p-4 rounded-[44px] shadow-2xl border-4 border-[#1E293B] ring-1 ring-white/20">
                
                {/* Phone Speaker & Camera Dynamic Island Notch */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-50 flex items-center justify-center pointer-events-none">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#111827] mr-2" />
                  <div className="w-2 h-2 rounded-full bg-[#0369A1]/60" />
                </div>

                {/* Inner Screen Canvas */}
                <div className="relative w-full bg-[#F4F7FB] rounded-[34px] overflow-hidden flex flex-col h-[670px] sm:h-[720px] border border-gray-300/40 text-gray-900 shadow-inner select-none">
                  
                  {/* Top Status Bar (Time, Wifi, Battery) */}
                  <div className="bg-[#002D70] text-white px-6 pt-3 pb-1 flex justify-between items-center text-[10px] font-mono z-40">
                    <span {...visualField('hero', 'label5')} className="font-bold">{text('hero', 'label5')}</span>
                    <div className="flex items-center gap-2">
                      <span {...visualField('hero', 'label6')}>{text('hero', 'label6')}</span>
                      <span {...visualField('hero', 'label7')}>{text('hero', 'label7')}</span>
                    </div>
                  </div>

                  {/* ========================================================================= */}
                  {/* VIEW A: SCHEDULE MONTH VIEW (EXACT REPLICA OF 2ND SCREENSHOT) */}
                  {/* ========================================================================= */}
                  {phoneScreen === 'schedule' && (
                    <div className="flex-1 flex flex-col overflow-hidden bg-white text-gray-900">
                      
                      {/* Top Header Bar */}
                      <div className="bg-[#002D70] text-white px-4 py-3 flex items-center justify-between shadow-md relative z-30">
                        <button 
                          type="button" 
                          onClick={() => setPhoneScreen('home')}
                          aria-label="Back to home" 
                          className="p-1.5 text-white hover:text-[#39BFF8] transition-colors rounded-lg active:bg-white/10"
                        >
                          <ChevronLeft size={22} />
                        </button>

                        <h3 {...visualField('hero', 'subheading')} className="font-bold text-base tracking-wide font-sans text-center">
                          {text('hero', 'subheading')}
                        </h3>

                        <div className="flex items-center gap-1">
                          <button 
                            type="button" 
                            onClick={() => setSelectedDay('19')}
                            aria-label="Refresh Schedule" 
                            title="Reset to 19 Aug"
                            className="p-1.5 text-white hover:text-[#39BFF8] transition-colors rounded-lg active:bg-white/10"
                          >
                            <RotateCw size={18} />
                          </button>
                          <button 
                            type="button" 
                            onClick={() => setFilterActive(!filterActive)}
                            aria-label="Filter" 
                            className={`p-1.5 rounded-lg transition-colors ${
                              filterActive ? 'bg-[#39BFF8] text-[#002D70]' : 'text-white hover:text-[#39BFF8]'
                            }`}
                          >
                            <Filter size={18} />
                          </button>
                        </div>
                      </div>

                      {/* Filter Overlay Bar (when filter is toggled) */}
                      {filterActive && (
                        <div className="bg-[#071B33] text-white px-4 py-2 flex items-center justify-between text-xs border-b border-[#1267E5]/30">
                          <span {...visualField('hero', 'label8')} className="font-mono text-blue-200">{text('hero', 'label8')}</span>
                          <div className="flex items-center gap-1">
                            <button {...visualField('hero', 'button')}
                              type="button"
                              onClick={() => setFilterAircraft('all')}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                filterAircraft === 'all' ? 'bg-[#86BF02] text-gray-950' : 'bg-white/10 text-white'
                              }`}
                            >
                              {text('hero', 'button')}
                            </button>
                            <button {...visualField('hero', 'button2')}
                              type="button"
                              onClick={() => setFilterAircraft('EP-SIM')}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                filterAircraft === 'EP-SIM' ? 'bg-[#86BF02] text-gray-950' : 'bg-white/10 text-white'
                              }`}
                            >
                              {text('hero', 'button2')}
                            </button>
                            <button {...visualField('hero', 'button3')}
                              type="button"
                              onClick={() => setFilterAircraft('EP-SIJ')}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                filterAircraft === 'EP-SIJ' ? 'bg-[#86BF02] text-gray-950' : 'bg-white/10 text-white'
                              }`}
                            >
                              {text('hero', 'button3')}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Month Title & Navigation Strip */}
                      <div className="px-4 py-2.5 flex items-center justify-between bg-white border-b border-gray-200">
                        <span {...visualField('hero', 'label9')} className="font-bold text-sm text-gray-900 font-sans">
                          {text('hero', 'label9')}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button {...visualField('hero', 'button4')}
                            type="button"
                            onClick={() => setSelectedDay('19')}
                            className="bg-white border border-gray-300 text-gray-700 text-xs px-2.5 py-1 rounded font-medium hover:bg-gray-50 active:scale-95 transition-all shadow-2xs"
                          >
                            {text('hero', 'button4')}
                          </button>
                          <button 
                            type="button"
                            aria-label="Previous month"
                            className="bg-white border border-gray-300 text-gray-700 p-1 rounded hover:bg-gray-50 active:scale-95 transition-all shadow-2xs"
                          >
                            <ChevronLeft size={14} />
                          </button>
                          <button 
                            type="button"
                            aria-label="Next month"
                            className="bg-white border border-gray-300 text-gray-700 p-1 rounded hover:bg-gray-50 active:scale-95 transition-all shadow-2xs"
                          >
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Day Name Columns (Sun Mon Tue Wed Thu Fri Sat) */}
                      <div className="grid grid-cols-7 text-center bg-white text-[11px] font-medium text-gray-700 py-1 border-b border-gray-200">
                        <span {...visualField('hero', 'label10')}>{text('hero', 'label10')}</span>
                        <span {...visualField('hero', 'label11')}>{text('hero', 'label11')}</span>
                        <span {...visualField('hero', 'label12')}>{text('hero', 'label12')}</span>
                        <span {...visualField('hero', 'label13')}>{text('hero', 'label13')}</span>
                        <span {...visualField('hero', 'label14')}>{text('hero', 'label14')}</span>
                        <span {...visualField('hero', 'label15')}>{text('hero', 'label15')}</span>
                        <span {...visualField('hero', 'label16')}>{text('hero', 'label16')}</span>
                      </div>

                      {/* Lime Green Calendar Grid (Exact reproduction of screenshot 2) */}
                      <div className="grid grid-cols-7 gap-[1px] bg-white border-b border-gray-300 relative z-10">
                        {augustDays.map((cell) => {
                          const isSelected = selectedDay === cell.display && cell.isCurrentMonth;
                          const isAug17 = cell.display === '17' && cell.isCurrentMonth;
                          const isAug19Default = cell.display === '19' && cell.isCurrentMonth;

                          return (
                            <button
                              key={cell.key}
                              type="button"
                              onClick={() => {
                                if (cell.isCurrentMonth) {
                                  handleSelectDay(cell.display);
                                }
                              }}
                              className={`h-9 sm:h-10 relative p-1 text-end flex flex-col justify-between transition-all select-none group ${
                                cell.isCurrentMonth
                                  ? 'bg-[#8CBD00] hover:brightness-105 active:scale-95'
                                  : 'bg-[#9ECE1A]/80 opacity-80'
                              } ${isSelected ? 'ring-2 ring-[#002D70] ring-inset z-10' : ''}`}
                            >
                              <div className="flex justify-end items-center w-full">
                                {isAug19Default || isSelected ? (
                                  <span className="w-5 h-5 rounded-full bg-[#002D70] text-white flex items-center justify-center text-[10px] font-bold shadow-xs transition-transform group-hover:scale-110">
                                    {cell.display}
                                  </span>
                                ) : (
                                  <span className={`text-[10px] font-bold pr-0.5 leading-none ${
                                    isAug17 ? 'text-[#EE1C25]' : 'text-gray-900'
                                  }`}>
                                    {cell.display}
                                  </span>
                                )}
                              </div>

                              {/* Red indicator line on day 17 */}
                              {isAug17 && (
                                <div className="w-full h-0.5 bg-[#EE1C25] mt-auto rounded-full" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Interactive Drag & Slide Animated Bottom Sheet */}
                      <div 
                        style={{ height: `${sheetHeight}px` }}
                        className={`absolute inset-x-0 bottom-0 bg-white rounded-t-2xl sm:rounded-t-3xl shadow-[0_-8px_30px_rgba(0,45,112,0.22)] border-t-2 border-[#002D70]/20 z-30 flex flex-col overflow-hidden ${
                          isDragging ? 'transition-none cursor-grabbing' : 'transition-[height] duration-300 ease-out'
                        }`}
                      >
                        {/* Draggable Handle Header Bar - Works with Mouse Drag and Touch */}
                        <div 
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerCancel={handlePointerUp}
                          className="w-full pt-2 pb-1.5 px-3.5 bg-gradient-to-b from-gray-50 to-white border-b border-gray-200 cursor-grab active:cursor-grabbing select-none flex flex-col items-center shrink-0 group relative hover:bg-gray-100/80 transition-colors"
                          title="Click & Drag up/down with mouse to adjust flight view"
                        >
                          {/* Visual Drag Handle Pill */}
                          <div className="w-12 h-1.5 bg-gray-300 rounded-full group-hover:bg-[#002D70] transition-colors mb-1.5" />
                          
                          <div className="w-full flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                              <span className="font-bold text-xs text-gray-900 font-sans">
                                <span {...visualField('hero', 'label17')}>{text('hero', 'label17')}</span>{selectedDay}<span {...visualField('hero', 'label18')}>{text('hero', 'label18')}</span>
                              </span>
                              <span className="text-[10px] text-gray-500 font-mono hidden sm:inline">
                                • {displayedFlights.length}<span {...visualField('hero', 'label19')}>{text('hero', 'label19')}</span>
                              </span>
                            </div>

                            {/* Center Drag Hint Pill */}
                            <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono bg-white px-2 py-0.5 rounded-md border border-gray-200 shadow-2xs group-hover:text-[#002D70]">
                              <GripHorizontal size={12} className="text-gray-400 group-hover:text-[#002D70]" />
                              <span {...visualField('hero', 'label20')} className="font-medium">{text('hero', 'label20')}</span>
                            </div>

                            {/* Snap Toggle Buttons */}
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSheetExpand();
                                }}
                                className="p-1 text-gray-500 hover:text-[#002D70] hover:bg-gray-200 rounded transition-colors"
                                title={sheetHeight > 400 ? 'Collapse sheet' : 'Expand full screen'}
                              >
                                {sheetHeight > 400 ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Selected Date Summary & Filter Strip */}
                        <div className="px-3.5 py-1.5 flex items-center justify-between text-xs text-gray-600 font-mono bg-blue-50/60 border-b border-blue-100 shrink-0">
                          <div className="flex items-center gap-2">
                            <span {...visualField('hero', 'label21')} className="text-gray-700 font-bold">{text('hero', 'label21')}</span>
                            <span {...visualField('hero', 'label22')} className="text-[11px] px-1.5 py-0.2 bg-[#002D70] text-white rounded font-bold">
                              {text('hero', 'label22')}
                            </span>
                          </div>
                          <span className="text-[#10B981] font-bold text-[11px]">
                            {displayedFlights.length}<span {...visualField('hero', 'label23')}>{text('hero', 'label23')}</span>
                          </span>
                        </div>

                        {/* Animated Flights List Container */}
                        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5 scrollbar-thin">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={`${selectedDay}-${filterAircraft}`}
                              initial={{ y: 35, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -20, opacity: 0 }}
                              transition={{ duration: 0.22, ease: "easeOut" }}
                              className="space-y-1.5"
                            >
                              {displayedFlights.map((fl) => (
                                <button
                                  key={fl.flightNo}
                                  type="button"
                                  onClick={() => setSelectedFlight(fl)}
                                  className="w-full text-start bg-white hover:bg-gray-50 active:bg-blue-50/50 p-2.5 rounded-xl border border-gray-200/90 shadow-2xs transition-all relative overflow-hidden group flex flex-col gap-1.5 select-none"
                                >
                                  {/* Left Colored Accent Bar */}
                                  <div 
                                    className="absolute top-0 left-0 bottom-0 w-1" 
                                    style={{ backgroundColor: fl.accentColor }} 
                                  />

                                  {/* Line 1: Flight No, Dep/Arr UTC times, Tail Registration */}
                                  <div className="flex items-center justify-between text-xs pl-2">
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-[#002D70] font-mono text-sm">
                                        {fl.flightNo}
                                      </span>
                                      <span className="text-gray-500 font-mono text-[11px]">
                                        {fl.depTime} <strong className="text-gray-900">{fl.depAirport}</strong>
                                      </span>
                                      <Plane size={10} className="text-gray-400 rotate-90" />
                                      <span className="text-gray-500 font-mono text-[11px]">
                                        <strong className="text-gray-900">{fl.arrAirport}</strong> {fl.arrTime}
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-1.5 text-gray-500 text-[11px] font-mono">
                                      <span className="font-bold text-gray-800 bg-gray-100 px-1.5 py-0.5 rounded">
                                        {fl.aircraft}
                                      </span>
                                      <ChevronRight size={13} className="text-gray-400 group-hover:text-gray-900 group-hover:translate-x-0.5 transition-all" />
                                    </div>
                                  </div>

                                  {/* Line 2: Crew Assignments */}
                                  <div className="flex items-center gap-1 text-[10px] text-gray-600 font-mono pl-2 truncate">
                                    <Plane size={10} className="text-gray-400 shrink-0" />
                                    <span {...visualField('hero', 'label24')} className="text-gray-400 font-bold">{text('hero', 'label24')}</span>
                                    <span className="text-gray-700 tracking-tighter truncate font-semibold">
                                      {fl.crew}
                                    </span>
                                  </div>
                                </button>
                              ))}
                            </motion.div>
                          </AnimatePresence>
                        </div>

                      </div>

                      {/* Flight Details Modal inside phone */}
                      {selectedFlight && (
                        <div className="absolute inset-x-0 bottom-0 bg-[#071B33] text-white p-4 rounded-t-3xl shadow-2xl border-t border-[#1267E5]/40 z-40 animate-in slide-in-from-bottom duration-200">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span {...visualField('hero', 'label25')} className="text-[10px] font-mono text-[#39BFF8] uppercase">{text('hero', 'label25')}</span>
                              <h4 className="text-lg font-bold text-white font-mono">
                                <span {...visualField('hero', 'cardTitle')}>{text('hero', 'cardTitle')}</span>{selectedFlight.flightNo} • {selectedFlight.aircraft}
                              </h4>
                            </div>
                            <button {...visualField('hero', 'button5')}
                              type="button"
                              onClick={() => setSelectedFlight(null)}
                              className="text-xs bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 rounded-full font-mono"
                            >
                              {text('hero', 'button5')}
                            </button>
                          </div>

                          <div className="bg-[#002D70]/80 p-2.5 rounded-xl border border-white/10 text-xs font-mono space-y-1 mb-2">
                            <div className="flex justify-between">
                              <span {...visualField('hero', 'label26')} className="text-gray-300">{text('hero', 'label26')}</span>
                              <span className="font-bold text-white">{selectedFlight.depAirport} ➔ {selectedFlight.arrAirport}</span>
                            </div>
                            <div className="flex justify-between">
                              <span {...visualField('hero', 'label27')} className="text-gray-300">{text('hero', 'label27')}</span>
                              <span className="text-white">{selectedFlight.depTime}<span {...visualField('hero', 'label28')}>{text('hero', 'label28')}</span>{selectedFlight.arrTime}</span>
                            </div>
                            <div className="flex justify-between">
                              <span {...visualField('hero', 'label29')} className="text-gray-300">{text('hero', 'label29')}</span>
                              <span className="text-[#10B981] font-bold">{selectedFlight.status}</span>
                            </div>
                          </div>

                          <div className="text-[10px] font-mono text-gray-300">
                            <span {...visualField('hero', 'label30')} className="text-[#39BFF8] block font-bold mb-0.5">{text('hero', 'label30')}</span>
                            <p className="bg-black/30 p-1.5 rounded border border-white/5 break-all text-blue-100">
                              {selectedFlight.crew}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Floating Action Button (Bell) */}
                      <button
                        type="button"
                        onClick={() => setActiveFeatureId('notifications')}
                        aria-label="Open notifications"
                        className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-[#002D70] hover:bg-[#1267E5] text-white shadow-xl flex items-center justify-center z-30 transition-transform active:scale-95 border-2 border-white"
                      >
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#EE1C25] border-2 border-[#002D70]" />
                      </button>

                    </div>
                  )}

                  {/* ========================================================================= */}
                  {/* VIEW B: HOME & CREW PANEL VIEW (EXACT REPLICA OF 1ST SCREENSHOT) */}
                  {/* ========================================================================= */}
                  {phoneScreen === 'home' && (
                    <div className="flex-1 flex flex-col overflow-hidden bg-[#F4F7FB]">
                      
                      {/* Header Bar - Exactly as in the 1st user screenshot */}
                      <div className="bg-[#002D70] text-white px-5 pt-3 pb-6 flex items-center justify-between shadow-md relative z-20">
                        <button type="button" aria-label="Menu" className="p-1 text-white hover:text-[#39BFF8] transition-colors">
                          <Menu size={20} />
                        </button>

                        <div className="flex flex-col items-center">
                          <span {...visualField('hero', 'label31')} className="font-extrabold text-lg tracking-wider font-sans leading-none">{text('hero', 'label31')}</span>
                          <span {...visualField('hero', 'label32')} className="text-[9px] font-mono text-blue-200 tracking-widest mt-0.5">{text('hero', 'label32')}</span>
                        </div>

                        <button 
                          type="button" 
                          onClick={() => setActiveFeatureId('notifications')}
                          aria-label="Notifications" 
                          className="p-1 text-white hover:text-[#39BFF8] relative"
                        >
                          <Bell size={20} />
                          <span className="absolute top-0 right-0 w-2 h-2 bg-[#EE1C25] rounded-full ring-2 ring-[#002D70]" />
                        </button>
                      </div>

                      {/* Profile Strip - Below Header */}
                      <div className="bg-[#002D70] px-5 pb-5 pt-1 text-white flex items-center justify-between relative z-10 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div {...visualField('hero', 'text6')} className="w-10 h-10 rounded-full bg-[#071B33] border border-white/20 flex items-center justify-center font-bold text-sm text-white">
                              {text('hero', 'text6')}
                            </div>
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#10B981] border-2 border-[#002D70] rounded-full" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span {...visualField('hero', 'label33')} className="text-xs font-semibold">{text('hero', 'label33')}</span>
                              <span className="w-1 h-1 rounded-full bg-white/40" />
                              <span {...visualField('hero', 'label34')} className="text-[10px] text-[#10B981] bg-[#10B981]/20 px-1.5 py-0.2 rounded-full font-medium">{text('hero', 'label34')}</span>
                            </div>
                          </div>
                        </div>
                        <span {...visualField('hero', 'label35')} className="bg-[#071B33]/80 border border-white/10 text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-md text-blue-200">
                          {text('hero', 'label35')}
                        </span>
                      </div>

                      {/* Scrollable Screen Content */}
                      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 relative z-10 scrollbar-none">
                        
                        {/* Active Flight Preview Card */}
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200/90 relative overflow-hidden">
                          <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#10B981]" />
                          
                          <div className="flex justify-between items-center mb-2 pl-2">
                            <div className="flex items-center gap-1.5">
                              <span className="w-1 h-3.5 bg-[#10B981] rounded-full inline-block" />
                              <span {...visualField('hero', 'label36')} className="text-base font-bold text-[#10B981]">{text('hero', 'label36')}</span>
                            </div>
                            <span {...visualField('hero', 'label37')} className="bg-emerald-50 text-[#10B981] text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-200">
                              {text('hero', 'label37')}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pl-2 my-2">
                            <div className="text-start">
                              <span {...visualField('hero', 'label38')} className="text-sm font-bold text-gray-900 block">{text('hero', 'label38')}</span>
                              <span {...visualField('hero', 'label39')} className="text-[10px] text-gray-500 font-mono uppercase">{text('hero', 'label39')}</span>
                            </div>

                            <div className="flex-1 flex flex-col items-center px-3">
                              <Plane size={14} className="text-[#10B981] rotate-90 my-0.5" />
                              <div className="w-full border-t border-dashed border-gray-300" />
                            </div>

                            <div className="text-end">
                              <span {...visualField('hero', 'label40')} className="text-sm font-bold text-gray-900 block">{text('hero', 'label40')}</span>
                              <span {...visualField('hero', 'label41')} className="text-[10px] text-gray-500 font-mono uppercase">{text('hero', 'label41')}</span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono pt-2 border-t border-gray-100 pl-2">
                            <div className="flex items-center gap-1">
                              <Plane size={11} className="text-gray-400" />
                              <span {...visualField('hero', 'label42')}>{text('hero', 'label42')}</span>
                            </div>
                            <span {...visualField('hero', 'label43')}>{text('hero', 'label43')}</span>
                          </div>
                        </div>

                        {/* App Feature Blocks List */}
                        <div className="space-y-2.5">
                          {appFeatures.slice(0, 6).map((feat) => {
                            const IconComp = feat.icon;
                            const isSelected = feat.id === activeFeatureId;

                            return (
                              <button
                                key={feat.id}
                                type="button"
                                onClick={() => {
                                  setActiveFeatureId(feat.id);
                                  if (feat.id === 'schedule') {
                                    setPhoneScreen('schedule');
                                  }
                                }}
                                className={`w-full bg-white rounded-2xl p-3 sm:p-3.5 shadow-sm border transition-all text-start flex items-center justify-between relative overflow-hidden group ${
                                  isSelected 
                                    ? 'border-[#1267E5] ring-2 ring-[#1267E5]/30 shadow-md' 
                                    : 'border-gray-200/80 hover:border-gray-300 hover:shadow-xs'
                                }`}
                              >
                                {/* Left colored border strip */}
                                <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${feat.borderAccent.replace('border-l-', 'bg-')}`} />

                                <div className="flex items-center gap-3 pl-2">
                                  {/* Soft rounded icon box */}
                                  <div className={`w-10 h-10 rounded-xl ${feat.iconBg} flex items-center justify-center shrink-0`}>
                                    <IconComp size={18} />
                                  </div>

                                  <div className="pr-2">
                                    <div className="flex items-center gap-1.5">
                                      <h3 {...visualMember(feat, "name")} className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">
                                        {feat.name}
                                      </h3>
                                      {feat.id === 'schedule' && (
                                        <span {...visualField('hero', 'label44')} className="bg-[#86BF02]/20 text-[#86BF02] text-[9px] font-bold px-1.5 rounded">
                                          {text('hero', 'label44')}
                                        </span>
                                      )}
                                    </div>
                                    <p {...visualMember(feat, "shortDesc")} className="text-[10px] text-gray-500 leading-tight mt-0.5 line-clamp-1">
                                      {feat.shortDesc}
                                    </p>
                                  </div>
                                </div>

                                <ChevronRight size={14} className="text-gray-400 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                              </button>
                            );
                          })}
                        </div>

                      </div>

                      {/* Floating Action Button */}
                      <button
                        type="button"
                        onClick={() => setActiveFeatureId('notifications')}
                        aria-label="Open notifications"
                        className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-[#002D70] hover:bg-[#1267E5] text-white shadow-xl flex items-center justify-center z-30 transition-transform active:scale-95 border-2 border-white"
                      >
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#EE1C25] border-2 border-[#002D70]" />
                      </button>

                    </div>
                  )}

                  {/* Phone Bottom Gesture Bar Indicator */}
                  <div className="bg-transparent py-2 flex justify-center z-20">
                    <div className="w-28 h-1 bg-gray-400/60 rounded-full" />
                  </div>

                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>
    ),

    'schedule-deep-dive': (
      <section id="schedule-deep-dive" className="relative isolate py-20 sm:py-28 overflow-hidden">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('schedule-deep-dive', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#86BF02]/15 text-[#5e8700] border border-[#86BF02]/30 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              <CalendarDays size={13} className="text-[#5e8700]" />{text('schedule-deep-dive', 'label')}
            </span>
            <h2 {...visualField('schedule-deep-dive', 'heading')} className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-950 mb-6">
              {text('schedule-deep-dive', 'heading')}
            </h2>
            <p {...visualField('schedule-deep-dive', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
              {text('schedule-deep-dive', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="0"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#86BF02]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#86BF02]/15 text-[#5e8700] flex items-center justify-center mb-4 border border-[#86BF02]/25">
                  <Calendar size={20} />
                </div>
                <h3 {...visualField('schedule-deep-dive', 'subheading')} className="text-lg font-bold text-gray-900 mb-2">{text('schedule-deep-dive', 'subheading')}</h3>
                <p {...visualField('schedule-deep-dive', 'body2')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('schedule-deep-dive', 'body2')}
                </p>
              </div>
              <span {...visualField('schedule-deep-dive', 'label2')} className="text-[10px] font-mono text-[#5e8700] mt-4 uppercase font-bold tracking-wider">{text('schedule-deep-dive', 'label2')}</span>
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="100"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#1267E5]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 text-[#1267E5] flex items-center justify-center mb-4 border border-[#1267E5]/20">
                  <Clock size={20} />
                </div>
                <h3 {...visualField('schedule-deep-dive', 'subheading2')} className="text-lg font-bold text-gray-900 mb-2">{text('schedule-deep-dive', 'subheading2')}</h3>
                <p {...visualField('schedule-deep-dive', 'body3')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('schedule-deep-dive', 'body3')}
                </p>
              </div>
              <span {...visualField('schedule-deep-dive', 'label3')} className="text-[10px] font-mono text-[#1267E5] mt-4 uppercase font-bold tracking-wider">{text('schedule-deep-dive', 'label3')}</span>
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="200"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#8B5CF6]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/10 text-[#8B5CF6] flex items-center justify-center mb-4 border border-[#8B5CF6]/20">
                  <Users size={20} />
                </div>
                <h3 {...visualField('schedule-deep-dive', 'subheading3')} className="text-lg font-bold text-gray-900 mb-2">{text('schedule-deep-dive', 'subheading3')}</h3>
                <p {...visualField('schedule-deep-dive', 'body4')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('schedule-deep-dive', 'body4')}
                </p>
              </div>
              <span {...visualField('schedule-deep-dive', 'label4')} className="text-[10px] font-mono text-[#8B5CF6] mt-4 uppercase font-bold tracking-wider">{text('schedule-deep-dive', 'label4')}</span>
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="300"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#10B981]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center mb-4 border border-[#10B981]/20">
                  <Plane size={20} />
                </div>
                <h3 {...visualField('schedule-deep-dive', 'subheading4')} className="text-lg font-bold text-gray-900 mb-2">{text('schedule-deep-dive', 'subheading4')}</h3>
                <p {...visualField('schedule-deep-dive', 'body5')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('schedule-deep-dive', 'body5')}
                </p>
              </div>
              <span {...visualField('schedule-deep-dive', 'label5')} className="text-[10px] font-mono text-[#10B981] mt-4 uppercase font-bold tracking-wider">{text('schedule-deep-dive', 'label5')}</span>
            </div>

          </div>

        </div>
      </section>
    ),

    'mobile-features': (
      <section id="mobile-features" className="relative isolate py-20 sm:py-28 overflow-hidden">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('mobile-features', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              <Sparkles size={12} className="text-[#1267E5]" />{text('mobile-features', 'label')}
            </span>
            <h2 {...visualField('mobile-features', 'heading')} className="text-3xl sm:text-5xl font-bold text-gray-950 tracking-tight mb-6">
              {text('mobile-features', 'heading')}
            </h2>
            <p {...visualField('mobile-features', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
              {text('mobile-features', 'body')}
            </p>
          </div>

          {/* Feature Details Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {appFeatures.map((feature, idx) => {
              const IconComponent = feature.icon;
              const isCurrent = feature.id === activeFeatureId;

              return (
                <div
                  key={feature.id}
                  id={`feature-${feature.id}`}
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay={(idx % 3) * 100}
                  className={`bg-white/85 backdrop-blur-md rounded-2xl sm:rounded-3xl p-7 border transition-all flex flex-col justify-between shadow-xs relative overflow-hidden group hover:shadow-lg ${
                    isCurrent 
                      ? 'border-[#86BF02] shadow-lg ring-2 ring-[#86BF02]/30' 
                      : 'border-gray-200/80 hover:border-gray-300'
                  }`}
                >
                  {/* Left colored decorative strip */}
                  <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${feature.borderAccent.replace('border-l-', 'bg-')}`} />

                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-5 pl-2">
                      <div className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center shadow-xs`}>
                        <IconComponent size={22} />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-gray-400 font-bold">
                        <span {...visualField('mobile-features', 'label2')}>{text('mobile-features', 'label2')}</span>{idx + 1}
                      </span>
                    </div>

                    <div className="pl-2 mb-4">
                      <span {...visualMember(feature, "badge")} className="text-[10px] font-mono tracking-wider font-bold uppercase text-[#1267E5] block mb-1">
                        {feature.badge}
                      </span>
                      <h3 {...visualMember(feature, "name")} className="text-xl font-bold text-gray-900 tracking-tight">
                        {feature.name}
                      </h3>
                    </div>

                    <p {...visualMember(feature, "fullDesc")} className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 pl-2">
                      {feature.fullDesc}
                    </p>

                    {/* Capabilities list */}
                    <div className="border-t border-gray-200/80 pt-5 mb-6 pl-2">
                      <span {...visualField('mobile-features', 'label3')} className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-3 font-bold">
                        {text('mobile-features', 'label3')}
                      </span>
                      <ul className="space-y-2">
                        {feature.capabilities.map((cap, cIdx) => (
                          <li key={cIdx} className="text-xs text-gray-700 flex items-start gap-2">
                            <CheckCircle2 size={13} className="text-[#10B981] shrink-0 mt-0.5" />
                            <span {...visualMember(feature, "capabilities." + cIdx)}>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Operational Value Box */}
                  <div className="bg-white/90 rounded-xl p-3.5 border border-gray-200/80 text-start pl-3.5 shadow-2xs">
                    <span {...visualField('mobile-features', 'label4')} className="text-[9px] font-mono tracking-widest text-[#1267E5] font-bold block uppercase mb-1">
                      {text('mobile-features', 'label4')}
                    </span>
                    <p {...visualMember(feature, "operationalValue")} className="text-xs text-gray-600 italic leading-relaxed">
                      {feature.operationalValue}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>
    ),

    'architecture': (
      <section id="architecture" className="relative isolate py-20 sm:py-28 overflow-hidden">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full">
          
          <div 
            data-aos="fade-up"
            data-aos-duration="700"
            className="max-w-3xl mb-16 text-start"
          >
            <span {...visualField('architecture', 'label')} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1267E5]/10 text-[#1267E5] border border-[#1267E5]/20 rounded-lg text-xs font-bold uppercase tracking-widest mb-4 font-mono">
              <ShieldCheck size={12} className="text-[#1267E5]" />{text('architecture', 'label')}
            </span>
            <h2 {...visualField('architecture', 'heading')} className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-950 mb-6">
              {text('architecture', 'heading')}
            </h2>
            <p {...visualField('architecture', 'body')} className="text-base sm:text-lg text-gray-700 leading-relaxed">
              {text('architecture', 'body')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="0"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#1267E5]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 text-[#1267E5] flex items-center justify-center mb-4 border border-[#1267E5]/20">
                  <WifiOff size={20} />
                </div>
                <h3 {...visualField('architecture', 'subheading')} className="text-base sm:text-lg font-bold text-gray-900 mb-2">{text('architecture', 'subheading')}</h3>
                <p {...visualField('architecture', 'body2')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('architecture', 'body2')}
                </p>
              </div>
              <span {...visualField('architecture', 'label2')} className="text-[10px] font-mono text-[#1267E5] mt-4 uppercase font-bold tracking-wider">{text('architecture', 'label2')}</span>
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="100"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#1267E5]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 text-[#1267E5] flex items-center justify-center mb-4 border border-[#1267E5]/20">
                  <ShieldCheck size={20} />
                </div>
                <h3 {...visualField('architecture', 'subheading2')} className="text-base sm:text-lg font-bold text-gray-900 mb-2">{text('architecture', 'subheading2')}</h3>
                <p {...visualField('architecture', 'body3')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('architecture', 'body3')}
                </p>
              </div>
              <span {...visualField('architecture', 'label3')} className="text-[10px] font-mono text-[#1267E5] mt-4 uppercase font-bold tracking-wider">{text('architecture', 'label3')}</span>
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="200"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#1267E5]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 text-[#1267E5] flex items-center justify-center mb-4 border border-[#1267E5]/20">
                  <Clock size={20} />
                </div>
                <h3 {...visualField('architecture', 'subheading3')} className="text-base sm:text-lg font-bold text-gray-900 mb-2">{text('architecture', 'subheading3')}</h3>
                <p {...visualField('architecture', 'body4')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('architecture', 'body4')}
                </p>
              </div>
              <span {...visualField('architecture', 'label4')} className="text-[10px] font-mono text-[#1267E5] mt-4 uppercase font-bold tracking-wider">{text('architecture', 'label4')}</span>
            </div>

            <div 
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="300"
              className="bg-white/85 backdrop-blur-md border border-[#1267E5]/15 hover:border-[#1267E5]/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#1267E5]/10 text-[#1267E5] flex items-center justify-center mb-4 border border-[#1267E5]/20">
                  <Download size={20} />
                </div>
                <h3 {...visualField('architecture', 'subheading4')} className="text-base sm:text-lg font-bold text-gray-900 mb-2">{text('architecture', 'subheading4')}</h3>
                <p {...visualField('architecture', 'body5')} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {text('architecture', 'body5')}
                </p>
              </div>
              <span {...visualField('architecture', 'label5')} className="text-[10px] font-mono text-[#1267E5] mt-4 uppercase font-bold tracking-wider">{text('architecture', 'label5')}</span>
            </div>

          </div>

        </div>
      </section>
    ),

    'apps-cta': (
      <section id="apps-cta" className="relative isolate py-20 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto w-full pointer-events-auto">
        <div 
          data-aos="zoom-in"
          data-aos-duration="700"
          className="aviation-cta-bg rounded-3xl p-8 sm:p-16 text-white text-center relative overflow-hidden flex flex-col items-center shadow-2xl border border-[#1267E5]/30"
        >
          <div className="relative z-10 max-w-3xl flex flex-col items-center">
            <span {...visualField('apps-cta', 'label')} className="text-xs font-bold text-[#39BFF8] uppercase tracking-widest mb-4 font-mono">
              {text('apps-cta', 'label')}
            </span>
            <h2 {...visualField('apps-cta', 'heading')} className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight leading-tight text-white">
              {text('apps-cta', 'heading')}
            </h2>
            <p {...visualField('apps-cta', 'body')} className="text-base sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed mb-10">
              {text('apps-cta', 'body')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full mb-8">
              <Link {...visualField('apps-cta', 'link')}
                to="/contact?intent=demo" 
                className="w-full sm:w-auto bg-[#EE1C25] text-white font-bold px-8 py-3.5 rounded-lg text-base hover:bg-[#D4151D] transition-colors shadow-lg shadow-[#EE1C25]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {text('apps-cta', 'link')}
              </Link>
              <Link {...visualField('apps-cta', 'link2')}
                to="/products"
                className="w-full sm:w-auto text-white font-semibold text-sm sm:text-base hover:underline border border-white/30 hover:bg-white/10 px-8 py-3.5 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {text('apps-cta', 'link2')}
              </Link>
            </div>
            <p {...visualField('apps-cta', 'body2')} className="text-xs font-mono text-[#AFC0D2] uppercase tracking-widest">
              {text('apps-cta', 'body2')}
            </p>
          </div>
        </div>
      </section>
    ),

  };
  const order = new Set([...saved.keys(), ...APPS_CONTENT.sections.map(({ id }) => id)]);
  const visible = [...order].filter((id) => Object.hasOwn(blocks, id) && saved.get(id)?.visible !== false);
  return (
    <MotionConfig reducedMotion="user">
      <div id="our-apps-page" className="our-apps-page w-full min-h-screen font-sans text-gray-900 pointer-events-auto">
        {visible.map((id) => <Fragment key={id}>{blocks[id]}</Fragment>)}
      </div>
    </MotionConfig>
  );
}
