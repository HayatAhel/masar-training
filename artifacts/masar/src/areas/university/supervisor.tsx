import { useState } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { useQueries } from '@tanstack/react-query';
import { api, type AttendanceRecord, type DocumentRow, type PlacementSummary } from '@workspace/contracts';
import { Button, EmptyState, Query, Status, Table, Tabs, TextLink, cx } from '@/components/m/ui';
import { Icon } from '@/components/m/Icon';
import { Page } from '@/components/m/Page';
import { DocumentStateLabel } from '@/features/status';
import { call, contextKey, useApi } from '@/lib/api';
import { fmtDate, localName, today } from '@/lib/format';
import { ACTIVE, useParam } from './shared';

// ── attendance of one week, read-only ───────────────────
const addDays = (d: string, n: number) => { const x = new Date(`${d}T00:00:00Z`); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const weekDay = (d: string) => new Date(`${d}T00:00:00Z`).getUTCDay();

export function AttendancePage() {
  const { t } = useTranslation('university');
  const now = today();
  const thisWeek = addDays(now, -weekDay(now));
  const [start, setStart] = useState(thisWeek);
  const q = useApi(api.placements.list);
  const end = addDays(start, 4);
  return (
    <Page title={t('attendance')} actions={
      <div className="flex items-center gap-2 self-start">
        <Button variant="text" compact className="w-11 px-0" aria-label={t('previousWeek')} onClick={() => setStart(addDays(start, -7))}><Icon name="chevron-back" /></Button>
        <span aria-live="polite" className="font-medium">{t('range', { from: fmtDate(start), to: fmtDate(end) })}</span>
        <Button variant="text" compact className="w-11 px-0" aria-label={t('nextWeek')} disabled={start >= thisWeek} onClick={() => setStart(addDays(start, 7))}><Icon name="chevron-next" /></Button>
      </div>
    }>
      <p>{t('attendanceText')}</p>
      <Query q={q}>{(list) => { const rows = list.filter((p) => ACTIVE.includes(p.status)); return rows.length ? <Week rows={rows} start={start} /> : <EmptyState title={t('noStudentsYet')} text={t('noStudentsText')} />; }}</Query>
    </Page>
  );
}
function Week({ rows, start }: { rows: PlacementSummary[]; start: string }) {
  const { t, i18n } = useTranslation('university');
  const sheets = useQueries({ queries: rows.map((p) => ({ queryKey: [api.attendance.sheet.path, { id: p.id }, null, contextKey], queryFn: () => call(api.attendance.sheet, { params: { id: p.id } }) })) });
  const last = addDays(start, 6);
  const week = rows.map((p, i) => ({ p, q: sheets[i]!, days: new Map((sheets[i]!.data?.records ?? []).filter((r) => r.date >= start && r.date <= last).map((r) => [r.date, r])) }));
  // Friday and Saturday appear only when somebody trained on them.
  const days = [0, 1, 2, 3, 4, 5, 6].map((n) => addDays(start, n)).filter((d, n) => n < 5 || week.some((w) => w.days.has(d)));
  const head = new Intl.DateTimeFormat(i18n.language === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', timeZone: 'UTC' });
  const total = (m: Map<string, AttendanceRecord>) => Math.round([...m.values()].reduce((s, r) => s + r.hours, 0) * 100) / 100;
  const link = (p: PlacementSummary) => `/students/${p.id}/attendance`;
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white lg:block">
        <table className="w-full">
          <thead className="bg-mist text-sm text-calypso"><tr><th className="px-[18px] py-3 text-start font-medium">{t('student')}</th>{days.map((d) => <th key={d} className="px-3 py-3 text-start font-medium">{head.format(new Date(`${d}T00:00:00Z`))}</th>)}<th className="px-3 py-3 text-start font-medium">{t('total')}</th><th /></tr></thead>
          <tbody className="divide-y divide-line">{week.map(({ p, q, days: m }) => (
            <tr key={p.id}>
              <td className="px-[18px] py-[9px]"><span dir="auto" className="block font-medium">{p.student.name}</span><span className="block text-sm text-calypso">{localName(p.company)}</span></td>
              {q.isError ? <td colSpan={days.length + 1} className="px-3 text-sm text-danger">{t('sheetFailed')}</td> : q.isLoading ? <td colSpan={days.length + 1} className="px-3"><div role="status" aria-label={t('core:loading')} className="h-3.5 rounded-[7px] bg-line" /></td> : (
                <>{days.map((d) => { const r = m.get(d); return <td key={d} className="px-3 py-[9px]">{!r ? <span className="text-sm text-calypso">{t('notRecorded')}</span> : r.status === 'present' ? r.hours : <Status tone={r.status === 'absent' ? 'error' : 'warning'}>{t(r.status === 'absent' ? 'absentShort' : 'excusedShort')}</Status>}</td>; })}<td className="px-3 py-[9px] font-semibold">{total(m)}</td></>
              )}
              <td className="px-[18px] py-[9px] text-end"><TextLink href={link(p)} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <ul className="flex flex-col gap-3 lg:hidden">{week.map(({ p, q, days: m }) => (
        <li key={p.id}><Link href={link(p)} className="flex flex-col gap-3 rounded-2xl border border-line bg-white px-4 py-3.5">
          <span className="flex items-start justify-between gap-3"><span><span dir="auto" className="block font-medium">{p.student.name}</span><span className="block text-sm text-calypso">{localName(p.company)}</span></span>{q.data && <span className="font-medium whitespace-nowrap">{t('hoursN', { count: total(m) })}</span>}</span>
          {q.isError ? <span className="text-sm text-danger">{t('sheetFailed')}</span> : (
            <span className="grid grid-flow-col auto-cols-fr gap-1.5">{days.map((d) => {
              const r = m.get(d);
              return <span key={d} className={cx('rounded-lg border py-1.5 text-center text-sm', !r ? 'border-line' : r.status === 'present' ? 'border-info-bg bg-info-bg' : r.status === 'absent' ? 'border-danger-bg bg-danger-bg text-danger' : 'border-warn-bg bg-warn-bg text-warn')}><span className="block">{Number(d.slice(8))}</span><span className="block font-semibold">{!r ? '–' : r.status === 'present' ? r.hours : t(r.status === 'absent' ? 'absentShort' : 'excusedShort')}</span></span>;
            })}</span>
          )}
        </Link></li>
      ))}</ul>
    </>
  );
}

// ── documents ───────────────────────────────────────────
const byDue = (a: DocumentRow, b: DocumentRow) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999');

/** Supervisors use all tabs. A coordinator opens it from the Overview for documents that need the coordinator. */
export function DocumentsPage() {
  const { t } = useTranslation('university');
  const q = useApi(api.documents.list);
  const [tab, setTab] = useParam('tab', ['review', 'send', 'done'] as const, 'review');
  const lists = {
    review: (q.data ?? []).filter((d) => d.canReview).sort(byDue),
    send: (q.data ?? []).filter((d) => d.canSubmit).sort(byDue),
    done: (q.data ?? []).filter((d) => !d.canReview && !d.canSubmit && d.state !== 'not_submitted' && d.state !== 'waived').sort((a, b) => byDue(b, a)),
  };
  const empty = { review: ['nothingToReview', 'nothingToReviewText'], send: ['nothingSendTitle', 'nothingSendText'], done: ['noDone', 'noDoneText'] }[tab] as [string, string];
  const label = tab === 'review' ? 'core:review' : tab === 'send' ? 'core:send' : 'core:open';
  return (
    <Page title={t('documents')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'review', label: t('toReview'), count: lists.review.length }, { value: 'send', label: t('toSend'), count: lists.send.length }, { value: 'done', label: t('done') }]} />}>
      <Query q={q}>{() => (
        <>
          {tab !== 'done' && lists[tab].length > 0 && <p>{t(tab === 'review' ? 'oldest' : 'toSendText')}</p>}
          <Table rows={lists[tab]} rowKey={(d) => d.id} empty={<EmptyState title={t(empty[0])} text={t(empty[1])} />}
            columns={[{ head: t('document'), cell: (d) => <span dir="auto">{d.title}</span> }, { head: t(tab === 'send' ? 'about' : 'student'), cell: (d) => <span dir="auto">{d.student.name}</span> }, { head: t('due'), cell: (d) => fmtDate(d.dueDate) }]}
            status={{ head: t('status'), cell: (d) => <DocumentStateLabel state={d.state} overdue={d.overdue} /> }}
            action={(d) => <TextLink href={`/documents/${d.id}`} label={`${t(label)}: ${d.title}, ${d.student.name}`}>{t(label)}</TextLink>} />
        </>
      )}</Query>
    </Page>
  );
}
