import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type ApplicationStatus, type DocumentRow, type HoursSummary, type PlacementStatus, type PlacementSummary } from '@workspace/contracts';
import { Alert, Card, Progress, Status, cx, type Tone } from '@/components/m/ui';
import { Icon, type IconName } from '@/components/m/Icon';
import { useApi, type ApiError } from '@/lib/api';
import { useSession } from '@/lib/session';
import { fmtDate } from '@/lib/format';

const COMMITTED: PlacementStatus[] = ['approved_awaiting_start', 'in_progress', 'suspended', 'pending_final_requirements', 'ready_for_university_approval'];
const ENDED: PlacementStatus[] = ['completed', 'failed', 'cancelled'];
const CLOSED: PlacementStatus[] = [...ENDED, 'rejected', 'withdrawn'];
export const isCommitted = (p: PlacementSummary) => COMMITTED.includes(p.status);
export const isClosed = (p: { status: PlacementStatus }) => CLOSED.includes(p.status);
export const hasStarted = (p: PlacementSummary) => !!p.actualStart || ['in_progress', 'suspended', 'pending_final_requirements', 'ready_for_university_approval', 'completed', 'failed'].includes(p.status);

/** Newest first, then: `current` is the committed training or the request that is furthest along. */
export function arrange(list: PlacementSummary[]) {
  const all = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const current = all.find(isCommitted) ?? all.find((p) => p.status === 'pending_university_approval') ?? all.find((p) => !isClosed(p)) ?? null;
  const ended = !current && all[0] && ENDED.includes(all[0].status) ? all[0] : null;
  return { all, current, shown: current ?? ended, committed: all.find(isCommitted) ?? null, closed: all.filter(isClosed), others: all.filter((p) => !isClosed(p) && p.id !== current?.id) };
}
export const usePlacements = () => useApi(api.placements.list);
export const useMajorPending = () => { const { me } = useSession(); return !!me?.student && !me.student.majorConfirmed; };

/** Documents the student has to send now: changes first, then by due date. */
export const toSend = (rows: DocumentRow[]) => byDue(rows.filter((d) => d.canSubmit && (d.state === 'revision_requested' || d.state === 'not_submitted')))
  .sort((a, b) => Number(b.state === 'revision_requested') - Number(a.state === 'revision_requested'));
export const byDue = (rows: DocumentRow[]) => [...rows].sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999') || a.occurrence - b.occurrence);

/** Server errors by code; anything unknown becomes a translated general message. */
export function useErrorText() {
  const { t, i18n } = useTranslation('student');
  return (e: ApiError | null | undefined) => (e ? t(i18n.exists(`student:errors.${e.code}`) ? `errors.${e.code}` : 'errors.generic') : undefined);
}

export function OrgHead({ name, detail, children, large }: { name: string; detail?: ReactNode; children?: ReactNode; large?: boolean }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-3">
        <span className={cx('grid shrink-0 place-items-center rounded-[10px] bg-citrine', large ? 'size-14' : 'size-11')}><Icon name="organization" size={large ? 26 : 20} /></span>
        <div className="min-w-0"><h2 className={cx('break-words', large ? 'text-[22px] lg:text-2xl' : 'text-lg')}>{name}</h2>{detail && <p className="text-sm text-calypso">{detail}</p>}</div>
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function HoursCard({ hours, status }: { hours: HoursSummary; status?: ReactNode }) {
  const { t } = useTranslation('student');
  const { completed, required, remaining } = hours;
  return (
    <Card title={t('trainingHours')} action={status}>
      <p><span className="font-heading text-[34px] leading-tight font-semibold">{completed}</span>{required !== null && <> {t('hoursOf', { count: required })}</>}</p>
      {required !== null && <Progress value={completed} max={required} text={remaining ? t('remaining', { count: remaining }) : t('hoursDone')} />}
    </Card>
  );
}

export interface Step { key: string; done: boolean; title: string; detail?: string; href?: string; status: ReactNode }
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="divide-y divide-line">
      {steps.map((s) => (
        <li key={s.key} className="flex items-center gap-3 py-2.5">
          <span aria-hidden="true" className={cx('grid size-[30px] shrink-0 place-items-center rounded-full', s.done ? 'bg-calypso text-white' : 'border-[3px] border-danube')}>{s.done && <Icon name="check" size={16} />}</span>
          <span className="min-w-0 grow">
            {s.href ? <Link href={s.href} dir="auto" className="block font-medium text-calypso underline underline-offset-4">{s.title}</Link> : <span className="block font-medium">{s.title}</span>}
            {s.detail && <span className="block text-sm text-calypso">{s.detail}</span>}
          </span>
          {s.status}
        </li>
      ))}
    </ol>
  );
}

const rowClass = 'flex min-h-12 w-full items-center gap-3 py-2.5 text-start hover:text-calypso';
export function RowLink({ href, title, detail, icon }: { href: string; title: ReactNode; detail?: ReactNode; icon?: IconName }) {
  return (
    <Link href={href} className={rowClass}>
      {icon && <Icon name={icon} className="text-calypso" />}
      <span className="min-w-0 grow"><span className="block font-medium break-words">{title}</span>{detail && <span className="block text-sm text-calypso">{detail}</span>}</span>
      <Icon name="chevron-next" className="text-calypso" />
    </Link>
  );
}

const A: Record<ApplicationStatus, Tone> = { submitted: 'info', under_review: 'info', accepted: 'success', committed: 'success', rejected: 'neutral', withdrawn: 'neutral' };
export function ApplicationStatusLabel({ status }: { status: ApplicationStatus }) {
  const { t } = useTranslation('student');
  return <Status tone={A[status]}>{t(`app.s.${status}`)}</Status>;
}
export function MajorAlert() {
  const { t } = useTranslation('student');
  return useMajorPending() ? <Alert tone="warning">{t('major.alert')}</Alert> : null;
}
export function useDue() {
  const { t } = useTranslation('student');
  return (d: string | null) => (d ? t('due', { date: fmtDate(d) }) : t('noDue'));
}
export const MISSING_COMPANY = '/support?new=missing_company';
