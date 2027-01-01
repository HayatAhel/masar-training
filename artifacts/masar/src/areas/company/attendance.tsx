import { useState } from 'react';
import { useParams, useSearchParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type AttendanceRecord, type AttendanceStatus, type TraineeDay } from '@workspace/contracts';
import { Page } from '@/components/m/Page';
import { Icon } from '@/components/m/Icon';
import { Alert, Button, Card, Dialog, EmptyState, Input, MessagePage, Query, Status, Tabs, TextArea, cx } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { AttendanceTable } from '@/features/AttendanceTable';
import { useAction, useApi } from '@/lib/api';
import { today } from '@/lib/format';
import { PlacementHead, addDays, controlClass, useErrorText, useFmtDay, useTab, weekday } from './shared';

const STATUSES: AttendanceStatus[] = ['present', 'excused_absence', 'absent'];
const ON: Record<AttendanceStatus, string> = { present: 'border-ok bg-ok-bg text-ok', excused_absence: 'border-warn bg-warn-bg text-warn', absent: 'border-danger bg-danger-bg text-danger' };
const FILL: Record<AttendanceStatus, string> = { present: 'bg-info-bg', excused_absence: 'bg-warn-bg text-warn', absent: 'bg-danger-bg text-danger' };
const TONE = { present: 'success', excused_absence: 'warning', absent: 'error' } as const;

/** The server returns the last 14 days; earlier days are read in the trainee's own attendance page. */
const firstDay = () => addDays(today(), -13);
const inPeriod = (x: TraineeDay, day: string) => day >= x.periodStart && (!x.periodEnd || day <= x.periodEnd);
const recordOn = (x: TraineeDay, day: string) => x.records.find((r) => r.date === day);
const workday = (day: string) => weekday(day) <= 4;
/** Sunday to Thursday days of the last two weeks, before today, with no record. */
export function missingDays(x: TraineeDay) {
  if (x.suspended) return [];
  return Array.from({ length: 13 }, (_, i) => addDays(firstDay(), i)).filter((d) => workday(d) && inPeriod(x, d) && !recordOn(x, d));
}
export const dueToday = (x: TraineeDay) => !x.suspended && workday(today()) && inPeriod(x, today()) && !recordOn(x, today());

function StatusChoice({ value, onChange, label }: { value?: AttendanceStatus; onChange: (s: AttendanceStatus) => void; label: string }) {
  const { t } = useTranslation('company');
  return (
    <div role="group" aria-label={label} className="grid grid-cols-3 gap-2">
      {STATUSES.map((s) => <button key={s} type="button" aria-pressed={value === s} onClick={() => onChange(s)} className={cx('min-h-11 rounded-[10px] border px-2 lg:px-3.5', value === s ? cx('font-medium', ON[s]) : 'border-line bg-white')}>{t(`attendance.${s}`)}</button>)}
    </div>
  );
}
function Stepper({ label, onPrev, onNext }: { label: string; onPrev?: () => void; onNext?: () => void }) {
  const { t } = useTranslation('company');
  const cls = 'grid size-11 place-items-center rounded-[10px] text-calypso disabled:text-spindle';
  return (
    <div className="flex items-center justify-between gap-2 lg:justify-start">
      <button type="button" className={cls} disabled={!onPrev} onClick={onPrev} aria-label={t('attendance.earlier')}><Icon name="chevron-back" /></button>
      <span aria-live="polite" className="font-medium">{label}</span>
      <button type="button" className={cls} disabled={!onNext} onClick={onNext} aria-label={t('attendance.later')}><Icon name="chevron-next" /></button>
    </div>
  );
}

// ── one day ─────────────────────────────────────────────
interface Entry { status: AttendanceStatus; hours: string; notes: string }
const badHours = (e: Entry, max: number) => e.status === 'present' && !(e.hours.trim() && Number(e.hours) > 0 && Number(e.hours) <= max);
function OneDay({ rows, day, setDay, toWeek }: { rows: TraineeDay[]; day: string; setDay: (d: string) => void; toWeek: () => void }) {
  const { t } = useTranslation('company');
  const fmt = useFmtDay();
  const save = useAction(api.attendance.record);
  const error = useErrorText();
  const [draft, setDraft] = useState<Record<string, Entry>>({});
  const [tried, setTried] = useState(false);
  const [saved, setSaved] = useState(0);
  const here = rows.filter((x) => inPeriod(x, day));
  const open = here.filter((x) => !x.suspended && !recordOn(x, day));
  const filled = open.filter((x) => draft[x.placementId]);
  const bad = filled.filter((x) => badHours(draft[x.placementId]!, x.dailyMax));
  const maxes = [...new Set(open.map((x) => x.dailyMax))];
  const put = (x: TraineeDay, patch: Partial<Entry>) => setDraft((d) => {
    const old = d[x.placementId] ?? { status: 'present', hours: String(x.dailyMax), notes: '' };
    const next = { ...old, ...patch };
    if (patch.status) next.hours = patch.status === 'present' ? (old.status === 'present' ? old.hours : String(x.dailyMax)) : '0';
    return { ...d, [x.placementId]: next };
  });
  const go = (n: number) => { setDraft({}); setTried(false); setSaved(0); setDay(addDays(day, n)); };
  const submit = () => {
    setTried(true);
    if (bad.length || !filled.length) return;
    const entries = filled.map((x) => { const e = draft[x.placementId]!; return { placementId: x.placementId, date: day, status: e.status, hours: e.status === 'present' ? Number(e.hours) : 0, notes: e.notes.trim() || undefined }; });
    save.mutate({ body: { entries } }, { onSuccess: () => { setSaved(entries.length); setDraft({}); setTried(false); } });
  };
  if (saved) return <MessagePage icon="check" tone="success" title={t('attendance.savedTitle')} actions={<><Button onClick={toWeek}>{t('attendance.seeWeek')}</Button><Button variant="text" onClick={() => setSaved(0)}>{t('attendance.seeDay')}</Button></>}><p>{t('attendance.savedText', { count: saved, day: fmt(day) })}</p></MessagePage>;
  return (
    <Card>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Stepper label={fmt(day)} onPrev={day > firstDay() ? () => go(-1) : undefined} onNext={day < today() ? () => go(1) : undefined} />
        {open.length > 0 && <Button variant="secondary" compact icon="check" onClick={() => setDraft((d) => ({ ...d, ...Object.fromEntries(open.map((x) => [x.placementId, { status: 'present' as const, hours: String(x.dailyMax), notes: d[x.placementId]?.notes ?? '' }])) }))}>{maxes.length === 1 ? t('attendance.everyoneHours', { count: maxes[0] }) : t('attendance.everyone')}</Button>}
      </div>
      {here.length > 0 && !open.length && here.some((x) => recordOn(x, day)) && <Alert tone="info">{t('attendance.dayLocked')}</Alert>}
      {!here.length && <p className="py-4 text-calypso">{t('attendance.noneThatDay')}</p>}
      <div className="divide-y divide-line">
        {here.map((x) => {
          const r = recordOn(x, day);
          const e = draft[x.placementId];
          const wrong = tried && !!e && badHours(e, x.dailyMax);
          return (
            <div key={x.placementId} className="grid items-center gap-3 py-3 lg:grid-cols-[minmax(130px,180px)_auto_minmax(0,1fr)]">
              <span className="font-medium" dir="auto">{x.student.name}</span>
              {r ? <span className="flex items-center gap-3 lg:col-span-2"><Status tone={TONE[r.status]}>{t(`core:attendanceStatus.${r.status}`)}</Status>{t('hoursCount', { count: r.hours })}</span>
                : x.suspended ? <span className="flex flex-wrap items-center gap-3 lg:col-span-2"><Status tone="warning">{t('core:placementStatus.suspended')}</Status><span className="text-calypso">{t('attendance.closed')}</span></span>
                : <>
                  <StatusChoice label={x.student.name} value={e?.status} onChange={(status) => put(x, { status })} />
                  <div className="flex items-center gap-2">
                    <input type="number" inputMode="decimal" min={0} max={x.dailyMax} step="0.5" aria-label={`${t('hours')}: ${x.student.name}`} aria-invalid={wrong} disabled={!!e && e.status !== 'present'} value={e?.hours ?? ''} onChange={(ev) => put(x, { hours: ev.target.value })} className={cx(controlClass(wrong), 'max-w-[72px]')} />
                    <span className="text-sm text-calypso">{t('attendance.hoursUnit')}</span>
                    <input type="text" dir="auto" maxLength={500} aria-label={`${t('note')}: ${x.student.name}`} placeholder={t('note')} value={e?.notes ?? ''} onChange={(ev) => put(x, { notes: ev.target.value })} className={cx(controlClass(), 'min-w-0 px-3 text-start')} />
                  </div>
                  {wrong && <p className="text-sm text-danger lg:col-span-3">{t('attendance.tooMany', { count: x.dailyMax })}</p>}
                </>}
            </div>
          );
        })}
      </div>
      {save.error && <Alert tone="error">{error(save.error)}</Alert>}
      {tried && (bad.length > 0 || !filled.length) && <p role="alert" className="text-danger">{bad.length ? t('attendance.fix', { count: bad.length }) : t('attendance.nothing')}</p>}
      {open.length > 0 && <Button className="lg:self-start" busy={save.isPending} onClick={submit}>{t('attendance.save')}</Button>}
    </Card>
  );
}

// ── whole week ──────────────────────────────────────────
type Cell = { status: AttendanceStatus; hours: number } | 'bad' | null;
/** A number of hours, E/ع for excused, A/غ for absent. */
function parse(v: string, max: number): Cell {
  const s = v.trim().toLowerCase().replace(',', '.');
  if (!s) return null;
  if (s === 'e' || s === 'ع') return { status: 'excused_absence', hours: 0 };
  if (s === 'a' || s === 'غ') return { status: 'absent', hours: 0 };
  const n = Number(s);
  return Number.isFinite(n) && n > 0 && n <= max ? { status: 'present', hours: n } : 'bad';
}
function WholeWeek({ rows }: { rows: TraineeDay[] }) {
  const { t } = useTranslation('company');
  const fmt = useFmtDay();
  const save = useAction(api.attendance.record);
  const error = useErrorText();
  const [start, setStart] = useState(() => addDays(today(), -weekday(today())));
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [tried, setTried] = useState(false);
  const days = [0, 1, 2, 3, 4].map((n) => addDays(start, n));
  const here = rows.filter((x) => days.some((d) => inPeriod(x, d)));
  const cells = here.flatMap((x) => days.map((d) => ({ x, d, key: `${x.placementId}:${d}` }))).filter(({ key }) => draft[key]?.trim());
  const bad = cells.filter(({ x, key }) => parse(draft[key]!, x.dailyMax) === 'bad');
  const editable = (x: TraineeDay, d: string) => !x.suspended && inPeriod(x, d) && !recordOn(x, d) && d <= today() && d >= firstDay();
  const anyOpen = here.some((x) => days.some((d) => editable(x, d)));
  const go = (n: number) => { setDraft({}); setTried(false); setStart(addDays(start, n)); };
  const submit = async () => {
    setTried(true);
    if (bad.length || !cells.length) return;
    const entries = cells.map(({ x, d, key }) => ({ placementId: x.placementId, date: d, ...(parse(draft[key]!, x.dailyMax) as { status: AttendanceStatus; hours: number }) }));
    try {
      for (let i = 0; i < entries.length; i += 100) await save.mutateAsync({ body: { entries: entries.slice(i, i + 100) } });
      setDraft({}); setTried(false); toast(t('attendance.savedTitle'));
    } catch { /* shown below from save.error */ }
  };
  const grid = 'grid grid-cols-5 items-center gap-2 lg:grid-cols-[minmax(0,1fr)_repeat(5,72px)_72px]';
  const button = anyOpen && <Button className="w-full lg:w-auto" busy={save.isPending} onClick={() => void submit()}>{t('attendance.saveWeek')}</Button>;
  return (
    <Card>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Stepper label={t('attendance.weekRange', { from: fmt(days[0]!, { day: 'numeric', month: 'long' }), to: fmt(days[4]!, { day: 'numeric', month: 'long' }) })}
          onPrev={days[0]! > firstDay() ? () => go(-7) : undefined} onNext={addDays(start, 7) <= today() ? () => go(7) : undefined} />
        <div className="hidden lg:block">{button}</div>
      </div>
      <p className="text-sm lg:text-base">{t(anyOpen ? 'attendance.weekHelp' : 'attendance.weekLocked')}</p>
      {!here.length ? <p className="py-4 text-calypso">{t('attendance.noneThatWeek')}</p> : (
        <div>
          <div className={cx(grid, 'rounded-lg bg-mist px-2 py-2 text-center text-sm text-calypso max-lg:hidden')}><span className="text-start">{t('student')}</span>{days.map((d) => <span key={d}>{fmt(d, { weekday: 'short', day: 'numeric' })}</span>)}<span>{t('attendance.total')}</span></div>
          <div className="divide-y divide-line">
            {here.map((x) => {
              const total = days.reduce((n, d) => { const c = parse(draft[`${x.placementId}:${d}`] ?? '', x.dailyMax); return n + (recordOn(x, d)?.hours ?? (c && c !== 'bad' ? c.hours : 0)); }, 0);
              return (
                <div key={x.placementId} className={cx(grid, 'py-3 lg:px-2')}>
                  <div className="col-span-3 min-w-0 lg:order-1 lg:col-span-1"><span className="font-medium break-words" dir="auto">{x.student.name}</span>{x.suspended && <span className="block"><Status tone="warning">{t('core:placementStatus.suspended')}</Status></span>}</div>
                  <div className="col-span-2 text-end font-medium lg:order-3 lg:col-span-1 lg:text-center"><span className="lg:hidden">{t('hoursCount', { count: total })}</span><span className="hidden lg:inline">{total}</span></div>
                  {days.map((d) => {
                    const key = `${x.placementId}:${d}`;
                    const r = recordOn(x, d);
                    const name = `${x.student.name}, ${fmt(d)}`;
                    const wrong = tried && parse(draft[key] ?? '', x.dailyMax) === 'bad';
                    return (
                      <div key={d} className="flex flex-col gap-1 self-start text-center lg:order-2">
                        <span className="text-xs text-calypso lg:hidden">{fmt(d, { weekday: 'short', day: 'numeric' })}</span>
                        {r ? <span aria-label={`${name}: ${t(`core:attendanceStatus.${r.status}`)}, ${t('hoursCount', { count: r.hours })}`} className={cx('grid min-h-11 place-items-center rounded-[10px] text-sm', FILL[r.status])}>{r.status === 'present' ? r.hours : t(`attendance.${r.status}`)}</span>
                          : <input dir="auto" maxLength={5} autoComplete="off" aria-label={name} aria-invalid={wrong} disabled={!editable(x, d)} value={draft[key] ?? ''} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} className={controlClass(wrong)} />}
                        {!r && d < today() && editable(x, d) && !draft[key] && <span className="text-xs text-warn">{t('attendance.missing')}</span>}
                      </div>
                    );
                  })}
                  {tried && days.some((d) => parse(draft[`${x.placementId}:${d}`] ?? '', x.dailyMax) === 'bad') && <p className="col-span-full text-sm text-danger lg:order-4">{t('attendance.tooMany', { count: x.dailyMax })}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}
      {save.error && <Alert tone="error">{error(save.error)}</Alert>}
      {tried && (bad.length > 0 || !cells.length) && <p role="alert" className="text-danger">{bad.length ? t('attendance.fix', { count: bad.length }) : t('attendance.nothing')}</p>}
      <div className="lg:hidden">{button}</div>
    </Card>
  );
}
export function Attendance() {
  const { t } = useTranslation('company');
  const [tab, setTab] = useTab(['day', 'week'] as const);
  const [params, setParams] = useSearchParams();
  const asked = params.get('date');
  const [day, setDayState] = useState(asked && /^\d{4}-\d{2}-\d{2}$/.test(asked) && asked >= firstDay() && asked <= today() ? asked : today());
  const setDay = (d: string) => { setDayState(d); setParams({ tab: 'day', date: d }, { replace: true }); };
  const q = useApi(api.attendance.trainees);
  return (
    <Page title={t('core:nav.attendance')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'day', label: t('attendance.oneDay') }, { value: 'week', label: t('attendance.wholeWeek') }]} />}>
      <Query q={q}>{(rows) => !rows.length ? <EmptyState title={t('trainees.empty')} text={t('supervisor.emptyText')} /> : tab === 'day' ? <OneDay rows={rows} day={day} setDay={setDay} toWeek={() => setTab('week')} /> : <WholeWeek rows={rows} />}</Query>
    </Page>
  );
}

// ── one trainee, with corrections ───────────────────────
function Correct({ r, max, onClose }: { r: AttendanceRecord; max: number | null; onClose: () => void }) {
  const { t } = useTranslation('company');
  const fmt = useFmtDay();
  const a = useAction(api.attendance.correct);
  const error = useErrorText();
  const [tried, setTried] = useState(false);
  const [f, setF] = useState<Entry>({ status: r.status, hours: String(r.hours), notes: r.notes ?? '' });
  const [reason, setReason] = useState('');
  const limit = max ?? 24;
  const wrong = badHours(f, limit);
  const submit = () => {
    setTried(true);
    if (wrong || !reason.trim()) return;
    a.mutate({ params: { id: r.id }, body: { status: f.status, hours: f.status === 'present' ? Number(f.hours) : 0, notes: f.notes.trim() || undefined, reason: reason.trim() } }, { onSuccess: () => { toast(t('core:saved')); onClose(); } });
  };
  return (
    <Dialog open onClose={onClose} title={t('correct.title', { day: fmt(r.date) })} footer={<><Button busy={a.isPending} onClick={submit}>{t('correct.save')}</Button><Button variant="secondary" onClick={onClose}>{t('core:cancel')}</Button></>}>
      <StatusChoice label={t('status')} value={f.status} onChange={(status) => setF({ ...f, status, hours: status === 'present' ? (Number(f.hours) > 0 ? f.hours : '') : '0' })} />
      <div className="grid grid-cols-2 items-start gap-4">
        <Input label={t('correct.recorded')} value={r.hours} readOnly />
        <Input type="number" inputMode="decimal" step="0.5" min={0} max={limit} label={t('correct.hours')} disabled={f.status !== 'present'} value={f.hours} onChange={(e) => setF({ ...f, hours: e.target.value })} error={tried && wrong ? t('attendance.tooMany', { count: limit }) : undefined} />
      </div>
      <Input label={t('note')} optional maxLength={500} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
      <TextArea label={t('correct.reason')} hint={t('correct.hint')} maxLength={1000} value={reason} onChange={(e) => setReason(e.target.value)} error={tried && !reason.trim() ? t('correct.missing') : undefined} />
      {a.error && <Alert tone="error">{error(a.error)}</Alert>}
    </Dialog>
  );
}
export function TraineeAttendance({ supervisor }: { supervisor?: boolean }) {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const p = useApi(api.placements.get, { params: { id: id! } });
  const q = useApi(api.attendance.sheet, { params: { id: id! } });
  const [editing, setEditing] = useState<AttendanceRecord | null>(null);
  return (
    <Page title={t('core:nav.attendance')} back={`/trainees/${id}`}>
      <Query q={p}>{(x) => <PlacementHead p={{ ...x, hours: { ...x.hours, required: null } }} />}</Query>
      {!supervisor && <p>{t('attendance.readOnly')}</p>}
      <Query q={q}>{(sheet) => <>
        <AttendanceTable sheet={sheet} action={supervisor && sheet.canCorrect ? (r) => <Button variant="text" compact onClick={() => setEditing(r)}>{t('correct.button')}</Button> : undefined} />
        {editing && <Correct key={editing.id} r={editing} max={sheet.hours.dailyMax} onClose={() => setEditing(null)} />}
      </>}</Query>
    </Page>
  );
}
