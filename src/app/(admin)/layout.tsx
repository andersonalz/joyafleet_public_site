import type { ReactNode } from 'react';
import '../../index.css';
import './admin/admin.css';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
