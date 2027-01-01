import { useLocation, useParams, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type DocumentRow, type PlacementDetail, type PlacementSummary } from '@workspace/contracts';
import { Alert, Button, Card, Details, EmptyState, LinkButton, Query, Quote, Status, Table, Tabs, TextLink, Tiles } from '@/components/m/ui';
import { Columns, Page } from '@/components/m/Page';
import { Icon, type IconName } from '@/components/m/Icon';
import { AttendanceTable } from '@/features/AttendanceTable';
import { DocumentStateLabel, PlacementStatusLabel } from '@/features/status';
import { useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { RowLink, arrange, byDue, hasStarted, isClosed, useDue, usePlacements } from './common';
import { Outcome, PlacementProgress } from './placement';

type Tab = 'progress' | 'requirements' | 'history';
export function TrainingPage() {
  const { t } = useTranslation('student');
  const [, navigate] = useLocation();
  const param = new URLSearchParams(useSearch()).get('tab');
  const tab: Tab = param === 'requirements' || param === 'history' ? param : 'progress';
  const q = usePlacements();
  return (
    <Page title={t('training.title')} tabs={<Tabs<Tab> value={tab} onChange={(v) => navigate(v === 'progress' ? '/training' : `/training?tab=${v}`)} items={(['progress', 'requirements', 'history'] as const).map((v) => ({ value: v, label: t(`training.${v}`) }))} />}>
      <Query q={q}>{(list) => {
        const { shown, others, closed } = arrange(list);
        if (tab === 'history') return <History rows={closed} />;
        if (tab === 'requirements') return shown ? <Requirements p={shown} /> : <EmptyState title={t('req.emptyTitle')} text={t('req.emptyText')} action={<LinkButton href="/companies">{t('browse')}</LinkButton>} />;
        return shown ? <PlacementProgress id={shown.id} others={others} /> : <EmptyState title={t('training.noneTitle')} text={t('training.noneText')} action={<LinkButton href="/companies">{t('browse')}</LinkButton>} />;
      }}</Query>
    </Page>
  );
}

function Requirements({ p }: { p: PlacementSummary }) {
  const { t } = useTranslation('student');
  const q = useApi(api.documents.list, { query: { placementId: p.id } });
  const num = (n: number | null) => (n === null ? '—' : t('hours', { count: n }));
  return (
    <>
      {!hasStarted(p) && !isClosed(p) && <Alert tone="info">{t('req.changeable')}</Alert>}
      <Tiles items={[{ label: t('trainingHours'), value: num(p.hours.required) }, { label: t('dailyMax'), value: num(p.hours.dailyMax) }, { label: t('term'), value: p.term ?? '—' }]} />
      <Query q={q}>{(docs) => {
        const groups = new Map<string, DocumentRow[]>();
        for (const d of byDue(docs)) groups.set(d.title, [...(groups.get(d.title) ?? []), d]);
        return (
          <Table rows={[...groups.values()]} rowKey={(g) => g[0]!.id} empty={<EmptyState title={t('req.docsEmptyTitle')} text={t('req.docsEmptyText')} />}
            columns={[
              { head: t('req.document'), cell: (g) => <span dir="auto">{g[0]!.title}</span> },
              { head: t('req.when'), cell: (g) => (g.length > 1 && g[0]!.dueDate ? t('req.dates', { count: g.length, from: fmtDate(g[0]!.dueDate) }) : g[0]!.dueDate ? fmtDate(g[0]!.dueDate) : t('noDue')) },
              { head: t('req.kind'), cell: (g) => (g[0]!.mandatory ? t('req.yes') : t('core:optional')) },
            ]}
            action={(g) => <TextLink href={g.length > 1 ? '/documents' : `/documents/${g[0]!.id}`} label={`${t('view')}: ${g[0]!.title}`}>{t('view')}</TextLink>} />
        );
      }}</Query>
    </>
  );
}

function History({ rows }: { rows: PlacementSummary[] }) {
  const { t } = useTranslation('student');
  return (
    <Table rows={rows} rowKey={(p) => p.id} empty={<EmptyState title={t('history.emptyTitle')} text={t('history.emptyText')} />}
      columns={[
        { head: t('history.company'), cell: (p) => localName(p.company) },
        { head: t('history.time'), cell: (p) => (hasStarted(p) && p.term ? <span dir="auto">{p.term}</span> : t('sentOn', { date: fmtDate(p.createdAt) })) },
      ]}
      status={{ head: t('history.result'), cell: (p) => <PlacementStatusLabel status={p.status} /> }}
      action={(p) => <TextLink href={`/training/${p.id}`} label={`${t('view')}: ${localName(p.company)}`}>{t('view')}</TextLink>} />
  );
}

/** /training/:id — a past training with its records, or any other request of the student. */
export function PlacementPage() {
  const { t } = useTranslation('student');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.placements.get, { params: { id: id! } });
  const p = q.data;
  const back = p && isClosed(p) ? '/training?tab=history' : '/training';
  return (
    <Page title={p ? localName(p.company) : t('training.title')} back={back}>
      <Query q={q}>{(d) => (isClosed(d) && hasStarted(d) ? <Past p={d} /> : <PlacementProgress id={d.id} />)}</Query>
    </Page>
  );
}

type RecordView = 'attendance' | 'documents' | 'approvals';
function Past({ p }: { p: PlacementDetail }) {
  const { t, i18n } = useTranslation('student');
  const [, navigate] = useLocation();
  const view = new URLSearchParams(useSearch()).get('view') as RecordView | null;
  const base = `/training/${p.id}`;
  if (view === 'attendance' || view === 'documents' || view === 'approvals') return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl">{t(`past.${view}`)}</h2><Button variant="secondary" compact onClick={() => navigate(base)}>{t('past.back')}</Button></div>
      {view === 'attendance' ? <PastAttendance id={p.id} /> : view === 'documents' ? <PastDocuments id={p.id} /> : <Approvals p={p} />}
    </>
  );
  const records: [RecordView, IconName][] = [['attendance', 'clock'], ['documents', 'document'], ['approvals', 'check']];
  return (
    <>
      <div className="flex items-start gap-3 rounded-[10px] bg-info-bg px-4 py-3.5 text-info"><Icon name="archive" className="mt-1" />{t(p.status === 'completed' ? 'past.completed' : 'past.closed')}</div>
      <Columns
        main={<>
          <Card title={t('past.summary')} action={<PlacementStatusLabel status={p.status} />}>
            <Details rows={[
              [t('past.dates'), t('past.range', { from: fmtDate(p.actualStart ?? p.plannedStart), to: fmtDate(p.plannedEnd, true) })],
              [t('past.hours'), t('xOfY', { x: p.hours.completed, y: p.hours.required ?? '—' })],
              [t('past.supervisors'), [p.universitySupervisor, p.companySupervisor].filter(Boolean).join(i18n.language === 'ar' ? '، ' : ', ') || '—'],
            ]} />
            {p.closedReason && !p.outcome?.reason && <Quote label={t('training.reason')}>{p.closedReason}</Quote>}
          </Card>
          <Outcome p={p} />
        </>}
        side={<Card title={t('past.records')}><div className="divide-y divide-line">
          {records.map(([v, icon]) => <RowLink key={v} href={`${base}?view=${v}`} icon={icon} title={t(`past.${v}`)} />)}
          <RowLink href="/messages" icon="messages" title={t('past.conversations')} />
        </div></Card>} />
    </>
  );
}
function PastAttendance({ id }: { id: string }) {
  const q = useApi(api.attendance.sheet, { params: { id } });
  return <Query q={q}>{(sheet) => <AttendanceTable sheet={sheet} />}</Query>;
}
function PastDocuments({ id }: { id: string }) {
  const { t } = useTranslation('student');
  const due = useDue();
  const q = useApi(api.documents.list, { query: { placementId: id } });
  return (
    <Query q={q}>{(docs) => (
      <Card>{docs.length ? <div className="divide-y divide-line">{byDue(docs).map((d) => <RowLink key={d.id} href={`/documents/${d.id}`} icon="document" title={<span dir="auto">{d.title}</span>} detail={<>{due(d.dueDate)}<span className="mt-1 block"><DocumentStateLabel state={d.state} /></span></>} />)}</div> : <p>{t('past.noDocuments')}</p>}</Card>
    )}</Query>
  );
}
function Approvals({ p }: { p: PlacementDetail }) {
  const { t, i18n } = useTranslation('student');
  const label = (d: string) => (i18n.exists(`student:past.decision.${d}`) ? t(`past.decision.${d}`) : '—');
  return (
    <Card>
      {p.approvals.length ? (
        <ul className="divide-y divide-line">
          {p.approvals.map((a) => (
            <li key={`${a.side}${a.at}`} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span className="min-w-0"><span className="block font-medium">{t(`training.side.${a.side}`)}</span><span className="block text-sm text-calypso">{t('past.decided', { by: a.by, date: fmtDate(a.at, true) })}</span>{a.reason && <span dir="auto" className="block">{a.reason}</span>}</span>
              <Status tone={a.decision === 'approved' ? 'success' : a.decision === 'rejected' ? 'error' : 'warning'}>{label(a.decision)}</Status>
            </li>
          ))}
        </ul>
      ) : <p>{t('past.noApprovals')}</p>}
    </Card>
  );
}
