/** Helpers used by the public and the shared areas. */
import { useEffect, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, type IconName } from '@/components/m/Icon';
import { cx, type Tone } from '@/components/m/ui';
import { ApiError } from '@/lib/api';
import i18n from '@/lib/i18n';
import { fmtDate } from '@/lib/format';

/** Translated text of a failed request. Never shows the server's English message. */
export function useErrorText() {
  const { t } = useTranslation('sharedErrors');
  return (e: unknown): string | undefined => {
    if (!e) return undefined;
    if (!(e instanceof ApiError)) return t('offline');
    return t([e.code, e.status === 409 ? 'conflict' : 'generic']);
  };
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

// Form values survive the remount that follows a language change.
const kept = new Map<string, unknown>();
export const clearKept = () => kept.clear();
export function useKept<T>(key: string, initial: T) {
  const state = useState<T>(() => (kept.has(key) ? (kept.get(key) as T) : initial));
  useEffect(() => { kept.set(key, state[0]); }, [key, state[0]]);
  return state;
}

const phone = window.matchMedia('(max-width: 1023px)');
const watchPhone = (f: () => void) => { phone.addEventListener('change', f); return () => phone.removeEventListener('change', f); };
export const useIsPhone = () => useSyncExternalStore(watchPhone, () => phone.matches);

const locale = () => (i18n.language === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB');
const dayOf = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Amman' }).format(d);
const daysAgo = (at: string) => Math.round((Date.parse(dayOf(new Date())) - Date.parse(dayOf(new Date(at)))) / 86_400_000);
export const isToday = (at: string) => daysAgo(at) === 0;
export const fmtTime = (at: string) => new Intl.DateTimeFormat(locale(), { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Amman' }).format(new Date(at));
/** "Today", "Yesterday" or the date. */
export const fmtDay = (at: string) => {
  const d = daysAgo(at);
  return d === 0 || d === 1 ? new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' }).format(-d, 'day') : fmtDate(at, d > 300);
};
/** "10 minutes ago", "2 hours ago", "Yesterday" or the date. */
export const fmtAgo = (at: string) => {
  if (!isToday(at)) return fmtDay(at);
  const min = Math.max(0, Math.floor((Date.now() - Date.parse(at)) / 60_000));
  const rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
  return min < 60 ? rtf.format(-min, 'minute') : rtf.format(-Math.floor(min / 60), 'hour');
};

const TILE: Record<Tone | 'brand', string> = { brand: 'bg-citrine text-calypso', success: 'bg-ok-bg text-ok', info: 'bg-info-bg text-info', warning: 'bg-warn-bg text-warn', error: 'bg-danger-bg text-danger', neutral: 'bg-mist text-calypso' };
export function IconTile({ icon, tone = 'brand', size = 44 }: { icon: IconName; tone?: Tone | 'brand'; size?: number }) {
  return <span aria-hidden="true" className={cx('grid shrink-0 place-items-center rounded-[10px]', TILE[tone])} style={{ width: size, height: size }}><Icon name={icon} /></span>;
}
