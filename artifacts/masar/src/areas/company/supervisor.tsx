import { useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type PlacementSummary } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Card, Details, EmptyState, LinkButton, NextStep, Progress, Query, Status, Table, Tabs, TextLink, Tiles } from '@/components/m/ui';
import { DocumentStateLabel, PlacementStatusLabel } from '@/features/status';
import { useApi } from '@/lib/api';
import { useSession } from '@/lib/session';
import { fmtDate, localName, today } from '@/lib/format';
import { dueToday, missingDays } from './attendance';
import { BEFORE, MessageButton, PAST, PlacementHead, Row, Rows, TRAINING, firstName, range, useHoursText, useTab } from './shared';
import { Archived, Suspensions } from './trainees';

export function SupervisorHome() {
  const { t } = useTranslation('company');
  const { me } = useSession();
  const hours = useHoursText();
  const placements = useApi(api.placements.list);
  const attendance = useApi(api.attendance.trainees);
  const documents = useApi(api.documents.list);
  return (
    <Page title={t('welcome', { name: firstName(me!.user.name) })}>
      <Query q={placements}>{(ps) => <Query q={attendance}>{(days) => <Query q={documents}>{(docs) => {
        const mine = ps.filter((p) => !PAST.includes(p.status));
        if (!mine.length) return <EmptyState title={t('trainees.empty')} text={t('supervisor.emptyText')} />;
        const training = mine.filter((p) => TRAINING.includes(p.status));
        const due = days.filter(dueToday);
        const review = docs.filter((d) => d.canReview);
        const send = docs.filter((d) => d.canSubmit).sort((a, b) => (a.dueDate ?? '9').localeCompare(b.dueDate ?? '9'));
        const missing = days.flatMap((x) => missingDays(x).map((date) => ({ x, date })));
        const recorded = days.some((x) => x.records.some((r) => r.date === today()));
        return (
          <>
            {due.length ? <NextStep label={t('nextStep')} title={t('supervisor.recordToday')} text={t('supervisor.todayText', { count: due.length, date: fmtDate(today()) })} action={<LinkButton href="/attendance" variant="onBlue">{t('supervisor.record')}</LinkButton>} />
              : review.length ? <NextStep label={t('nextStep')} title={t('supervisor.reviewCount', { count: review.length })} text={t('supervisor.reviewText')} action={<LinkButton href="/documents" variant="onBlue">{t('supervisor.reviewButton')}</LinkButton>} />
              : <NextStep label={t('nothing')} title={t(recorded ? 'supervisor.recorded' : 'supervisor.noneToday')} action={<LinkButton href="/attendance?tab=week" variant="onBlue">{t('supervisor.seeAttendance')}</LinkButton>} />}
            <Tiles items={[
              { label: t('core:nav.trainees'), value: mine.length, href: '/trainees' }, { label: t('supervisor.toReview'), value: review.length, href: '/documents' },
              { label: t('supervisor.toSend'), value: send.length, href: '/documents?tab=send' }, { label: t('supervisor.notRecorded'), value: missing.length, href: '/attendance?tab=week' },
            ]} />
            <div className="grid items-start gap-4 lg:grid-cols-2">
              <Card title={t('attention')}>{send.length + missing.length ? <Rows>
                {send.slice(0, 3).map((d) => <Row key={d.id} title={d.title} detail={t('supervisor.forStudent', { name: d.student.name, date: fmtDate(d.dueDate) })}><TextLink href={`/documents/${d.id}`} label={`${t('core:open')}: ${d.title}`}>{t('core:open')}</TextLink></Row>)}
                {missing.slice(-3).map(({ x, date }) => <Row key={x.placementId + date} title={t('supervisor.missingDay')} detail={`${x.student.name}${t('comma')}${fmtDate(date)}`}><TextLink href={`/attendance?tab=day&date=${date}`} label={`${t('core:open')}: ${x.student.name}, ${fmtDate(date)}`}>{t('core:open')}</TextLink></Row>)}
              </Rows> : <p className="text-calypso">{t('supervisor.nothingElse')}</p>}</Card>
              <Card title={t('supervisor.progress')}>{training.length ? training.slice(0, 5).map((p) => <div key={p.id}><p className="font-medium" dir="auto">{p.student.name}</p><Progress value={p.hours.completed} max={p.hours.required ?? 0} text={hours(p)} /></div>) : <p className="text-calypso">{t('trainees.emptyText')}</p>}</Card>
            </div>
          </>
        );
      }}</Query>}</Query>}</Query>
    </Page>
  );
}

function TraineeStatus({ p }: { p: PlacementSummary }) {
  const { t } = useTranslation('company');
  if (p.status !== 'in_progress') return <PlacementStatusLabel status={p.status} />;
  if (p.documentsToReview) return <Status tone="warning">{t('supervisor.nToReview', { count: p.documentsToReview })}</Status>;
  if (p.overdueDocuments) return <Status tone="error">{t('supervisor.nOverdue', { count: p.overdueDocuments })}</Status>;
  return <Status tone="success">{t('supervisor.onTrack')}</Status>;
}
export function MyTrainees() {
  const { t } = useTranslation('company');
  const hours = useHoursText();
  const [tab, setTab] = useTab(['current', 'history'] as const);
  const q = useApi(api.placements.list);
  const open = (p: PlacementSummary) => <TextLink href={`/trainees/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink>;
  const student = [{ head: t('student'), cell: (p: PlacementSummary) => <span dir="auto">{p.student.name}</span> }, { head: t('university'), cell: (p: PlacementSummary) => localName(p.university) }];
  return (
    <Page title={t('core:nav.myTrainees')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'current', label: t('supervisor.current') }, { value: 'history', label: t('supervisor.history') }]} />}>
      <Query q={q}>{(ps) => tab === 'current'
        ? <Table rows={ps.filter((p) => !PAST.includes(p.status))} rowKey={(p) => p.id} empty={<EmptyState title={t('trainees.empty')} text={t('supervisor.emptyText')} />} columns={[...student, { head: t('hours'), cell: hours }]} status={{ head: t('status'), cell: (p) => <TraineeStatus p={p} /> }} action={open} />
        : <><p>{t('supervisor.historyText')}</p><Table rows={ps.filter((p) => PAST.includes(p.status))} rowKey={(p) => p.id} empty={<EmptyState title={t('supervisor.noHistory')} text={t('supervisor.noHistoryText')} />} columns={[...student, { head: t('term'), cell: (p) => <span dir="auto">{p.term ?? '—'}</span> }]} status={{ head: t('status'), cell: (p) => <PlacementStatusLabel status={p.status} /> }} action={open} /></>}</Query>
    </Page>
  );
}

export function MyTrainee() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.placements.get, { params: { id: id! } });
  const docs = useApi(api.documents.list, { query: { placementId: id } });
  const past = !!q.data && PAST.includes(q.data.status);
  return (
    <Page title={t(past ? 'supervisor.past' : 'trainee.title')} back={past ? '/trainees?tab=history' : '/trainees'}>
      <Query q={q}>{(p) => past ? <Archived p={p} /> : (
        <>
          <Suspensions p={p} />
          <Columns
            main={<>
              <PlacementHead p={p}>{!BEFORE.includes(p.status) && <TextLink href={`/trainees/${p.id}/attendance`}>{t('core:nav.attendance')}</TextLink>}</PlacementHead>
              <Card title={t('core:nav.documents')} action={<TextLink href={`/trainees/${p.id}/documents`}>{t('supervisor.allDocuments')}</TextLink>}>
                <Query q={docs}>{(rows) => (rows.length ? <Rows>{rows.slice(0, 6).map((d) => (
                  <Row key={d.id} title={d.canReview || d.canSubmit ? <TextLink href={`/documents/${d.id}`}>{d.title}</TextLink> : d.title} detail={d.dueDate ? t('supervisor.dueOn', { date: fmtDate(d.dueDate) }) : undefined}>
                    {d.canSubmit && d.state === 'not_submitted' ? <Status tone="warning">{t('supervisor.youSend')}</Status> : d.canReview ? <Status tone="warning">{t('supervisor.yourReview')}</Status> : <DocumentStateLabel state={d.state} overdue={d.overdue} />}
                  </Row>
                ))}</Rows> : <p className="text-calypso">{t('documents.noneText')}</p>)}</Query>
              </Card>
            </>}
            side={<Card title={t('details')}>
              <Details rows={[[t('dates'), range(p.actualStart ?? p.plannedStart, p.plannedEnd)], [t('universitySupervisor'), <span dir="auto">{p.universitySupervisor ?? t('notAssigned')}</span>]]} />
              {p.actions.includes('record_attendance') && <LinkButton href="/attendance">{t('supervisor.record')}</LinkButton>}
              <LinkButton href="/messages" variant="secondary" icon="messages">{t('core:nav.messages')}</LinkButton>
              <MessageButton userId={p.student.id} />
            </Card>} />
        </>
      )}</Query>
    </Page>
  );
}

export function Documents() {
  const { t } = useTranslation('company');
  const [tab, setTab] = useTab(['review', 'send', 'done'] as const);
  const q = useApi(api.documents.list);
  const byDue = (a: { dueDate: string | null }, b: { dueDate: string | null }) => (a.dueDate ?? '9').localeCompare(b.dueDate ?? '9');
  const review = q.data?.filter((d) => d.canReview).sort(byDue);
  const send = q.data?.filter((d) => d.canSubmit).sort(byDue);
  const done = q.data?.filter((d) => !d.canReview && !d.canSubmit && !['not_submitted', 'waived'].includes(d.state)).sort((a, b) => byDue(b, a));
  const rows = { review, send, done }[tab];
  const empty = { review: ['supervisor.noReview', 'supervisor.noReviewText'], send: ['supervisor.noSend', 'supervisor.noSendText'], done: ['supervisor.noDone', 'supervisor.noDoneText'] }[tab] as [string, string];
  return (
    <Page title={t('core:nav.documents')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'review', label: t('supervisor.toReview'), count: review?.length }, { value: 'send', label: t('supervisor.toSend'), count: send?.length }, { value: 'done', label: t('supervisor.done') }]} />}>
      <Query q={q}>{() => <>
        {!!rows!.length && tab !== 'done' && <p>{t(tab === 'review' ? 'supervisor.oldest' : 'supervisor.sendText')}</p>}
        <Table rows={rows!} rowKey={(d) => d.id} empty={<EmptyState title={t(empty[0])} text={t(empty[1])} />}
          columns={[
            { head: t('document'), cell: (d) => <span dir="auto">{d.title}</span> }, { head: t(tab === 'send' ? 'about' : 'student'), cell: (d) => <span dir="auto">{d.student.name}</span> }, { head: t('due'), cell: (d) => fmtDate(d.dueDate) },
            ...(tab === 'review' ? [{ head: t('supervisor.waitingFor'), cell: (d: { waitingFor: string[] }) => t(d.waitingFor.length > 1 ? 'supervisor.bothSupervisors' : 'supervisor.onlyYou') }] : []),
          ]}
          status={{ head: t('status'), cell: (d) => (tab === 'done' && d.waitingFor.some((w) => w.startsWith('university')) ? <Status tone="info">{t('withUniversity')}</Status> : <DocumentStateLabel state={d.state} overdue={d.overdue} />) }}
          action={(d) => tab === 'done' ? <TextLink href={`/documents/${d.id}`} label={`${t('core:open')}: ${d.title}`}>{t('core:open')}</TextLink> : <LinkButton compact variant="secondary" href={`/documents/${d.id}`}>{t(tab === 'review' ? 'core:review' : 'core:send')}</LinkButton>} />
      </>}</Query>
    </Page>
  );
}
