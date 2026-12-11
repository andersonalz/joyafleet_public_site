# دیپلوی سایت عمومی Joya Fleet

## اجرای معمول

تغییرات را به شاخهٔ `develop` در GitHub بفرستید. سپس روی سرور، با همان کاربر `root` که سرویس فعلی را مدیریت می‌کند، اجرا کنید:

```bash
bash /srv/joyafleet/joyafleet_public_site/deploy.sh
```

اسکریپت آخرین commit شاخهٔ انتشار را می‌گیرد و با `npm ci --include=dev` و `npm run build` در مسیری جداگانه می‌سازد. تا پایان موفق build، سرویس فعال به کارش ادامه می‌دهد. سپس اسکریپت خروجی standalone را فعال می‌کند، فقط سرویس فرانت را ری‌استارت می‌کند و منتظر پاسخ HTTP 200 از آدرس محلی و دامنهٔ عمومی می‌ماند. هنگام ری‌استارت ممکن است وقفهٔ کوتاهی رخ دهد.

## تنظیمات تأییدشدهٔ سرور

| مورد | مقدار |
| --- | --- |
| پوشهٔ اصلی | `/srv/joyafleet/joyafleet_public_site` |
| سرویس systemd | `joyafleet-frontend.service` |
| فایل سرویس | `/etc/systemd/system/joyafleet-frontend.service` |
| مسیر کاری سرویس | `/srv/joyafleet/joyafleet_public_site/.next/standalone` |
| فرمان اجرا | `/usr/bin/node server.js` |
| نسخهٔ Node در زمان بررسی | `v22.23.2` |
| نشانی محلی | `http://127.0.0.1:3000/` |
| نشانی عمومی | `https://joyafleet.com/` |
| پراکسی | `/etc/nginx/sites-enabled/joyafleet`، با مقصد `127.0.0.1:3000` |

دیپلوی معمول با systemd انجام می‌شود و به Docker Compose نیاز ندارد. تنظیمات Nginx، TLS و فایل واحد systemd در طول انتشار دست‌نخورده می‌مانند.

## نصب یک‌باره و پیش‌نیازها

1. نسخهٔ جدید `deploy.sh` و همین راهنما را در پوشهٔ اصلی سرور قرار دهید. اسکریپت را با `bash` اجرا کنید تا به تغییر مجوز فایل نیاز نباشد.
2. روی سرور، `/usr/bin/node --version` و `npm --version` را بررسی کنید. اسکریپت Node.js 22 را می‌خواهد و `node` در `PATH` باید همان باینری سرویس باشد. ابزارهای `bash`، `git`، `tar`، `curl`، `flock`، `systemctl` و ابزارهای استاندارد لینوکس لازم‌اند.
3. کاربر اجراکننده باید بتواند مخزن GitHub را بخواند، به رجیستری npm و منابع build دسترسی داشته باشد، در مسیرهای پروژه و انتشار بنویسد و سرویس را ری‌استارت کند. برای مخزن خصوصی احراز هویت Git را روی سرور تنظیم کنید. از قرار دادن توکن در URL یا مخزن خودداری کنید.
4. فایل‌های `.env`، `.env.local`، `.env.production` و `.env.production.local`، اگر در پوشهٔ اصلی موجود باشند، برای build کپی می‌شوند. مقادیر `NEXT_PUBLIC_*` در build اعمال می‌شوند. `NEXT_PUBLIC_SITE_URL` باید به `https://joyafleet.com` اشاره کند.

## فعال‌سازی، بررسی و بازگشت

در اولین انتشار، دایرکتوری standalone فعلی در همان پوشهٔ `.next` با نام `.standalone-before-deploy` نگه داشته می‌شود. از آن به بعد مسیر کاری سرویس یک پیوند نمادین به نسخهٔ فعال است. نسخه‌های ساخته‌شده زیر `/srv/joyafleet/.deploy/releases` باقی می‌مانند و فایل `/srv/joyafleet/.deploy/previous` مسیر نسخهٔ قبلی را ثبت می‌کند. اجرای هم‌زمان دو دیپلوی با قفل متوقف می‌شود.

اگر build شکست خورد، اسکریپت قبل از فعال‌سازی متوقف می‌شود. اگر ری‌استارت یا بررسی HTTP شکست خورد، اسکریپت لاگ سرویس را نمایش می‌دهد، تلاش می‌کند نسخهٔ قبلی را برگرداند و به‌هرحال با کد خطا خارج می‌شود. برای بازگشت دستی به نسخهٔ قبلی اجرا کنید:

```bash
bash /srv/joyafleet/joyafleet_public_site/deploy.sh rollback
```

وضعیت و لاگ‌ها را با این دستورها بررسی کنید:

```bash
systemctl status joyafleet-frontend.service --no-pager
journalctl -u joyafleet-frontend.service -n 100 --no-pager
readlink -f /srv/joyafleet/joyafleet_public_site/.next/standalone
curl -fsS -o /dev/null -w 'HTTP %{http_code}\n' https://joyafleet.com/
```

مسیر فعال و مسیر ثبت‌شدهٔ نسخهٔ قبلی را نگه دارید. نسخه‌های قدیمی‌تر و فایل‌های build به‌صورت خودکار پاک نمی‌شوند. `npm run build` را در پوشهٔ اصلی سرویس اجرا نکنید، چون Next.js می‌تواند مسیر `.next` و پیوند نسخهٔ فعال را بازنویسی کند.

## متغیرهای اختیاری

| متغیر | پیش‌فرض |
| --- | --- |
| `DEPLOY_BRANCH` | `develop` |
| `DEPLOY_REPOSITORY` | `https://github.com/andersonalz/joyafleet_public_site.git` |
| `DEPLOY_SITE_DIR` | `/srv/joyafleet/joyafleet_public_site` |
| `DEPLOY_STATE_DIR` | `/srv/joyafleet/.deploy` |
| `DEPLOY_SERVICE` | `joyafleet-frontend.service` |
| `DEPLOY_LOCAL_URL` | `http://127.0.0.1:3000/` |
| `DEPLOY_CHECK_URL` | `https://joyafleet.com/`. مقدار خالی فقط بررسی عمومی را غیرفعال می‌کند. |

با هر تغییر در مسیرها، سرویس، پراکسی، پیش‌نیازها، build، بررسی سلامت یا بازگشت، این راهنما و در صورت نیاز `deploy.sh` را در همان تغییر به‌روز کنید. اگر اسکریپت تغییر کرد، نسخهٔ نصب‌شدهٔ آن را نیز روی سرور جایگزین کنید.
