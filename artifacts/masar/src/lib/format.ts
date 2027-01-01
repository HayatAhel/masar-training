import i18n from './i18n';

const locale = () => (i18n.language === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB');
const day = (v: string) => (v.length === 10 ? new Date(`${v}T12:00:00`) : new Date(v));

export const fmtDate = (v: string | null | undefined, withYear = false) =>
  v ? new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', year: withYear ? 'numeric' : undefined, timeZone: 'Asia/Amman' }).format(day(v)) : '—';
export const fmtDateTime = (v: string | null | undefined) =>
  v ? new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Amman' }).format(new Date(v)) : '—';
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Amman' }).format(new Date());
export const fmtSize = (bytes: number) => (bytes > 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);
/** Organization and major names have an Arabic and an English form. */
export const localName = (n: { name: string; nameAr?: string | null } | null | undefined) =>
  !n ? '—' : i18n.language === 'ar' ? n.nameAr || n.name : n.name;
