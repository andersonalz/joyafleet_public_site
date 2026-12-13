import type { ContentDocument, ContentLocale } from './site-contract';

interface SearchCopy {
  title: string;
  description: string;
  heading: string;
  heading2?: string;
}

const COPY: Record<string, Record<ContentLocale, SearchCopy>> = {
  '/': {
    en: { title: 'Flight Operations Software for Airlines | JoyaFleet', heading: 'Flight Operations Software', heading2: 'for Airline Teams',
      description: 'JoyaFleet flight operations software connects airline scheduling, crew coordination, dispatch and reporting in one workspace.' },
    fa: { title: 'نرم‌افزار عملیات پرواز برای ایرلاین‌ها | جویا فلیت', heading: 'نرم‌افزار عملیات پرواز', heading2: 'برای تیم‌های ایرلاین',
      description: 'نرم‌افزار عملیات پرواز جویا فلیت برنامه‌ریزی پرواز، هماهنگی خدمه، دیسپچ و گزارش‌گیری را در یک محیط مشترک به هم متصل می‌کند.' },
  },
  '/products': {
    en: { title: 'Aviation Fleet Management Software and Modules | JoyaFleet', heading: 'Aviation Fleet Management Software', heading2: 'and Connected Modules',
      description: 'Explore JoyaFleet aviation fleet management software and its modules for scheduling, dispatch, crew, maintenance and reporting.' },
    fa: { title: 'نرم‌افزار مدیریت ناوگان هوایی و ماژول‌ها | جویا فلیت', heading: 'نرم‌افزار مدیریت ناوگان هوایی', heading2: 'و ماژول‌های متصل',
      description: 'ماژول‌های نرم‌افزار مدیریت ناوگان هوایی جویا فلیت برای برنامه‌ریزی پرواز، دیسپچ، خدمه، نگهداری و گزارش‌گیری را بررسی کنید.' },
  },
  '/products/flight-scheduling': {
    en: { title: 'Airline Scheduling Software | JoyaFleet', heading: 'Airline Scheduling Software',
      description: 'Airline scheduling software for managing recurring and ad-hoc flights, aircraft assignments and schedule updates.' },
    fa: { title: 'نرم‌افزار برنامه‌ریزی پرواز ایرلاین | جویا فلیت', heading: 'نرم‌افزار برنامه‌ریزی پرواز ایرلاین',
      description: 'برنامهٔ پروازهای دوره‌ای و موردی، تخصیص هواپیما و تغییرات برنامه را با نرم‌افزار برنامه‌ریزی پرواز مدیریت کنید.' },
  },
  '/products/operations-dispatch': {
    en: { title: 'Flight Dispatch Software | JoyaFleet', heading: 'Flight Dispatch Software',
      description: 'Flight dispatch software that connects trip information, dispatch workflows and operational flight records.' },
    fa: { title: 'نرم‌افزار دیسپچ و عملیات پرواز | جویا فلیت', heading: 'نرم‌افزار دیسپچ پرواز',
      description: 'با نرم‌افزار دیسپچ پرواز، اطلاعات سفر، گردش کار دیسپچ و سوابق عملیاتی پرواز را در یک محیط دنبال کنید.' },
  },
  '/products/crew-management-ftl': {
    en: { title: 'Crew Scheduling Software for Airlines | JoyaFleet', heading: 'Crew Scheduling Software for Airlines',
      description: 'Use crew scheduling software for airlines to coordinate duty rosters, crew assignments, qualifications and flight-time limitations.' },
    fa: { title: 'نرم‌افزار برنامه‌ریزی و مدیریت خدمه پرواز | جویا فلیت', heading: 'نرم‌افزار برنامه‌ریزی خدمه پرواز',
      description: 'برنامهٔ کاری و تخصیص خدمه پرواز، صلاحیت‌ها و محدودیت‌های زمان خدمت را در یک محیط هماهنگ کنید.' },
  },
  '/products/fleet-maintenance': {
    en: { title: 'Aircraft Maintenance Software for Airlines | JoyaFleet', heading: 'Aircraft Maintenance Software for Airlines',
      description: 'Use aircraft maintenance software to view aircraft availability, scheduled maintenance and aircraft-on-ground periods alongside the flying schedule.' },
    fa: { title: 'نرم‌افزار نگهداری هواپیما و برنامه‌ریزی ناوگان | جویا فلیت', heading: 'نرم‌افزار نگهداری هواپیما و برنامه‌ریزی ناوگان',
      description: 'در نرم‌افزار نگهداری هواپیما، دسترس‌پذیری ناوگان، تعمیرات برنامه‌ای و دوره‌های زمین‌گیری را کنار برنامهٔ پرواز ببینید.' },
  },
  '/products/reporting-analytics': {
    en: { title: 'Airline Reporting and Analytics Software | JoyaFleet', heading: 'Airline Reporting and Analytics Software',
      description: 'Airline reporting and analytics software for building configurable reports from flight, fleet, crew and operational records.' },
    fa: { title: 'نرم‌افزار گزارش‌گیری و تحلیل عملیات پرواز | جویا فلیت', heading: 'نرم‌افزار گزارش‌گیری و تحلیل عملیات پرواز',
      description: 'اطلاعات پرواز، ناوگان و خدمه را با نرم‌افزار گزارش‌گیری عملیات پرواز به گزارش‌های قابل تنظیم و الگوهای تکرارشونده تبدیل کنید.' },
  },
  '/products/integrations': {
    en: { title: 'Airline Operations Software Integrations | JoyaFleet', heading: 'Airline Operations Software Integrations',
      description: 'Explore how JoyaFleet connects to selected airline operations systems and how integration scope is defined for each deployment.' },
    fa: { title: 'یکپارچه‌سازی سامانه‌های عملیات پرواز | جویا فلیت', heading: 'یکپارچه‌سازی سامانه‌های عملیات پرواز',
      description: 'اتصال جویا فلیت به سامانه‌های منتخب عملیات پرواز را بررسی کنید و محدودهٔ تبادل اطلاعات را متناسب با نیازتان مشخص کنید.' },
  },
  '/solutions': {
    en: { title: 'Software for Charter and Scheduled Airlines | JoyaFleet', heading: 'Airline Operations Software by Operator Type',
      description: 'Explore charter airline software and workflows for scheduled, cargo and business aviation operators.' },
    fa: { title: 'نرم‌افزار مدیریت ایرلاین و اپراتورهای چارتر | جویا فلیت', heading: 'راهکارهای نرم‌افزاری مدیریت ایرلاین',
      description: 'نرم‌افزار مدیریت ایرلاین و گردش کارهای پیشنهادی برای اپراتورهای چارتر، پرواز برنامه‌ای و باربری را بررسی کنید.' },
  },
};

export function withSearchCopy(path: string, locale: ContentLocale, document: ContentDocument, baseline?: ContentDocument): ContentDocument {
  const copy = COPY[path]?.[locale];
  if (!copy || !baseline) return document;
  const hero = baseline.sections.find(section => section.id === 'hero');
  const isDefault = (value: unknown, original: unknown) => value === undefined || value === original;
  const intro = path === '/' && locale === 'en' ? 'description' : 'body';
  const subtitle = path === '/' ? 'subtitle' : 'heading2';

  return {
    ...document,
    title: isDefault(document.title, baseline.title) ? copy.title : document.title,
    description: isDefault(document.description, baseline.description) ? copy.description : document.description,
    sections: document.sections.map(section => {
      if (section.id !== 'hero' || !hero) return section;
      const fields = { ...section.fields };
      for (const [field, value] of Object.entries({ heading: copy.heading, [intro]: copy.description, [subtitle]: copy.heading2 })) {
        if (value !== undefined && isDefault(fields[field], hero.fields[field])) fields[field] = value;
      }
      return { ...section, fields };
    }),
  };
}
