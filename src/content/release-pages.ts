import type { ContentDocument, ContentSection } from './site-contract';
import { RELEASE_UPDATES, type UpdateRelease } from './updates';

const releaseSection = (id: string, fields: ContentSection['fields']): ContentSection => ({
  id, visible: true, fields, images: {},
});

export function releaseDocument(release: UpdateRelease): ContentDocument {
  return {
    title: release.title,
    description: release.summary,
    sections: [
      releaseSection('release-details', { version: release.version, date: release.date, badge: release.badge ?? '' }),
      ...release.sections.map((item, index) => releaseSection(`release-section-${index + 1}`, {
        key: item.key, iconName: item.iconName, heading: item.title, body: item.explanation,
        bulletPoints: item.bulletPoints.join('\n'),
      })),
    ],
  };
}

export function releaseWithDocument(release: UpdateRelease, document: ContentDocument): UpdateRelease {
  const details = document.sections.find(({ id, visible }) => id === 'release-details' && visible)?.fields;
  const text = (value: unknown) => typeof value === 'string' ? value : '';
  return {
    ...release,
    title: document.title,
    summary: document.description,
    date: text(details?.date),
    version: text(details?.version) || release.version,
    badge: text(details?.badge) || undefined,
    sections: document.sections.filter(({ id, visible }) => id !== 'release-details' && visible)
      .map(({ id, fields, images }) => ({
        sectionId: id,
        title: text(fields.heading),
        key: text(fields.key),
        iconName: text(fields.iconName),
        explanation: text(fields.body),
        bulletPoints: text(fields.bulletPoints).split('\n').map((line) => line.trim()).filter(Boolean),
        images: Object.entries(images).map(([key, image]) => ({ ...image, fieldKey: key })),
      })),
  };
}

type Summary = { title: string; lead: string; date: string; sections: [string, string, string[]][] };
const persian: Record<string, Summary> = {
  'JOYA-222-released': {
    title: 'زمان‌بندی تعاملی گانت، بررسی تداخل و کنترل محدودیت خدمت خدمه',
    lead: 'این نسخه جابه‌جایی تعاملی پروازها، هشدار تداخل اسلات و امکانات تازهٔ مدیریت نقش‌ها و بررسی حدود خدمت خدمه را معرفی می‌کند.',
    date: '۴ اوت ۲۰۲۶',
    sections: [
      ['تنظیمات', 'تنظیمات مرتبط با آستانه‌های عملیات، منطقهٔ زمانی ایستگاه و هزینهٔ سوخت گسترش یافته‌اند.', ['تبدیل ارزی هزینه‌های سوخت برای پروازهای بین‌المللی', 'تنظیم منطقهٔ زمانی هر ایستگاه برای داشبورد عملیات', 'پیکربندی پشتیبان‌گیری ابری و نگهداری رمزگذاری‌شدهٔ سوابق ممیزی', 'آستانه‌های قابل تنظیم هشدار در شمارش معکوس گردش زمینی']],
      ['مدیریت کاربران', 'دامنهٔ تنظیم نقش‌ها، سیاست‌های دسترسی و ابزارهای بررسی سوابق بیشتر شده است.', ['مجوزهای جزئی‌تر برای نقش‌های دیسپچ، عملیات زمینی و مهندسی', 'گزینه‌های ورود یکپارچه و احراز هویت چندمرحله‌ای در محیط‌های پشتیبانی‌شده', 'ثبت تغییرات برنامه و اعمال استثناهای دستی مربوط به محدودیت خدمت', 'هشدار انقضای مدارک و صلاحیت خدمه']],
      ['زمان‌بندی پرواز', 'نمای تعاملی گانت هنگام برنامه‌ریزی به بررسی اسلات و تداخل گردش هواپیما کمک می‌کند.', ['هشدار تداخل تخصیص هواپیما هنگام کشیدن و جابه‌جاکردن پرواز', 'تولید فایل برنامه در قالب SSIM', 'نمایش وضعیت هماهنگی اسلات و پیگیری کد تأخیر', 'هشدار تداخل برنامه با دوره‌های نگهداری']],
    ],
  },
  'leon-221-released': {
    title: 'اتصال به سامانهٔ قبلی، مهلت محدودیت تجهیزات و همگام‌سازی دیسپچ',
    lead: 'این نسخه اتصال داده با سامانهٔ Leon، پیگیری مهلت‌های فهرست حداقل تجهیزات و اعلان‌های عملیاتی را گسترش می‌دهد.',
    date: '۱۸ ژوئیهٔ ۲۰۲۶',
    sections: [
      ['تنظیمات', 'کلیدهای دسترسی و گزینه‌های همگام‌سازی سامانه‌های بیرونی گسترش یافته‌اند.', ['همگام‌سازی دوطرفهٔ ساختارهای پشتیبانی‌شده از طریق REST یا GraphQL', 'کانال‌های اعلان از طریق وب‌هوک، ایمیل و پیام‌رسان', 'تنظیم لایهٔ رادار هواشناسی ایستگاه‌ها']],
      ['مدیریت کاربران', 'تخصیص دسترسی کاربران و تهیهٔ سوابق بررسی به‌صورت متمرکز انجام می‌شود.', ['تخصیص حساب‌های کاربری و قفل حساب‌های غیرفعال', 'تهیهٔ گزارش سوابق برای بررسی و بازرسی', 'تفویض دسترسی واحدها برای اپراتورهای چندپایگاهی']],
      ['زمان‌بندی پرواز', 'برآورد زمان گردش و بررسی پیشنهادهای جابه‌جایی ناوگان در دسترس است.', ['برآورد گردش زمینی بر اساس سوابق ازدحام', 'پیشنهاد جابه‌جایی گردش هواپیما هنگام اختلال جوی', 'بررسی دسترسی هواپیما هنگام تهیهٔ پیشنهاد پرواز چارتر']],
    ],
  },
  'leon-220-released': {
    title: 'تحلیل خستگی خدمه، پنهان‌سازی اطلاعات مسافر و زمان‌سنج گردش',
    lead: 'امکانات این نسخه شامل تحلیل ریسک خستگی، کنترل مشاهدهٔ اطلاعات مسافران ویژه و نمایش زمان فعالیت‌های زمینی است.',
    date: '۲۲ ژوئن ۲۰۲۶',
    sections: [
      ['تنظیمات', 'گزینه‌های ثبت هواپیما و واحدهای سوخت گسترش یافته‌اند.', ['پشتیبانی از قالب‌های ثبت هواپیما و نام‌های جایگزین', 'انتخاب واحد وزن یا حجم سوخت', 'تنظیم وضعیت سازگاری خدمه با منطقهٔ زمانی']],
      ['مدیریت کاربران', 'ابزارهای حفظ حریم خصوصی و اطلاع‌رسانی اضطراری اضافه شده‌اند.', ['پنهان‌سازی اطلاعات حساس مسافر براساس نقش کاربری', 'اعلان سراسری برای رخدادهای عملیاتی', 'مدیریت ذخیرهٔ رمزگذاری‌شده و گزینه‌های بازیابی']],
      ['زمان‌بندی پرواز', 'زمان عملیات زمینی و محدودیت پرواز شبانه در نمای برنامه دیده می‌شوند.', ['شمارش معکوس سوخت‌گیری، خدمات پذیرایی و یخ‌زدایی', 'هشدار محدودیت ساعات پرواز فرودگاه', 'برآورد سودآوری مرحلهٔ پرواز در نمای برنامه']],
    ],
  },
  'leon-219-released': {
    title: 'بهبود همگام‌سازی کیف پرواز الکترونیکی و اتصال دفتر فنی هواپیما',
    lead: 'این نسخه اتصال ابزار الکترونیکی خلبان، مشاهدهٔ وضعیت دفتر فنی و برآورد سناریوهای برنامه‌ریزی را بهبود می‌دهد.',
    date: '۱۲ مه ۲۰۲۶',
    sections: [
      ['تنظیمات', 'امکانات تنظیم رادار و آستانهٔ اعلان مدارک خدمه گسترش یافته‌اند.', ['کنترل لایهٔ رادار هواشناسی در نقشهٔ دیسپچ', 'تنظیم آستانهٔ روزهای مانده به انقضای مجوز و گواهی پزشکی']],
      ['مدیریت کاربران', 'ساختار دسترسی سازمانی و مرور سوابق قدیمی قابل تنظیم است.', ['پیکربندی گروه‌های چندسطحی سازمانی', 'جست‌وجو و بازیابی سوابق حرکت پرواز']],
      ['زمان‌بندی پرواز', 'وضعیت اسلات‌ها در چند ایستگاه و برآورد زمان مرحلهٔ پرواز قابل بررسی‌اند.', ['نمایش وضعیت هماهنگی اسلات در نمای برنامه', 'برآورد مدت پرواز با داده‌های میانگین باد فصلی']],
    ],
  },
  'leon-218-released': {
    title: 'اتصال دستور کار نگهداری و مدیریت جابه‌جایی وظایف خدمه',
    lead: 'در این نسخه همگام‌سازی دستور کار نگهداری، ابزار جایگزینی خدمهٔ آماده‌باش و تنظیم شناسهٔ رادیویی خطوط هوایی معرفی شد.',
    date: '۲ آوریل ۲۰۲۶',
    sections: [
      ['تنظیمات', 'شناسه‌های عملیاتی و گزینه‌های محاسبهٔ سوخت قابل تنظیم‌اند.', ['تعریف شناسهٔ ICAO و IATA و توالی شمارهٔ پرواز', 'فرمول‌های پیش‌فرض چگالی سوخت برای مدل‌های پشتیبانی‌شده']],
      ['مدیریت کاربران', 'ابزار ثبت سوابق ممیزی و کنترل نشست از راه دور اضافه شد.', ['ثبت سوابق امنیتی برای بررسی مجاز', 'پایان‌دادن به نشست دستگاه موبایل گم‌شده از راه دور']],
      ['زمان‌بندی پرواز', 'ساخت برنامهٔ پایه و استفادهٔ مجدد از الگوهای فصلی فراهم شد.', ['تکثیر سریع الگوی برنامهٔ فصلی', 'بررسی دسترسی ناوگان برای درخواست پرواز چارتر']],
    ],
  },
};

export const RELEASE_PAGE_PATHS = RELEASE_UPDATES.map((release) => `/updates/${release.slug}`);

export const EN_RELEASE_PAGES = Object.fromEntries(RELEASE_UPDATES.map((release) => [
  `/updates/${release.slug}`, releaseDocument(release),
]));

export const FA_RELEASE_PAGES = Object.fromEntries(RELEASE_UPDATES.map((release) => {
  const summary = persian[release.slug];
  const slug = `/updates/${release.slug}`;
  return [slug, {
    title: summary.title,
    description: summary.lead,
    sections: [
      releaseSection('release-details', { version: release.version, date: summary.date }),
      ...summary.sections.map(([heading, body, bullets], index) =>
        releaseSection(`release-section-${index + 1}`, { heading, body, bulletPoints: bullets.join('\n') })),
    ],
  } satisfies ContentDocument];
}));
