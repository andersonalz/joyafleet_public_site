'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Articles } from './articles';
import { Pages } from './pages';
import { NavigationEditor } from './navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, FileText, Inbox, LockKeyhole, LogIn, LogOut, Menu, Plane } from 'lucide-react';
import { HeroBackground } from '../../../components/HeroBackground';

const STATUS = { new: 'جدید', in_progress: 'در حال پیگیری', closed: 'بسته‌شده' } as const;
type Status = keyof typeof STATUS;

interface DemoRequest {
  id: string;
  locale: 'en' | 'fa';
  intent: string;
  module: string | null;
  name: string;
  email: string;
  company: string;
  role: string | null;
  operatorType: string | null;
  message: string | null;
  status: Status;
  createdAt: string;
}

async function adminFetch(path: string, method = 'GET', body?: object) {
  return fetch(`/api/admin/${path}`, {
    method,
    headers: body instanceof FormData
      ? { 'X-JoyaFleet-Admin': '1' }
      : { 'Content-Type': 'application/json', 'X-JoyaFleet-Admin': '1' },
    body: body instanceof FormData ? body : body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  });
}

const panels = [
  { id: 'requests', label: 'درخواست‌ها', icon: Inbox },
  { id: 'pages', label: 'صفحه‌ها', icon: FileText },
  { id: 'articles', label: 'بلاگ', icon: BookOpen },
  { id: 'navigation', label: 'منو و نشان سایت', icon: Menu },
] as const;
const INTENT_LABELS: Record<string, string> = { demo: 'دمو', trial: 'نسخهٔ آزمایشی', customization: 'سفارشی‌سازی', general: 'تماس عمومی' };

async function loadRequests() {
  const response = await adminFetch('demo-requests');
  if (response.status === 401) return null;
  if (!response.ok) throw new Error();
  const result = await response.json() as { requests: DemoRequest[] };
  return result.requests;
}

export function AdminDashboard() {
  const [requests, setRequests] = useState<DemoRequest[] | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [panel, setPanel] = useState<(typeof panels)[number]['id']>('requests');

  useEffect(() => {
    void loadRequests().then(setRequests).catch(() => setError('اتصال به سرویس مدیریت برقرار نشد.'))
      .finally(() => setReady(true));
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get('password');
    setBusy(true);
    setError('');
    try {
      const response = await adminFetch('sessions', 'POST', { password });
      if (response.status === 401) {
        setError('رمز عبور درست نیست.');
        return;
      }
      if (!response.ok) throw new Error();
      setRequests(await loadRequests());
    } catch {
      setError('ورود انجام نشد. دوباره تلاش کنید.');
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    setError('');
    try {
      const response = await adminFetch('sessions/current', 'DELETE');
      if (!response.ok) throw new Error();
      setRequests(null);
      setPanel('requests');
    } catch {
      setError('خروج انجام نشد. دوباره تلاش کنید.');
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(id: string, status: Status) {
    setBusy(true);
    setError('');
    try {
      const response = await adminFetch(`demo-requests/${id}`, 'PATCH', { status });
      if (response.status === 401) {
        setRequests(null);
        setError('نشست شما منقضی شده است. دوباره وارد شوید.');
        return;
      }
      if (!response.ok) throw new Error();
      setRequests((current) => current?.map((request) => request.id === id ? { ...request, status } : request) ?? null);
    } catch {
      setError('وضعیت درخواست ذخیره نشد.');
    } finally {
      setBusy(false);
    }
  }

  const brand = <Link href="/fa" className="admin-brand" aria-label="صفحهٔ اصلی جویا فلیت">
    <img src="/logo/logo-104.webp" srcSet="/logo/logo-104.webp 1x, /logo/logo-208.webp 2x"
      width={104} height={36} alt="جویا فلیت" />
    <img src="/logo/logo-104.webp" srcSet="/logo/logo-104.webp 1x, /logo/logo-208.webp 2x"
      width={104} height={36} alt="" aria-hidden="true" />
  </Link>;

  if (!requests) return (
    <main className="admin-shell admin-login">
      <HeroBackground />
      <div className="admin-login-inner">
        <div className="admin-login-brand">{brand}
          <div className="admin-login-illustration" aria-hidden="true"><Plane size={108} strokeWidth={0.75} /></div>
          <Link href="/fa" className="admin-back">بازگشت به سایت <ArrowLeft size={17} aria-hidden="true" /></Link>
        </div>
        <div className="admin-login-card">
          <div className="admin-icon"><LockKeyhole size={23} aria-hidden="true" /></div>
          <h1>ورود به پنل مدیریت</h1>
          {error && <p className="admin-alert" role="alert">{error}</p>}
          {!ready ? <p role="status" className="admin-muted">در حال بررسی نشست…</p> :
            <form onSubmit={login} className="grid gap-5">
              <label htmlFor="admin-password">رمز عبور مدیر
                <input id="admin-password" name="password" className="admin-field" type="password"
                  autoComplete="current-password" required maxLength={256} />
              </label>
              <button type="submit" className="admin-button admin-primary" disabled={busy}>
                <LogIn size={18} aria-hidden="true" />{busy ? 'در حال ورود…' : 'ورود'}
              </button>
            </form>}
        </div>
      </div>
    </main>
  );

  return (
    <div className="admin-shell" data-visual-workspace={panel === 'pages'}>
      <header className="admin-topbar"><div className="admin-topbar-inner">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">{brand}<span>پنل مدیریت</span></div>
        <button type="button" className="admin-button admin-top-action" disabled={busy} onClick={logout}>
          <LogOut size={17} aria-hidden="true" />خروج
        </button>
      </div></header>
      <div className="admin-workspace">
        <nav className="admin-nav" aria-label="بخش‌های مدیریت">
          {panels.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-current={panel === id ? 'true' : undefined}
              aria-controls={`admin-panel-${id}`} onClick={() => setPanel(id)}>
              <Icon size={19} aria-hidden="true" /><span>{label}</span>
            </button>
          ))}
        </nav>
        <main className="min-w-0">
          <h1 className="sr-only">پنل مدیریت جویا فلیت</h1>
          {error && <p className="admin-alert mb-5" role="alert">{error}</p>}
          <div id="admin-panel-requests" hidden={panel !== 'requests'}>
            <section aria-labelledby="demo-heading" className="admin-panel space-y-4">
              <header className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="demo-heading" className="admin-heading">درخواست‌های دمو و تماس</h2>
                <span className="admin-badge">{requests.length.toLocaleString('fa-IR')} درخواست</span>
              </header>
              {requests.length === 0 && <div className="admin-empty"><Inbox size={29} aria-hidden="true" /><p>درخواستی ثبت نشده است.</p></div>}
              {requests.map((request) => (
                <article key={request.id} className="admin-record space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 dir="auto" className="font-bold">{request.name} · {request.company}</h2>
                    <label className="flex items-center gap-3 text-sm">وضعیت
                      <select className="admin-field admin-status" data-status={request.status} value={request.status} disabled={busy}
                        onChange={(event) => void updateStatus(request.id, event.target.value as Status)}>
                        {Object.entries(STATUS).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
                      </select>
                    </label>
                  </div>
                  <div className="admin-muted flex flex-wrap items-center gap-3 text-sm">
                    <bdi className="break-all">{request.email}</bdi>
                    <span className="admin-badge">{request.locale === 'fa' ? 'فارسی' : 'انگلیسی'}</span>
                    <span>{INTENT_LABELS[request.intent] ?? request.intent}</span>
                  </div>
                  {request.message && <p dir="auto" className="whitespace-pre-wrap break-words leading-8">{request.message}</p>}
                  <time className="admin-muted text-xs" dateTime={request.createdAt}>{new Date(request.createdAt).toLocaleString('fa-IR')}</time>
                </article>
              ))}
            </section>
          </div>
          <div id="admin-panel-pages" hidden={panel !== 'pages'}><Pages request={adminFetch} /></div>
          <div id="admin-panel-articles" hidden={panel !== 'articles'}><Articles request={adminFetch} onUnauthorized={() => setRequests(null)} /></div>
          <div id="admin-panel-navigation" hidden={panel !== 'navigation'}><NavigationEditor request={adminFetch} /></div>
        </main>
      </div>
    </div>
  );
}
