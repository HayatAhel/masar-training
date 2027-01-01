import { useEffect, useState, type ReactNode } from 'react';
import { useLocation, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type Endpoint, type HoursSummary, type PlacementStatus, type PlacementSummary } from '@workspace/contracts';
import type { z } from 'zod';
import { Alert, Avatar, EmptyState, SearchInput, Select, Status, type Tone } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { useAction, type ApiError, type CallOptions } from '@/lib/api';
import { fmtDate } from '@/lib/format';

export const ACTIVE: PlacementStatus[] = ['in_progress', 'suspended', 'pending_final_requirements', 'ready_for_university_approval'];
export const COMMITTED: PlacementStatus[] = ['approved_awaiting_start', ...ACTIVE];
export const CLOSED: PlacementStatus[] = ['completed', 'failed', 'cancelled', 'rejected', 'withdrawn'];

/** Mutation with a success message and a translated error text. `toastError` is for row actions without a form. */
export function useAct<R>(endpoint: Endpoint<R, z.ZodTypeAny | null>, toastError = false) {
  const { t, i18n } = useTranslation('university');
  const a = useAction(endpoint);
  const text = (e: ApiError) => t(i18n.exists(`university:errors.${e.code}`) ? `errors.${e.code}` : 'errors.generic');
  return {
    busy: a.isPending,
    error: a.error && !toastError ? text(a.error) : undefined,
    reset: a.reset,
    run: (o: CallOptions | undefined, done: string | null, then?: (r: R) => void) =>
      a.mutate(o, { onSuccess: (r) => { if (done) toast(done); then?.(r); }, onError: (e) => { if (toastError) toast(text(e)); } }),
  };
}
export const ErrorNote = ({ error }: { error?: string }) => (error ? <Alert tone="error">{error}</Alert> : null);

/** Reads and writes one value of the query string, so tabs and filters survive Back. */
export function useParam<T extends string>(key: string, values: readonly T[], initial: T): [T, (v: T) => void] {
  const search = useSearch();
  const [path, navigate] = useLocation();
  const found = new URLSearchParams(search).get(key) as T | null;
  return [found && values.includes(found) ? found : initial, (v) => navigate(`${path}?${key}=${encodeURIComponent(v)}`, { replace: true })];
}
/** Search text that may arrive in the address as `?q=`. */
export function useSearchText() {
  const q = new URLSearchParams(useSearch()).get('q') ?? '';
  const [value, set] = useState(q);
  useEffect(() => { set(q); }, [q]);
  return [value, set] as const;
}
export const matches = (q: string, ...fields: (string | null | undefined)[]) => {
  const s = q.trim().toLocaleLowerCase();
  return !s || fields.some((f) => f?.toLocaleLowerCase().includes(s));
};

export function Filters({ q, onQ, label, children }: { q: string; onQ: (v: string) => void; label: string; children?: ReactNode }) {
  return <div className="flex flex-col gap-3 lg:flex-row"><SearchInput value={q} onChange={onQ} label={label} />{children}</div>;
}
export function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  const { t } = useTranslation('university');
  return (
    <div className="lg:w-60"><Select bare label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{`${label}: ${t('all')}`}</option>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </Select></div>
  );
}
export function NoMatch() {
  const { t } = useTranslation('university');
  return <EmptyState title={t('noMatch')} text={t('noMatchText')} />;
}

export function PersonHead({ name, sub, status }: { name: string; sub?: ReactNode; status?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
      <div className="flex min-w-0 items-center gap-3"><Avatar name={name} size={44} /><div className="min-w-0"><h2 dir="auto" className="text-lg break-words">{name}</h2>{sub && <p className="text-sm text-calypso break-words">{sub}</p>}</div></div>
      {status}
    </div>
  );
}
/** Two-line list row used in side cards. */
export function Row({ title, sub, end }: { title: ReactNode; sub?: ReactNode; end?: ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0"><span dir="auto" className="block font-medium break-words">{title}</span>{sub && <span className="block text-sm text-calypso break-words">{sub}</span>}</div>
      {end && <div className="shrink-0">{end}</div>}
    </li>
  );
}
export const Rows = ({ children }: { children: ReactNode }) => <ul className="divide-y divide-line">{children}</ul>;

export function useHoursText() {
  const { t } = useTranslation('uniPlacement');
  return (h: HoursSummary) => `${h.completed} ${h.required === null ? t('hoursNoTotal') : t('hoursOf', { count: h.required })}`;
}
export function HoursBar({ hours }: { hours: HoursSummary }) {
  const { t } = useTranslation('uniPlacement');
  const text = useHoursText()(hours);
  const max = hours.required ?? 0;
  return (
    <div className="flex flex-col gap-1.5">
      <p><strong className="font-heading text-2xl font-semibold">{hours.completed}</strong> {hours.required === null ? t('hoursNoTotal') : t('hoursOf', { count: hours.required })}</p>
      <div role="progressbar" aria-label={t('hours')} aria-valuenow={hours.completed} aria-valuemin={0} aria-valuemax={max} aria-valuetext={text} className="h-2.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-calypso" style={{ width: `${max ? Math.min(100, (hours.completed / max) * 100) : 0}%` }} />
      </div>
    </div>
  );
}
export function useDates() {
  const { t } = useTranslation('uniPlacement');
  return (p: PlacementSummary, withYear = false) => t('range', { from: fmtDate(p.actualStart ?? p.plannedStart, withYear), to: fmtDate(p.plannedEnd, withYear) });
}

export type TrainingState = 'suspended' | 'ready' | 'review' | 'overdue' | 'finishing' | 'track';
export const STATES: TrainingState[] = ['track', 'review', 'overdue', 'finishing', 'ready', 'suspended'];
export const trainingState = (p: PlacementSummary, supervisor = false): TrainingState =>
  p.status === 'suspended' ? 'suspended' : p.status === 'ready_for_university_approval' ? 'ready'
    : supervisor && p.documentsToReview > 0 ? 'review' : p.overdueDocuments > 0 ? 'overdue' : p.status === 'pending_final_requirements' ? 'finishing' : 'track';
const STATE_TONE: Record<TrainingState, Tone> = { suspended: 'warning', ready: 'info', review: 'warning', overdue: 'error', finishing: 'info', track: 'success' };
export function TrainingStateLabel({ p, supervisor }: { p: PlacementSummary; supervisor?: boolean }) {
  const { t } = useTranslation('uniPlacement');
  const s = trainingState(p, supervisor);
  const text = s === 'review' ? t('reviewN', { count: p.documentsToReview }) : s === 'overdue' ? (supervisor ? t('behind') : t('overdueN', { count: p.overdueDocuments })) : t(`state.${s}`);
  return <Status tone={s === 'overdue' && !supervisor ? 'warning' : STATE_TONE[s]}>{text}</Status>;
}

/** Opens the private conversation with a person. */
export function useMessage() {
  const [, navigate] = useLocation();
  const start = useAct(api.messages.start, true);
  return { busy: start.busy, open: (userId: string) => start.run({ body: { userId } }, null, (r) => navigate(r.id ? `/messages/${r.id}` : '/messages')) };
}
