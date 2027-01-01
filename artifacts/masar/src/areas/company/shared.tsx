/** Small building blocks used by the company and administrator areas. */
import { useState, type ReactNode } from 'react';
import { useLocation, useSearchParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import type { z } from 'zod';
import { api, type Endpoint, type PlacementStatus, type PlacementSummary } from '@workspace/contracts';
import { Avatar, Button, Card, ConfirmDialog, Details, Progress, cx } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { PlacementStatusLabel } from '@/features/status';
import { useAction, type ApiError } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';

// ── placement groups ────────────────────────────────────
export const BEFORE: PlacementStatus[] = ['pending_university_approval', 'approved_awaiting_start'];
export const TRAINING: PlacementStatus[] = ['in_progress', 'suspended', 'pending_final_requirements', 'ready_for_university_approval'];
export const PAST: PlacementStatus[] = ['completed', 'failed', 'rejected', 'cancelled', 'withdrawn'];

// ── dates ───────────────────────────────────────────────
export const addDays = (day: string, n: number) => {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
export const weekday = (day: string) => new Date(`${day}T12:00:00Z`).getUTCDay();
/** Calendar day in Amman of a timestamp. */
export const dayOf = (instant: string) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Amman' }).format(new Date(instant));
export function useFmtDay() {
  const { i18n } = useTranslation();
  return (day: string, o: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) =>
    new Intl.DateTimeFormat(i18n.language === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB', { ...o, timeZone: 'UTC' }).format(new Date(`${day}T12:00:00Z`));
}
export const range = (a: string | null, b: string | null) => `${fmtDate(a)} – ${fmtDate(b)}`;
export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;
export const matches = (q: string, ...values: (string | null | undefined)[]) => values.some((v) => v?.toLowerCase().includes(q.trim().toLowerCase()));

// ── hooks ───────────────────────────────────────────────
/** Tab kept in the address, so Back and shared links work. */
export function useTab<T extends string>(all: readonly T[]): [T, (v: T) => void] {
  const [params, set] = useSearchParams();
  const v = params.get('tab') as T | null;
  return [v && all.includes(v) ? v : all[0]!, (next) => set({ tab: next }, { replace: true })];
}
const KNOWN = ['committed', 'no_term', 'no_requirements', 'major_unconfirmed', 'outside_term', 'has_students', 'invalid_input', 'forbidden', 'not_found', 'too_many_attempts'];
export function useErrorText() {
  const { t } = useTranslation('company');
  return (e: ApiError | null | undefined) => {
    if (!e) return undefined;
    if (KNOWN.includes(e.code)) return t(`errors.${e.code}`);
    return t(e.status === 409 ? 'errors.conflict' : 'errors.generic');
  };
}
export function useMessage() {
  const start = useAction(api.messages.start);
  const [, navigate] = useLocation();
  const text = useErrorText();
  return { busy: start.isPending, open: (userId: string) => start.mutate({ body: { userId } }, { onSuccess: (r) => navigate(r.id ? `/messages/${r.id}` : '/messages'), onError: (e) => toast(text(e)!) }) };
}
export function MessageButton({ userId }: { userId: string }) {
  const { t } = useTranslation('company');
  const m = useMessage();
  return <Button variant="text" block busy={m.busy} onClick={() => m.open(userId)}>{t('messageStudent')}</Button>;
}

// ── pieces ──────────────────────────────────────────────
export function Row({ title, detail, children }: { title: ReactNode; detail?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0 break-words"><div className="font-medium" dir="auto">{title}</div>{detail && <div className="text-sm text-calypso">{detail}</div>}</div>
      {children && <div className="flex shrink-0 items-center gap-2">{children}</div>}
    </div>
  );
}
export const Rows = ({ children }: { children: ReactNode }) => <div className="divide-y divide-line">{children}</div>;
export const Email = ({ children }: { children: string }) => <bdi dir="ltr" className="break-all">{children}</bdi>;
export function Head({ name, detail, status }: { name: string; detail?: ReactNode; status?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3"><Avatar name={name} size={46} /><div className="min-w-0"><h2 className="text-lg" dir="auto">{name}</h2>{detail && <p className="text-sm break-words text-calypso">{detail}</p>}</div></div>
      {status}
    </div>
  );
}
export function useHoursText() {
  const { t } = useTranslation('company');
  return (p: PlacementSummary) => t(p.hours.required === null ? 'hoursOnly' : 'hoursOf', { done: p.hours.completed, required: p.hours.required });
}
export function PlacementHead({ p, children }: { p: PlacementSummary; children?: ReactNode }) {
  const { t } = useTranslation('company');
  const hours = useHoursText();
  return (
    <Card>
      <Head name={p.student.name} detail={t('majorAt', { major: localName(p.major), university: localName(p.university) })} status={<PlacementStatusLabel status={p.status} />} />
      {p.hours.required !== null && <Progress value={p.hours.completed} max={p.hours.required} text={hours(p)} />}
      {children}
    </Card>
  );
}
export const PlacementDates = ({ p }: { p: PlacementSummary }) => {
  const { t } = useTranslation('company');
  return <Details rows={[[t('dates'), range(p.actualStart ?? p.plannedStart, p.plannedEnd)]]} />;
};

/** Confirmation with a mandatory reason that runs one endpoint. */
export function ReasonDialog<R>({ e, params, body = (reason) => ({ reason }), success, onDone, onClose, hint, label, ...p }: {
  e: Endpoint<R, z.ZodTypeAny | null>; params: Record<string, string>; body?: (reason: string) => unknown; success: string; onDone?: () => void;
  open: boolean; onClose: () => void; title: string; text?: ReactNode; confirm: string; cancel?: string; hint?: string; label?: string;
}) {
  const { t } = useTranslation('company');
  const a = useAction(e);
  const error = useErrorText();
  const close = () => { a.reset(); onClose(); };
  return (
    <ConfirmDialog {...p} onClose={close} busy={a.isPending} error={error(a.error)} reasonLabel={label ?? t('reason')} reasonHint={hint}
      onConfirm={(reason) => a.mutate({ params, body: body(reason) }, { onSuccess: () => { toast(success); close(); onDone?.(); } })} />
  );
}

export const controlClass = (error?: boolean) => cx('min-h-11 w-full rounded-[10px] border bg-white px-2 text-center text-ink disabled:border-line disabled:bg-mist', error ? 'border-2 border-danger' : 'border-waikawa');
/** True after the first failed submit, so errors appear only then. */
export function useTried() { const [tried, set] = useState(false); return { tried, fail: () => set(true) }; }
