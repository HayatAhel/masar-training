import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type PlacementSummary } from '@workspace/contracts';
import { Badge, Card, EmptyState, LinkButton, NextStep, Query, TextLink, Tiles } from '@/components/m/ui';
import { Icon } from '@/components/m/Icon';
import { Page } from '@/components/m/Page';
import { useSession } from '@/lib/session';
import { useApi } from '@/lib/api';
import { fmtDate } from '@/lib/format';
import { ACTIVE, Row, Rows } from './shared';

const byDate = (a: string | null, b: string | null) => (a ?? '9999').localeCompare(b ?? '9999');
const useWelcome = () => {
  const { t } = useTranslation('university');
  return t('welcome', { name: useSession().me!.user.name.trim().split(/\s+/)[0] });
};
function FallingBehind({ list, base }: { list: PlacementSummary[]; base: string }) {
  const { t } = useTranslation('university');
  const late = list.filter((p) => ACTIVE.includes(p.status) && p.overdueDocuments > 0).sort((a, b) => b.overdueDocuments - a.overdueDocuments).slice(0, 5);
  return (
    <Card title={t('fallingBehind')}>
      {late.length ? <Rows>{late.map((p) => <Row key={p.id} title={p.student.name} sub={t('overdueDocs', { count: p.overdueDocuments })} end={<TextLink href={`${base}/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink>} />)}</Rows> : <p>{t('onTrackAll')}</p>}
    </Card>
  );
}

export function CoordinatorHome() {
  const { t } = useTranslation('university');
  const placements = useApi(api.placements.list);
  const students = useApi(api.university.students);
  const registrations = useApi(api.university.registrations);
  const invitations = useApi(api.university.invitations);
  const documents = useApi(api.documents.list);
  return (
    <Page title={useWelcome()}>
      <Query q={placements}>{(list) => <Query q={students}>{(all) => <Query q={registrations}>{(regs) => <Query q={invitations}>{(invs) => <Query q={documents}>{(docs) => {
        const queue = list.filter((p) => p.status === 'pending_university_approval').sort((a, b) => byDate(a.plannedStart, b.plannedStart));
        const before = list.filter((p) => p.status === 'approved_awaiting_start').sort((a, b) => byDate(a.plannedStart, b.plannedStart));
        const active = list.filter((p) => ACTIVE.includes(p.status));
        const ready = active.filter((p) => p.status === 'ready_for_university_approval');
        const review = docs.filter((d) => d.canReview);
        const next = before[0]?.plannedStart;
        const attention = ([
          ['registrations', regs.filter((r) => r.status === 'email_verified').length, '/students?tab=requests'],
          ['majors', invs.filter((i) => i.majorToConfirm).length, '/students?tab=invitations'],
          ['noSupervisor', before.filter((p) => !p.universitySupervisor).length, '/placements?tab=before'],
          ['decisions', active.filter((p) => p.needsMyDecision && p.status !== 'ready_for_university_approval').length, '/placements?tab=active&state=decision'],
          ['ready', ready.length, ready.length === 1 ? `/placements/${ready[0]!.id}` : '/placements?tab=active&state=ready'],
          ['documents', review.length, review.length === 1 ? `/documents/${review[0]!.id}` : '/documents'],
        ] as [string, number, string][]).filter((x) => x[1] > 0);
        return (
          <>
            {queue.length
              ? <NextStep label={t('nextStep')} title={t('requestsWaiting', { count: queue.length })} text={queue[0]!.plannedStart && t('firstStarts', { date: fmtDate(queue[0]!.plannedStart) })} action={<LinkButton variant="onBlue" href="/placements">{t('reviewRequests')}</LinkButton>} />
              : <NextStep label={t('nothingToDo')} title={t('allAnswered')} text={t('newHere')} action={<LinkButton variant="onBlue" href="/placements?tab=active">{t('seeTrainings')}</LinkButton>} />}
            <Tiles items={[
              { label: t('inTraining'), value: active.length, href: '/placements?tab=active' }, { label: t('waitingToStart'), value: before.length, href: '/placements?tab=before' },
              { label: t('noPlacement'), value: all.filter((s) => !s.placement).length, href: '/students' }, { label: t('completed'), value: list.filter((p) => p.status === 'completed').length, href: '/archive' },
            ]} />
            <div className="grid items-start gap-4 lg:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-4">
                {attention.length > 0 && (
                  <Card title={t('needsAttention')}>
                    <ul className="divide-y divide-line">{attention.map(([k, n, href]) => (
                      <li key={k}><Link href={href} className="flex min-h-11 items-center gap-3 py-2"><span className="grow"><span className="block font-medium">{t(`att.${k}`)}</span><span className="block text-sm text-calypso lg:hidden">{t(`att.${k}Text`)}</span></span><Badge n={n} /><Icon name="chevron-next" size={18} className="text-calypso" /></Link></li>
                    ))}</ul>
                  </Card>
                )}
                {(!queue.length || !attention.length) && (
                  <Card title={t('comingUp')}>{next ? <Rows><Row title={t('startsFor', { count: before.filter((p) => p.plannedStart === next).length })} sub={fmtDate(next)} /></Rows> : <p>{t('nothingComing')}</p>}</Card>
                )}
              </div>
              <FallingBehind list={list} base="/placements" />
            </div>
          </>
        );
      }}</Query>}</Query>}</Query>}</Query>}</Query>
    </Page>
  );
}

export function SupervisorHome() {
  const { t } = useTranslation('university');
  const placements = useApi(api.placements.list);
  const documents = useApi(api.documents.list);
  return (
    <Page title={useWelcome()}>
      <Query q={placements}>{(list) => <Query q={documents}>{(docs) => {
        const current = list.filter((p) => ACTIVE.includes(p.status) || p.status === 'approved_awaiting_start');
        if (!list.length) return <EmptyState title={t('noStudentsYet')} text={t('noStudentsText')} />;
        const review = docs.filter((d) => d.canReview).sort((a, b) => byDate(a.dueDate, b.dueDate));
        const send = docs.filter((d) => d.canSubmit).sort((a, b) => byDate(a.dueDate, b.dueDate));
        return (
          <>
            {review.length
              ? <NextStep label={t('nextStep')} title={t('docsToReview', { count: review.length })} text={review[0]!.dueDate && t('firstDue', { date: fmtDate(review[0]!.dueDate) })} action={<LinkButton variant="onBlue" href="/documents">{t('startReviewing')}</LinkButton>} />
              : <NextStep label={t('nothingToDo')} title={t('allReviewed')} text={t('nothingToReviewText')} action={<LinkButton variant="onBlue" href="/students">{t('seeMyStudents')}</LinkButton>} />}
            <Tiles items={[
              { label: t('tileStudents'), value: current.length, href: '/students' }, { label: t('tileReview'), value: review.length, href: '/documents' },
              { label: t('tileOverdue'), value: docs.filter((d) => d.overdue).length }, { label: t('tileFinishing'), value: current.filter((p) => p.status === 'pending_final_requirements' || p.status === 'ready_for_university_approval').length },
            ]} />
            <div className="grid items-start gap-4 lg:grid-cols-2">
              <FallingBehind list={current} base="/students" />
              <Card title={t('youNeedToSend')}>
                {send.length ? <Rows>{send.slice(0, 5).map((d) => <Row key={d.id} title={d.title} sub={d.dueDate ? t('forStudentDue', { name: d.student.name, date: fmtDate(d.dueDate) }) : t('forStudent', { name: d.student.name })} end={<TextLink href={`/documents/${d.id}`} label={`${t('core:open')}: ${d.title}`}>{t('core:open')}</TextLink>} />)}</Rows> : <p>{t('nothingToSend')}</p>}
              </Card>
            </div>
          </>
        );
      }}</Query>}</Query>
    </Page>
  );
}
