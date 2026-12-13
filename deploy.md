# دیپلوی Joya Fleet با Docker Compose

روی سرور Linux به Docker Engine، افزونهٔ Docker Compose نسخهٔ ۲٫۲۰ یا جدیدتر، Git، Bash، flock و curl نیاز است. کاربر اجراکننده باید به Docker و در اولین انتقال به سرویس systemd دسترسی داشته باشد.

## تنظیم یک‌باره

یک فایل `/etc/joyafleet/compose.env` با دسترسی خواندن محدود بسازید و این متغیرها را تنظیم کنید:

```dotenv
NEXT_PUBLIC_SITE_URL=https://joyafleet.com
FRONTEND_PORT=3000
BACKEND_PORT=4000
POSTGRES_PASSWORD=
JOYAFLEET_ADMIN_PASSWORD_HASH=
```

برای `POSTGRES_PASSWORD` یک مقدار تصادفی URL-safe مثل خروجی `openssl rand -hex 32` بگذارید. هش مدیر را با `node scripts/admin-password-hash.mjs` در مخزن بک‌اند از روی رمز مدیر تولید کنید. فایل تنظیمات را بیرون از مخزن نگه دارید.

در صورت نیاز به رجیستری جایگزین، سه متغیر `JOYAFLEET_FRONTEND_BASE_IMAGE`، `JOYAFLEET_BACKEND_BASE_IMAGE` و `JOYAFLEET_POSTGRES_IMAGE` را در فایل تنظیمات سرور روی ایمیج‌های مورداعتماد تنظیم کنید. می‌توان برای تعیین نسخهٔ دقیق از digest ایمیج استفاده کرد.

اسکریپت به‌طور پیش‌فرض فرانت را از شاخهٔ `develop` و بک‌اند را از شاخهٔ `main` می‌گیرد. سورس فرانت در `/srv/joyafleet/frontend` و سورس بک‌اند در `/srv/joyafleet/backend` قرار می‌گیرد. قفل دیپلوی در `/srv/joyafleet/.compose-deploy/deploy.lock` می‌ماند. برای تغییر مسیر پایه از `DEPLOY_ROOT_DIR` و برای تغییر مسیر پوشهٔ قفل از `DEPLOY_STATE_DIR` استفاده کنید. نام ثابت پروژهٔ Compose برابر `joyafleet` است تا نسخه‌های بعدی از همان volumeهای PostgreSQL و تصاویر استفاده کنند. PostgreSQL روی شبکهٔ داخلی است و فرانت و API روی loopback سرور منتشر می‌شوند.

اگر قرار است داده‌های یک PostgreSQL یا استوریج موجود حفظ شوند، پیش از انتقال، بکاپ PostgreSQL و فایل‌های رسانه را به سرویس و volumeهای مقصد منتقل و صحت آن‌ها را بررسی کنید. مقدار `POSTGRES_PASSWORD` روی دیتابیس تازه تعریف می‌شود. برای تغییر رمز یک دیتابیس موجود، رمز کاربر PostgreSQL و فایل تنظیمات را هماهنگ کنید.

## اولین اجرا و نسخه‌های بعد

نسخهٔ جدید `deploy.sh` را از ریشهٔ مخزن فرانت روی سرور قرار دهید. اگر سرویس فعلی `joyafleet-frontend.service` روی پورت ۳۰۰۰ فعال است، انتقال اول را این‌طور اجرا کنید:

```bash
DEPLOY_REPLACE_SYSTEMD=1 bash ./deploy.sh
```

اسکریپت پس از ساخت ایمیج‌ها و اتمام migration، سرویس قبلی را متوقف می‌کند تا فرانت کانتینری همان مقصد Nginx یعنی `127.0.0.1:3000` را بگیرد. در صورت شکست بررسی سلامت در این انتقال، تلاش می‌کند سرویس قبلی را برگرداند. پس از تأیید موفقیت، سرویس قبلی را برای راه‌اندازی مجدد سرور غیرفعال کنید:

```bash
systemctl disable joyafleet-frontend.service
```

برای دیپلوی‌های بعدی روی سرور:

```bash
bash /srv/joyafleet/frontend/deploy.sh
```

اسکریپت سورس هر دو را با fast-forward به‌روز می‌کند، با شناسهٔ کامیت ایمیج می‌سازد، migration و ورود اولیهٔ مقالات را اجرا می‌کند، بعد منتظر سلامت API و فرانت و پاسخ دامنه می‌ماند. برای اجرای بدون cURL عمومی، `DEPLOY_CHECK_URL=` را بگذارید. در صورت نیاز می‌توان مسیر فایل را با `DEPLOY_ENV_FILE`، نام پروژه را با `DEPLOY_COMPOSE_PROJECT` و شاخه‌ها را با `DEPLOY_FRONTEND_BRANCH` و `DEPLOY_BACKEND_BRANCH` تنظیم کرد. برای استفاده از داده‌های موجود، نام پروژه را بین اجراها ثابت نگه دارید.

برای مشاهدهٔ وضعیت روی سرور:

```bash
docker compose -p joyafleet --env-file /etc/joyafleet/compose.env \
  -f /srv/joyafleet/frontend/compose.yaml \
  -f /srv/joyafleet/frontend/compose.cms.yaml ps
```

بازگردانی خودکار مخصوص انتقال اول از systemd است. در به‌روزرسانی‌های بعدی، خطای سلامت با لاگ و کد خروج گزارش می‌شود. برای بازگشت، سازگاری migration را با نسخهٔ قبلی بررسی کنید و تغییر را با یک کامیت revert در شاخهٔ انتشار برگردانید. از volumeهای PostgreSQL و رسانه نسخهٔ پشتیبان نگه دارید.
