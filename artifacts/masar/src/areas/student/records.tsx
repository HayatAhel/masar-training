import { useLocation, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type DocumentRow, type PlacementSummary } from '@workspace/contracts';
import { Alert, EmptyState, LinkButton, MessagePage, Query, Table, Tabs, TextLink } from '@/components/m/ui';
import { Page } from '@/components/m/Page';
import { AttendanceTable } from '@/features/AttendanceTable';
import { DocumentStateLabel } from '@/features/status';
import { useApi } from '@/lib/api';
import { fmtDate } from '@/lib/format';
import { arrange, byDue, hasStarted, usePlacements } from './common';

export function AttendancePage() {
  const { t } = useTranslation('student');
  const q = usePlacements();
  return (
    <Page title={t('attendance.title')}>
      <Query q={q}>{(list) => {
        const { shown } = arrange(list);
        return shown && hasStarted(shown) ? <Sheet p={shown} /> : <MessagePage icon="clock" title={t('attendance.lockedTitle')} actions={<LinkButton block href="/training">{t('seeProgress')}</LinkButton>}><p>{t('attendance.lockedText')}</p></MessagePage>;
      }}</Query>
    </Page>
  );
}
function Sheet({ p }: { p: PlacementSummary }) {
  const { t } = useTranslation('student');
  const q = useApi(api.attendance.sheet, { params: { id: p.id } });
  return (
    <>
      {p.status === 'suspended' && <Alert tone="warning">{t('attendance.onHold')}</Alert>}
      <p className="text-calypso">{t('attendance.hint')}</p>
      <Query q={q}>{(sheet) => <AttendanceTable sheet={sheet} />}</Query>
    </>
  );
}

// Groups of the list: what the student has to do, what others are reviewing, then what is finished.
const ORDER: DocumentRow['state'][] = ['revision_requested', 'not_submitted', 'resubmitted', 'under_review', 'approved', 'waived'];
const rank = (d: DocumentRow) => (d.state === 'resubmitted' ? ORDER.indexOf('under_review') : ORDER.indexOf(d.state)) - (d.state === 'not_submitted' && d.overdue ? 0.5 : 0);
const isTodo = (d: DocumentRow) => d.canSubmit && (d.state === 'revision_requested' || d.state === 'not_submitted');
type Filter = 'all' | 'todo' | 'approved';

export function DocumentsPage() {
  const q = usePlacements();
  const { t } = useTranslation('student');
  if (!q.data) return <Page title={t('docs.title')}><Query q={q}>{() => null}</Query></Page>;
  const { shown } = arrange(q.data);
  return shown ? <Documents p={shown} /> : <Page title={t('docs.title')}><NoDocuments /></Page>;
}
function NoDocuments() {
  const { t } = useTranslation('student');
  return <EmptyState title={t('docs.emptyTitle')} text={t('docs.emptyText')} action={<LinkButton href="/training">{t('seeProgress')}</LinkButton>} />;
}
function Documents({ p }: { p: PlacementSummary }) {
  const { t } = useTranslation('student');
  const [, navigate] = useLocation();
  const param = new URLSearchParams(useSearch()).get('show');
  const filter: Filter = param === 'todo' || param === 'approved' ? param : 'all';
  const q = useApi(api.documents.list, { query: { placementId: p.id } });
  const docs = q.data ?? [];
  const pick: Record<Filter, DocumentRow[]> = { all: docs, todo: docs.filter(isTodo), approved: docs.filter((d) => d.state === 'approved') };
  return (
    <Page title={t('docs.title')} tabs={docs.length > 0 && <Tabs<Filter> value={filter} onChange={(v) => navigate(v === 'all' ? '/documents' : `/documents?show=${v}`)} items={(['all', 'todo', 'approved'] as const).map((v) => ({ value: v, label: t(`docs.${v}`), count: pick[v].length }))} />}>
      {p.status === 'suspended' && <Alert tone="warning">{t('docs.onHold')}</Alert>}
      <Query q={q}>{() => (
        <Table rows={byDue(pick[filter]).sort((a, b) => rank(a) - rank(b))} rowKey={(d) => d.id}
          empty={docs.length ? <EmptyState title={t(filter === 'todo' ? 'docs.noneTodo' : 'docs.noneApproved')} /> : <NoDocuments />}
          columns={[
            { head: t('docs.document'), cell: (d) => <TextLink href={`/documents/${d.id}`}><span dir="auto">{d.title}</span></TextLink> },
            { head: t('docs.dueHead'), cell: (d) => (d.dueDate ? fmtDate(d.dueDate) : t('noDue')) },
            { head: t('docs.waitingFor'), cell: (d) => (isTodo(d) ? t('you') : d.waitingFor.map((r) => t(`core:role.${r}`)).join(' · ') || '—') },
          ]}
          status={{ head: t('docs.status'), cell: (d) => <DocumentStateLabel state={d.state} overdue={d.overdue} /> }} />
      )}</Query>
    </Page>
  );
}
