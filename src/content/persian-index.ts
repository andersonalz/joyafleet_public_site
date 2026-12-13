import { PERSIAN_PAGES } from './persian';
import type { ContentDocument, ContentSection } from './site-contract';

function index(path: '/blog' | '/updates', eyebrow: string, id: string, fields: ContentSection['fields']): ContentDocument {
  const baseline = PERSIAN_PAGES[path];
  return {
    ...baseline,
    sections: [
      { ...baseline.sections[0], id: 'intro', fields: { ...baseline.sections[0].fields, eyebrow } },
      { id, fields, visible: true, images: {} },
    ],
  };
}

export const PERSIAN_BLOG_INDEX = index('/blog', 'مجلهٔ فناوری و عملیات هوانوردی', 'articles', {
  searchPlaceholder: 'جست‌وجوی عنوان یا موضوع مقاله…',
  featuredLabel: 'مقالهٔ ویژه',
  featuredReadAction: 'خواندن مقالهٔ کامل',
  emptyHeading: 'مقاله‌ای پیدا نشد',
  emptyBody: 'عبارت جست‌وجو یا دسته‌بندی را تغییر دهید.',
  resetFilters: 'پاک کردن فیلترها',
  readAction: 'خواندن مقاله',
  digestEyebrow: 'خبرنامهٔ جویا فلیت',
  digestHeading: 'عضویت در خبرنامهٔ فناوری هوانوردی',
  digestBody: 'تحلیل‌های فنی، اخبار مقررات هوانوردی و مطالعه‌های موردی عملیات پرواز را در ایمیل خود دریافت کنید.',
  digestEmailPlaceholder: 'ایمیل کاری شما',
  digestSubscribeAction: 'عضویت',
  allCategories: 'همه',
  newsletterFeedback: 'از عضویت شما در خبرنامهٔ جویا فلیت سپاسگزاریم.',
});

export const PERSIAN_UPDATES_INDEX = index('/updates', 'انتشار نرم‌افزار و تاریخچهٔ تغییرات', 'releases', {
  listCaption: 'نسخه‌های رسمی نرم‌افزار',
  searchPlaceholder: 'جست‌وجوی نسخه، مانند JOYA-222…',
  wikiLabel: 'جویاویکی',
  releaseAction: 'یادداشت کامل انتشار',
  wikiEyebrow: 'مرجع رسمی',
  wikiHeading: 'مطالعهٔ مستندات جویاویکی',
  wikiBody: 'مستندات فنی، راهنمای اتصال API و اطلاعات تکمیلی را در پایگاه دانش جویا فلیت بخوانید.',
  wikiAction: 'مشاهدهٔ جویاویکی',
});
