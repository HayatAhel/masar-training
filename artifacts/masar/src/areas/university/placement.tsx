import { useState, type ReactNode } from 'react';
import { Link, useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type DocumentRow, type PlacementDetail } from '@workspace/contracts';
import { Alert, Button, Card, ChoiceCard, Details, EmptyState, LinkButton, MessagePage, Query, Quote, Status, Table, TextArea, TextLink } from '@/components/m/ui';
import { Icon, type IconName } from '@/components/m/Icon';
import { Columns, Page } from '@/components/m/Page';
import { AttendanceTable } from '@/features/AttendanceTable';
import { DocumentStateLabel, PlacementStatusLabel, StartConditions } from '@/features/status';
import { useSession } from '@/lib/session';
import { useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { CLOSED, COMMITTED, ErrorNote, HoursBar, PersonHead, Row, Rows, useAct, useDates, useHoursText, useMessage } from './shared';
import { PlacementAction, type ActionKey } from './placement-actions';
import { GradeCard } from './grade';
import { useHistory } from './history';

type View = 'attendance' | 'documents' | 'approvals' | 'supervisor';
const VIEWS = ['attendance', 'documents', 'approvals', 'supervisor'];
type Act = (k: ActionKey) => void;

/** One training for both university roles. `base` is /placements, /archive or (supervisor) /students. */
export function PlacementPage({ base }: { base: string }) {
  const { t } = useTranslation('uniPlacement');
  const { id, view } = useParams<{ id: string; view?: View }>();
  const q = useApi(api.placements.get, { params: { id } });
  const coordinator = useSession().context?.role === 'university_coordinator';
  const [dialog, setDialog] = useState<ActionKey | null>(null);
  const p = q.data;
  const closed = !!p && CLOSED.includes(p.status);
  const home = `${base}/${id}`;
  const title = view && VIEWS.includes(view)
    ? t(view === 'supervisor' ? (p?.universitySupervisor ? 'changeTitle' : 'assignTitle') : view)
    : closed ? t(coordinator ? 'archived' : 'past') : !coordinator ? t('studentTitle')
      : p?.status === 'pending_university_approval' || p?.status === 'pending_company_approval' ? t('request') : p?.status === 'approved_awaiting_start' ? t('beforeTitle') : t('training');
  const list = base === '/students' ? (closed ? '/students?tab=history' : '/students') : base === '/archive' || closed ? '/archive'
    : !p || p.status.startsWith('pending_university') || p.status === 'pending_company_approval' ? '/placements' : `/placements?tab=${p.status === 'approved_awaiting_start' ? 'before' : 'active'}`;
  return (
    <Page title={title} back={view ? home : list}>
      <Query q={q}>{(x) => (
        <>
          {view === 'attendance' ? <Attendance p={x} /> : view === 'documents' ? <Documents p={x} /> : view === 'approvals' ? <History p={x} />
            : view === 'supervisor' && coordinator ? <SupervisorForm key={x.id} p={x} home={home} />
              : view ? <MessagePage icon="search" title={t('core:notFoundTitle')}><p>{t('core:notFoundText')}</p></MessagePage>
                : closed ? <Closed p={x} home={home} coordinator={coordinator} />
                  : coordinator && x.actions.includes('university_decide') ? <Request p={x} act={setDialog} home={home} />
                    : coordinator && (x.status === 'approved_awaiting_start' || x.status.endsWith('_approval') && x.status !== 'ready_for_university_approval') ? <BeforeStart p={x} act={setDialog} home={home} />
                      : <Training p={x} act={setDialog} home={home} coordinator={coordinator} />}
          <PlacementAction p={x} action={dialog} onClose={() => setDialog(null)} />
        </>
      )}</Query>
    </Page>
  );
}

// ── request ─────────────────────────────────────────────
function Request({ p, act, home }: { p: PlacementDetail; act: Act; home: string }) {
  const { t } = useTranslation('uniPlacement');
  const [, navigate] = useLocation();
  const approve = useAct(api.placements.universityDecision);
  const sets = useApi(api.university.requirements);
  const student = useApi(api.university.student, { params: { id: p.student.profileId } });
  const set = sets.data?.find((s) => s.major.id === p.major.id && s.term.name === p.term);
  const other = student.data?.placements.find((x) => x.id !== p.id && COMMITTED.includes(x.status));
  const company = [...p.approvals].reverse().find((a) => a.side === 'company' && a.decision === 'approved');
  return (
    <Columns
      main={
        <Card>
          <PersonHead name={p.student.name} sub={localName(p.major)} status={<Status tone="warning">{t('needsDecision')}</Status>} />
          <Details rows={[[t('company'), localName(p.company)], [t('plannedStart'), fmtDate(p.plannedStart)], [t('plannedEnd'), fmtDate(p.plannedEnd)], ...(p.term ? [[t('term'), <span dir="auto">{p.term}</span>] as [string, ReactNode]] : []),
            [t('otherApproved'), student.data ? (other ? localName(other.company) : t('none')) : '—']]} />
          {p.note && <Quote label={t('note')}>{p.note}</Quote>}
        </Card>
      }
      side={
        <Card title={t('yourDecision')}>
          <Rows>
            <Row title={t('company')} sub={company && t('companyConfirmed', { date: fmtDate(company.at) })} end={p.conditions.find((c) => c.key === 'company')?.done && <Status tone="success">{t('done')}</Status>} />
            <Row title={t('requirements')} sub={set?.published ? t('requirementsVersion', { major: localName(p.major), version: set.published.version }) : sets.data ? t('noVersion') : '…'} end={set?.published && <TextLink href={`/requirements/versions/${set.published.id}`}>{t('view')}</TextLink>} />
          </Rows>
          <ErrorNote error={approve.error} />
          <Button block busy={approve.busy} onClick={() => approve.run({ params: { id: p.id }, body: { decision: 'approved' } }, t('approved'), () => navigate(p.universitySupervisor ? '/placements?tab=before' : `${home}/supervisor`))}>{t('approve')}</Button>
          <Button block variant="secondary" onClick={() => act('return')}>{t('return')}</Button>
          <Button block variant="text" onClick={() => act('reject')}>{t('reject')}</Button>
        </Card>
      } />
  );
}

// ── supervisor assignment ───────────────────────────────
function SupervisorForm({ p, home }: { p: PlacementDetail; home: string }) {
  const { t } = useTranslation('uniPlacement');
  const [, navigate] = useLocation();
  const q = useApi(api.placements.supervisorOptions, { params: { id: p.id } });
  const [picked, setPicked] = useState('');
  const [reason, setReason] = useState('');
  const [missing, setMissing] = useState(false);
  const save = useAct(api.placements.assignSupervisor);
  const changing = !!p.universitySupervisor;
  if (!p.actions.includes('assign_university_supervisor')) return <Alert tone="info">{t('cannotAssign')}</Alert>;
  const approved = p.status === 'approved_awaiting_start' && p.approvals.some((a) => a.side === 'university' && a.decision === 'approved');
  return (
    <Columns
      main={
        <Card>
          <Query q={q}>{(options) => options.length ? (
            <form noValidate className="flex flex-col gap-3" onSubmit={(e) => {
              e.preventDefault();
              if (!picked || (changing && !reason.trim())) return setMissing(true);
              save.run({ params: { id: p.id }, body: { membershipId: picked, reason: changing ? reason.trim() : undefined } }, t('saved'), () => navigate(changing || !approved ? home : '/placements?tab=before'));
            }}>
              {changing && <p>{t('currentSupervisor', { name: p.universitySupervisor })}</p>}
              <div role="radiogroup" aria-label={t('universitySupervisor')} className="flex flex-col gap-3">
                {options.filter((o) => !o.current).map((o) => <ChoiceCard key={o.membershipId} name="supervisor" selected={picked === o.membershipId} title={o.name} detail={t('studentsNow', { count: o.studentsNow })} onSelect={() => setPicked(o.membershipId)} />)}
              </div>
              {missing && !picked && <p role="alert" className="text-sm text-danger">{t('chooseSupervisor')}</p>}
              {changing && <TextArea label={t('changeReason')} value={reason} maxLength={1000} onChange={(e) => setReason(e.target.value)} error={missing && !reason.trim() ? t('core:required') : undefined} />}
              <ErrorNote error={save.error} />
              <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={save.busy}>{t(changing ? 'changeTitle' : 'assignButton')}</Button><LinkButton variant="secondary" href={home}>{t(changing ? 'core:cancel' : 'later')}</LinkButton></div>
            </form>
          ) : <EmptyState title={t('noOptions')} text={t('noOptionsText')} action={<LinkButton href="/staff/invite">{t('inviteStaff')}</LinkButton>} />}</Query>
        </Card>
      }
      side={
        <>
          <Card title={t('training')}><Details rows={[[t('student'), <span dir="auto">{p.student.name}</span>], [t('company'), localName(p.company)], [t('start'), fmtDate(p.actualStart ?? p.plannedStart)]]} /></Card>
          <Alert tone={!changing && approved ? 'success' : 'info'}>{t(changing ? 'changeNote' : approved ? 'approvedNote' : 'neededNote')}</Alert>
        </>
      } />
  );
}

// ── before start ────────────────────────────────────────
function BeforeStart({ p, act, home }: { p: PlacementDetail; act: Act; home: string }) {
  const { t } = useTranslation('uniPlacement');
  const can = (a: PlacementDetail['actions'][number]) => p.actions.includes(a);
  return (
    <Columns
      main={<><Returned p={p} /><Card><StartConditions conditions={p.conditions} /></Card></>}
      side={
        <Card>
          <PersonHead name={p.student.name} sub={localName(p.major)} />
          <Details rows={[[t('company'), localName(p.company)], [t('plannedStart'), fmtDate(p.plannedStart)], [t('plannedEnd'), fmtDate(p.plannedEnd)]]} />
          {can('assign_university_supervisor') && <LinkButton block href={`${home}/supervisor`} variant={p.universitySupervisor ? 'secondary' : 'primary'}>{t(p.universitySupervisor ? 'changeTitle' : 'assignButton')}</LinkButton>}
          {can('withdraw_approval') && <Button block variant="text" onClick={() => act('withdraw')}>{t('withdraw')}</Button>}
          {can('cancel') && <Button block variant="text" onClick={() => act('cancel')}>{t('cancel')}</Button>}
          <TextLink href={`${home}/approvals`}>{t('approvals')}</TextLink>
        </Card>
      } />
  );
}
function Returned({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('uniPlacement');
  return p.returnReason ? <Quote label={t('returnedTitle')}>{p.returnReason}</Quote> : null;
}

// ── training ────────────────────────────────────────────
function Training({ p, act, home, coordinator }: { p: PlacementDetail; act: Act; home: string; coordinator: boolean }) {
  const { t } = useTranslation('uniPlacement');
  const dates = useDates();
  const message = useMessage();
  const groups = useApi(api.messages.list, {}, { enabled: !coordinator });
  const docs = useApi(api.documents.list, { query: { placementId: p.id } });
  const can = (a: PlacementDetail['actions'][number]) => p.actions.includes(a);
  const open = p.suspensions.filter((s) => !s.liftedAt);
  const own = groups.data?.filter((g) => g.type === 'training_group' && g.title.includes(p.student.name)) ?? [];
  const rank = (d: DocumentRow) => (d.canReview ? 0 : d.overdue ? 1 : d.state === 'revision_requested' ? 2 : d.state === 'not_submitted' ? 4 : 3);
  const waiting = p.status === 'approved_awaiting_start' || p.status.startsWith('pending_company') || p.status === 'pending_university_approval';
  const manage = can('suspend') || can('cancel') || can('fail') || can('recommend_failure');
  return (
    <>
      {!coordinator && open.map((s) => <Alert key={s.side} tone="warning"><span className="font-medium">{t(`suspendedBy.${s.side}`)}, {fmtDate(s.at)}.</span> {t('suspendedText')}</Alert>)}
      <Columns
        main={
          <>
            <Card>
              <PersonHead name={p.student.name} sub={localName(p.company)} status={<PlacementStatusLabel status={p.status} />} />
              {!waiting && <HoursBar hours={p.hours} />}
              <div className="flex flex-wrap gap-x-5 gap-y-2"><TextLink href={`${home}/attendance`}>{t('attendance')}</TextLink><TextLink href={`${home}/documents`}>{t('allDocuments')}</TextLink><TextLink href={`${home}/approvals`}>{t('approvals')}</TextLink></div>
            </Card>
            {waiting && <Card><StartConditions conditions={p.conditions} /></Card>}
            {!waiting && (
              <Card title={t('documents')}>
                <Query q={docs}>{(rows) => rows.length ? (
                  <Rows>{[...rows].sort((a, b) => rank(a) - rank(b) || (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')).slice(0, 5).map((d) => (
                    <Row key={d.id} title={<Link href={`/documents/${d.id}`} className="hover:text-calypso hover:underline">{d.title}</Link>} end={d.canReview ? <Status tone="warning">{t('yourReview')}</Status> : <DocumentStateLabel state={d.state} overdue={d.overdue} />} />
                  ))}</Rows>
                ) : <p>{t('noDocuments')}</p>}</Query>
              </Card>
            )}
          </>
        }
        side={
          <>
            {can('complete') && (
              <Card title={t('finalTitle')}><p>{t('finalText')}</p><Button block onClick={() => act('complete')}>{t('complete')}</Button><p className="text-sm text-calypso">{t('finalHint')}</p></Card>
            )}
            {coordinator && open.length > 0 && (
              <Card title={t('suspendedTitle')}>
                {open.map((s) => <div key={s.side} className="flex flex-col gap-2"><p><span className="block font-medium">{t(`suspendedBy.${s.side}`)}</span><span className="text-sm text-calypso">{t('since', { date: fmtDate(s.at), name: s.by })}</span></p><Quote label={t('closedReason')}>{s.reason}</Quote></div>)}
                <p className="text-sm text-calypso">{t(open.length > 1 ? 'bothLift' : open[0]!.side === 'company' ? 'otherSide' : 'suspendedText')}</p>
                {can('resume') && <Button block onClick={() => act('resume')}>{t('resume')}</Button>}
              </Card>
            )}
            {p.extension && (
              <Card title={t('extension')} action={<Status tone={p.extension.status === 'approved' ? 'success' : p.extension.status === 'rejected' ? 'error' : 'warning'}>{t(p.extension.status === 'pending_university' && !can('decide_extension') ? 'extPendingUni' : `extStatus.${p.extension.status}`)}</Status>}>
                <Details rows={[[t('newEnd'), fmtDate(p.extension.newEndDate)], ...(p.extensionPolicy ? [[t('policy'), t(`policies.${p.extensionPolicy}`)] as [string, string]] : [])]} />
                <Quote label={t('closedReason')}>{p.extension.reason}</Quote>
                {can('decide_extension') && <><Button block onClick={() => act('extApprove')}>{t('approveExt')}</Button><Button block variant="secondary" onClick={() => act('extReject')}>{t('rejectExt')}</Button></>}
              </Card>
            )}
            {p.failureRecommendation && (
              <Card title={t('recommendation')}>
                <Quote label={t('recommendationBy', { name: p.failureRecommendation.by, date: fmtDate(p.failureRecommendation.at) })}>{p.failureRecommendation.reason}</Quote>
                {!coordinator && <p className="text-sm text-calypso">{t('recommendationNext')}</p>}
              </Card>
            )}
            {coordinator && p.status === 'ready_for_university_approval' && <GradeCard p={p} editable />}
            <Card title={t('details')}>
              <Details rows={[[t('major'), localName(p.major)], [t('dates'), dates(p)], ...(p.hours.dailyMax !== null ? [[t('dailyMax'), p.hours.dailyMax] as [string, number]] : []), ...(!coordinator ? [[t('companySupervisor'), <span dir="auto">{p.companySupervisor ?? t('notAssigned')}</span>] as [string, ReactNode]] : [])]} />
              {!coordinator && <>{own.length === 1 && <LinkButton block variant="secondary" icon="messages" href={`/messages/${own[0]!.id}`}>{t('openGroup')}</LinkButton>}<Button block variant={own.length === 1 ? 'text' : 'secondary'} busy={message.busy} onClick={() => message.open(p.student.id)}>{t('messageStudent')}</Button></>}
            </Card>
            {coordinator && (
              <Card title={t('supervisors')}>
                <Rows>
                  <Row title={p.universitySupervisor ?? t('notAssigned')} sub={t('university')} end={can('assign_university_supervisor') && <TextLink href={`${home}/supervisor`} label={t(p.universitySupervisor ? 'changeTitle' : 'assignButton')}>{t(p.universitySupervisor ? 'change' : 'assign')}</TextLink>} />
                  <Row title={p.companySupervisor ?? t('notAssigned')} sub={t('company')} />
                </Rows>
              </Card>
            )}
            {manage && (
              <Card title={t('manage')}>
                {can('suspend') && <Button block variant="secondary" onClick={() => act('suspend')}>{t('suspend')}</Button>}
                {can('recommend_failure') && !p.failureRecommendation && <Button block variant="secondary" onClick={() => act('recommend')}>{t('recommend')}</Button>}
                {can('fail') && <Button block variant={p.failureRecommendation ? 'secondary' : 'text'} className="whitespace-normal" onClick={() => act('fail')}>{t('fail')}</Button>}
                {can('cancel') && <Button block variant="text" onClick={() => act('cancel')}>{t('cancel')}</Button>}
              </Card>
            )}
          </>
        } />
    </>
  );
}

// ── closed training ─────────────────────────────────────
function Closed({ p, home, coordinator }: { p: PlacementDetail; home: string; coordinator: boolean }) {
  const { t } = useTranslation('uniPlacement');
  const dates = useDates();
  const hours = useHoursText();
  const finished = p.status === 'completed' || p.status === 'failed';
  const reason = p.outcome?.reason ?? p.closedReason;
  return (
    <>
      <Alert tone="info">{t('closed')}</Alert>
      <Columns
        main={
          <>
            <Card>
              <PersonHead name={p.student.name} sub={localName(p.company)} status={<PlacementStatusLabel status={p.status} />} />
              <Details rows={[[t('dates'), dates(p, true)], [t('hours'), hours(p.hours)], [t('major'), localName(p.major)], ...(p.term ? [[t('term'), <span dir="auto">{p.term}</span>] as [string, ReactNode]] : []),
                [t('universitySupervisor'), <span dir="auto">{p.universitySupervisor ?? '—'}</span>], [t('companySupervisor'), <span dir="auto">{p.companySupervisor ?? '—'}</span>],
                ...(p.outcome ? [[t('outcome'), t(p.outcome.result)] as [string, string]] : [])]} />
              {reason && <Quote label={t('closedReason')}>{reason}</Quote>}
            </Card>
            {finished && (coordinator || p.grade) && <GradeCard p={p} editable={coordinator} />}
          </>
        }
        side={
          <Card title={t('records')}>
            <ul className="divide-y divide-line">{([['attendance', 'clock'], ['documents', 'document'], ['approvals', 'check']] as [string, IconName][]).map(([v, icon]) => (
              <li key={v}><Link href={`${home}/${v}`} className="flex min-h-11 items-center gap-3 py-1"><Icon name={icon} className="text-calypso" /><span className="grow">{t(v)}</span><Icon name="chevron-next" size={18} className="text-calypso" /></Link></li>
            ))}</ul>
          </Card>
        } />
    </>
  );
}

// ── records ─────────────────────────────────────────────
const Head = ({ p }: { p: PlacementDetail }) => <Card><PersonHead name={p.student.name} sub={localName(p.company)} status={<PlacementStatusLabel status={p.status} />} /></Card>;
function Attendance({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('uniPlacement');
  const q = useApi(api.attendance.sheet, { params: { id: p.id } });
  return <><Head p={p} /><p>{t('attendanceText')}</p><Query q={q}>{(sheet) => <AttendanceTable sheet={sheet} />}</Query></>;
}
function Documents({ p }: { p: PlacementDetail }) {
  const { t, i18n } = useTranslation('uniPlacement');
  const coordinator = useSession().context?.role === 'university_coordinator';
  const q = useApi(api.documents.list, { query: { placementId: p.id } });
  return (
    <>
      <Head p={p} />
      {coordinator && <p>{t('documentsText')}</p>}
      <Query q={q}>{(rows) => (
        <Table rows={rows} rowKey={(d) => d.id} empty={<EmptyState title={t('noDocuments')} text={t('noDocumentsText')} />}
          columns={[{ head: t('document'), cell: (d) => <span dir="auto">{d.title}</span> }, { head: t('due'), cell: (d) => fmtDate(d.dueDate) }, { head: t('waitingFor'), cell: (d) => d.waitingFor.map((w) => t(`core:role.${w}`)).join(i18n.language === 'ar' ? '، ' : ', ') || '—' }]}
          status={{ head: t('status'), cell: (d) => <DocumentStateLabel state={d.state} overdue={d.overdue} /> }}
          action={(d) => <TextLink href={`/documents/${d.id}`} label={`${t('open')}: ${d.title}`}>{t(d.canReview ? 'core:review' : 'open')}</TextLink>} />
      )}</Query>
    </>
  );
}
function History({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('uniPlacement');
  const rows = useHistory(p);
  return (
    <>
      <Head p={p} />
      <p>{t('approvalsText')}</p>
      <Table rows={rows} rowKey={(r) => r.key} empty={<EmptyState title={t('noDecisions')} />}
        columns={[{ head: t('decision'), cell: (r) => r.label }, { head: t('by'), cell: (r) => <span dir="auto">{r.by}</span> }, { head: t('date'), cell: (r) => fmtDate(r.at, true) }, { head: t('details'), cell: (r) => <span dir="auto">{r.reason || '—'}</span> }]} />
    </>
  );
}
