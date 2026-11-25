import { useEffect, useSyncExternalStore } from 'react';
import { Button } from '@bg/ui/bgv';
import { usePageTitle } from '../lib/usePageTitle.ts';

/** Whether the 404 page is showing: the shell then lights no dock item (NotFound-Mobile). */
let shown = false;
const listeners = new Set<() => void>();
const setShown = (v: boolean) => { shown = v; listeners.forEach((l) => l()); };
export const useNotFoundShown = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => shown, () => false);

export function NotFound() {
  usePageTitle('صفحه پیدا نشد');
  useEffect(() => { setShown(true); return () => setShown(false); }, []);
  // The server answers every unknown path with the app shell (200), so tell crawlers not to index it.
  useEffect(() => {
    const meta = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
    document.head.append(meta);
    return () => meta.remove();
  }, []);
  return (
    <div className="ac-404" role="status">
      <div className="bgv-felt" aria-hidden="true">
        <span className="ac-404__tile" style={{ transform: 'rotate(-6deg)' }}>۴</span>
        <span className="ac-404__tile" style={{ transform: 'translateY(-8px)' }}>۰</span>
        <span className="ac-404__tile" style={{ transform: 'rotate(5deg)' }}>۴</span>
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        <h1 className="t-page-sm">این صفحه پیدا نشد</h1>
        <p className="t-body-sm bgv-muted">نشانی را بررسی کنید؛ شاید میزی که دنبالش هستید بسته شده.</p>
      </div>
      <Button variant="primary" size="lg" icon="house" href="/" style={{ inlineSize: '100%' }}>بازگشت به خانه</Button>
      <Button variant="secondary" icon="search" href="/games" style={{ inlineSize: '100%' }}>جست‌وجوی بازی</Button>
    </div>
  );
}
