import type { ContentLocale, ImageContent } from './site-contract';

const screenshots: Record<string, {
  width: number;
  height: number;
  webp: boolean;
  en: string;
  fa: string;
  legacyPersianAlt?: readonly string[];
}> = {
  "crew-planning": { width: 1920, height: 900, webp: true, en: "Crew roster calendar with color-coded assignments", fa: "تقویم برنامهٔ خدمه با مأموریت‌های رنگ‌بندی‌شده",
    legacyPersianAlt: ["نمای مدیریت خدمه و محدودیت زمان پرواز در جویا فلیت","نمای برنامه‌ریزی خدمهٔ جویا فلیت"] },
  "fleet-maintenance": { width: 1920, height: 902, webp: true, en: "Aircraft availability timeline with maintenance periods highlighted", fa: "خط زمانی دسترس‌پذیری هواپیماها با بازه‌های مشخص نگهداری",
    legacyPersianAlt: ["نمای نگهداری ناوگان در جویا فلیت","نمای ناوگان و نگهداری جویا فلیت"] },
  "flight-scheduling": { width: 1920, height: 909, webp: true, en: "Flight schedule timeline with flights arranged by aircraft and time", fa: "خط زمانی برنامهٔ پرواز با پروازهای مرتب‌شده بر اساس هواپیما و زمان",
    legacyPersianAlt: ["نمای برنامه‌ریزی پرواز در جویا فلیت","نرم‌افزار برنامه‌ریزی پرواز"] },
  "flight-watch": { width: 1920, height: 908, webp: true, en: "Flight Watch table with color-coded statuses and a flight details panel", fa: "جدول پایش پرواز با وضعیت‌های رنگ‌بندی‌شده و پنل جزئیات پرواز",
    legacyPersianAlt: ["نمای عملیات و دیسپچ در جویا فلیت"] },
  "operations-trip-management": { width: 1919, height: 907, webp: true, en: "Operations flight table beside the trip management panel", fa: "جدول پروازهای عملیاتی در کنار پنل مدیریت سفر",
    legacyPersianAlt: ["نمای مدیریت سفر چندمرحله‌ای"] },
  "recurring-schedule": { width: 1920, height: 909, webp: true, en: "Recurring schedule dialog showing dates and flight rows", fa: "پنجرهٔ برنامهٔ تکرارشونده با تاریخ‌ها و ردیف‌های پرواز",
    legacyPersianAlt: ["نمای برنامهٔ پروازهای تکرارشونده"] },
  "schedule-import-export": { width: 1920, height: 906, webp: true, en: "Schedule export dialog with date-range and flight-status filters", fa: "پنجرهٔ خروجی گرفتن از برنامه با فیلتر بازهٔ تاریخ و وضعیت پرواز" },
  "schedule-publishing": { width: 1919, height: 909, webp: true, en: "Schedule publishing dialog with a checklist of selected flights", fa: "پنجرهٔ انتشار برنامه با فهرست پروازهای انتخاب‌شده" },
  "schedule-selection": { width: 1919, height: 906, webp: true, en: "Flight selection dialog with filters and a selection list", fa: "پنجرهٔ انتخاب پروازها با فیلترها و فهرست انتخاب" },
  "scheduling-workspace": { width: 1917, height: 908, webp: true, en: "Scheduling workspace with aircraft rows and flight blocks across a timeline", fa: "محیط برنامه‌ریزی با ردیف هواپیماها و بلوک‌های پرواز روی خط زمانی",
    legacyPersianAlt: ["محیط برنامه‌ریزی پرواز جویا فلیت"] },
  "operations-dispatch": { width: 1920, height: 908, webp: false, en: "Dispatch table with flight rows, time columns and color-coded statuses", fa: "جدول دیسپچ با ردیف‌های پرواز، ستون زمان و وضعیت‌های رنگ‌بندی‌شده",
    legacyPersianAlt: ["نرم‌افزار عملیات و دیسپچ پرواز","نمای عملیات و دیسپچ جویا فلیت"] },
  "operations": { width: 1920, height: 908, webp: false, en: "Operations table listing flights and color-coded movement statuses", fa: "جدول عملیات پرواز با وضعیت‌های رنگ‌بندی‌شدهٔ حرکت" },
  "reports": { width: 1920, height: 910, webp: false, en: "Personal and system report lists with categories and action buttons", fa: "فهرست گزارش‌های شخصی و سیستمی با دسته‌بندی و دکمه‌های عملیات",
    legacyPersianAlt: ["نمای گزارش‌گیری و تحلیل در جویا فلیت","نمای گزارش‌گیری و تحلیل جویا فلیت"] },
};

export function bundledScreenshot(image: ImageContent, locale: ContentLocale, defaultCopy = false): ImageContent {
  const match = /^\/images\/([a-z-]+)-interface(?:-\d+)?\.(?:png|webp)$/.exec(image.src);
  const preset = match && screenshots[match[1]];
  if (!preset || !match) return image;
  return {
    ...image,
    src: preset.webp ? '/images/' + match[1] + '-interface.webp' : image.src,
    width: preset.width,
    height: preset.height,
    alt: defaultCopy || (locale === "fa" && preset.legacyPersianAlt?.includes(image.alt)) || /reserved for|placeholder|رزرو شده|رزروشده/i.test(image.alt) ? preset[locale] : image.alt,
  };
}
