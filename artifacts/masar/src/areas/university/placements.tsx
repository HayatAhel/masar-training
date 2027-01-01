import { useState } from 'react';
import { useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type PlacementSummary } from '@workspace/contracts';
import { EmptyState, Query, Status, Table, Tabs, TextLink, type Column } from '@/components/m/ui';
import { Page } from '@/components/m/Page';
import { PlacementStatusLabel } from '@/features/status';
import { useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { ACTIVE, CLOSED, FilterSelect, Filters, NoMatch, STATES, TrainingStateLabel, matches, trainingState, useHoursText, useParam, useSearchText } from './shared';

const byStart = (a: PlacementSummary, b: PlacementSummary) => (a.plannedStart ?? '9999').localeCompare(b.plannedStart ?? '9999');

function useColumns() {
  const { t } = useTranslation('uniPlacement');
  const hours = useHoursText();
  return {
    student: { head: t('student'), cell: (p) => <span dir="auto">{p.student.name}</span> },
    company: { head: t('company'), cell: (p) => localName(p.company) },
    hours: { head: t('hours'), cell: (p) => hours(p.hours) },
    term: { head: t('term'), cell: (p) => <span dir="auto">{p.term ?? '—'}</span> },
  } satisfies Record<string, Column<PlacementSummary>>;
}
const Open = ({ p, base }: { p: PlacementSummary; base: string }) => {
  const { t } = useTranslation();
  return <TextLink href={`${base}/${p.id}`} label={`${t('open')}: ${p.student.name}`}>{t('open')}</TextLink>;
};

export function PlacementsPage() {
  const { t } = useTranslation('uniPlacement');
  const q = useApi(api.placements.list);
  const [tab, setTab] = useParam('tab', ['requests', 'before', 'active'] as const, 'requests');
  const c = useColumns();
  const requests = q.data?.filter((p) => p.status === 'pending_university_approval') ?? [];
  return (
    <Page title={t('placements')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'requests', label: t('requests'), count: requests.length }, { value: 'before', label: t('before') }, { value: 'active', label: t('active') }]} />}>
      <Query q={q}>{(list) => {
        if (tab === 'active') return <ActiveTrainings list={list.filter((p) => ACTIVE.includes(p.status))} base="/placements" />;
        if (tab === 'before') {
          const rows = list.filter((p) => p.status === 'approved_awaiting_start').sort(byStart);
          if (!rows.length) return <EmptyState title={t('noBefore')} text={t('noBeforeText')} />;
          return (
            <>
              <p>{t('beforeText')}</p>
              <Table rows={rows} rowKey={(p) => p.id} empty={null} columns={[c.student, c.company, { head: t('start'), cell: (p) => fmtDate(p.plannedStart) }]}
                status={{ head: t('missing'), cell: (p) => !p.universitySupervisor ? <Status tone="warning">{t('noSupervisor')}</Status> : !p.companySupervisor ? <Status tone="warning">{t('noCompanySupervisor')}</Status> : <Status tone="success">{t('readyToStart')}</Status> }}
                action={(p) => p.universitySupervisor ? <Open p={p} base="/placements" /> : <TextLink href={`/placements/${p.id}/supervisor`} label={`${t('assign')}: ${p.student.name}`}>{t('assign')}</TextLink>} />
            </>
          );
        }
        if (!requests.length) return <EmptyState title={t('noRequests')} text={t('noRequestsText')} />;
        return (
          <>
            <p>{t('requestsText')}</p>
            <Table rows={[...requests].sort(byStart)} rowKey={(p) => p.id} empty={null} columns={[c.student, c.company, { head: t('major'), cell: (p) => localName(p.major) }, { head: t('plannedStart'), cell: (p) => fmtDate(p.plannedStart) }]}
              action={(p) => <TextLink href={`/placements/${p.id}`} label={`${t('core:review')}: ${p.student.name}`}>{t('core:review')}</TextLink>} />
          </>
        );
      }}</Query>
    </Page>
  );
}

function ActiveTrainings({ list, base, supervisor = false }: { list: PlacementSummary[]; base: string; supervisor?: boolean }) {
  const { t } = useTranslation('uniPlacement');
  const { t: tu } = useTranslation('university');
  const c = useColumns();
  const [text, setText] = useSearchText();
  const asked = new URLSearchParams(useSearch()).get('state') ?? '';
  const [state, setState] = useState(asked);
  if (!list.length) return <EmptyState title={t('noActive')} text={t('noActiveText')} />;
  const options = supervisor ? STATES : [...STATES.filter((s) => s !== 'review'), 'decision'];
  const shown = list.filter((p) => matches(text, p.student.name, p.company.name, p.company.nameAr, p.universitySupervisor) && (!state || (state === 'decision' ? p.needsMyDecision : trainingState(p, supervisor) === state)));
  return (
    <>
      <Filters q={text} onQ={setText} label={tu('searchTrainings')}><FilterSelect label={t('status')} value={state} onChange={setState} options={options.map((s) => [s, t(`state.${s}`)])} /></Filters>
      <Table rows={shown} rowKey={(p) => p.id} empty={<NoMatch />}
        columns={supervisor ? [c.student, c.company, c.hours] : [c.student, c.company, { head: t('supervisor'), cell: (p) => <span dir="auto">{p.universitySupervisor ?? t('noSupervisor')}</span> }, c.hours]}
        status={{ head: t('status'), cell: (p) => p.status === 'approved_awaiting_start' ? <PlacementStatusLabel status={p.status} /> : <TrainingStateLabel p={p} supervisor={supervisor} /> }}
        action={(p) => <Open p={p} base={base} />} />
    </>
  );
}

const closedFirst = (a: PlacementSummary, b: PlacementSummary) => (b.plannedEnd ?? b.createdAt).localeCompare(a.plannedEnd ?? a.createdAt);

export function MyStudentsPage() {
  const { t } = useTranslation('university');
  const q = useApi(api.placements.list);
  const [tab, setTab] = useParam('tab', ['current', 'history'] as const, 'current');
  const c = useColumns();
  return (
    <Page title={t('myStudents')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'current', label: t('current') }, { value: 'history', label: t('history') }]} />}>
      <Query q={q}>{(list) => {
        if (tab === 'history') {
          const rows = list.filter((p) => CLOSED.includes(p.status)).sort(closedFirst);
          return rows.length ? (
            <><p>{t('historyText')}</p><Table rows={rows} rowKey={(p) => p.id} empty={null} columns={[c.student, c.company, c.term]} status={{ head: t('status'), cell: (p) => <PlacementStatusLabel status={p.status} /> }} action={(p) => <Open p={p} base="/students" />} /></>
          ) : <EmptyState title={t('noHistory')} text={t('noHistoryText')} />;
        }
        const rows = list.filter((p) => !CLOSED.includes(p.status));
        return rows.length ? <ActiveTrainings list={rows} base="/students" supervisor /> : <EmptyState title={t('noStudentsYet')} text={t('noStudentsText')} />;
      }}</Query>
    </Page>
  );
}

export function ArchivePage() {
  const { t } = useTranslation('university');
  const q = useApi(api.placements.list);
  const c = useColumns();
  const [text, setText] = useSearchText();
  const [term, setTerm] = useState('');
  return (
    <Page title={t('archive')}>
      <Query q={q}>{(list) => {
        const rows = list.filter((p) => CLOSED.includes(p.status)).sort(closedFirst);
        if (!rows.length) return <EmptyState title={t('archiveEmpty')} text={t('archiveEmptyText')} />;
        const terms = [...new Set(rows.map((p) => p.term).filter((x): x is string => !!x))];
        const shown = rows.filter((p) => matches(text, p.student.name, p.company.name, p.company.nameAr) && (!term || p.term === term));
        return (
          <>
            <Filters q={text} onQ={setText} label={t('searchTrainings')}><FilterSelect label={t('term')} value={term} onChange={setTerm} options={terms.map((x) => [x, x])} /></Filters>
            <Table rows={shown} rowKey={(p) => p.id} empty={<NoMatch />} columns={[c.student, c.company, c.term, c.hours]} status={{ head: t('status'), cell: (p) => <PlacementStatusLabel status={p.status} /> }} action={(p) => <Open p={p} base="/archive" />} />
          </>
        );
      }}</Query>
    </Page>
  );
}
