import { useState } from 'react';
import { Redirect, useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type PlacementDetail } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Alert, Button, Card, ChoiceCard, Details, EmptyState, LinkButton, MessagePage, Query, Quote, SearchInput, Select, Status, Table, Tabs, TextArea, TextLink } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { DocumentStateLabel, PlacementStatusLabel, StartConditions } from '@/features/status';
import { useAction, useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { BEFORE, Head, MessageButton, PAST, PlacementDates, PlacementHead, ReasonDialog, Row, Rows, TRAINING, matches, range, useErrorText, useHoursText, useTab, useTried } from './shared';

export function Trainees() {
  const { t } = useTranslation('company');
  const hours = useHoursText();
  const [tab, setTab] = useTab(['training', 'before'] as const);
  const q = useApi(api.placements.list);
  const [find, setFind] = useState('');
  const [who, setWho] = useState('');
  const training = q.data?.filter((p) => TRAINING.includes(p.status));
  const before = q.data?.filter((p) => BEFORE.includes(p.status));
  const supervisors = [...new Set(training?.map((p) => p.companySupervisor).filter((x): x is string => !!x))];
  return (
    <Page title={t('core:nav.trainees')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'training', label: t('inTraining') }, { value: 'before', label: t('beforeStart'), count: before?.length }]} />}>
      <Query q={q}>{() => tab === 'training' ? <>
        {!!training!.length && (
          <div className="flex flex-col gap-3 lg:flex-row"><SearchInput label={t('searchStudent')} value={find} onChange={setFind} />
            <div className="lg:w-60"><Select bare label={t('supervisor')} optional value={who} onChange={(e) => setWho(e.target.value)}><option value="">{t('trainees.allSupervisors')}</option>{supervisors.map((s) => <option key={s}>{s}</option>)}</Select></div></div>
        )}
        <Table rows={training!.filter((p) => (!who || p.companySupervisor === who) && matches(find, p.student.name))} rowKey={(p) => p.id}
          empty={training!.length ? <EmptyState title={t('noMatch')} text={t('noMatchText')} /> : <EmptyState title={t('trainees.empty')} text={t('trainees.emptyText')} action={<LinkButton href="/requests">{t('home.reviewApplications')}</LinkButton>} />}
          columns={[
            { head: t('student'), cell: (p) => <span dir="auto">{p.student.name}</span> }, { head: t('university'), cell: (p) => localName(p.university) },
            { head: t('supervisor'), cell: (p) => (p.companySupervisor ? <span dir="auto">{p.companySupervisor}</span> : t('notAssigned')) }, { head: t('hours'), cell: hours },
          ]}
          status={{ head: t('status'), cell: (p) => <PlacementStatusLabel status={p.status} /> }}
          action={(p) => <TextLink href={`/trainees/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink>} />
      </> : <>
        {!!before!.length && <p>{t('trainees.beforeText')}</p>}
        <Table rows={before!} rowKey={(p) => p.id} empty={<EmptyState title={t('trainees.noBefore')} text={t('trainees.noBeforeText')} />}
          columns={[
            { head: t('student'), cell: (p) => <span dir="auto">{p.student.name}</span> }, { head: t('university'), cell: (p) => localName(p.university) }, { head: t('start'), cell: (p) => fmtDate(p.plannedStart) },
          ]}
          status={{ head: t('trainees.missing'), cell: (p) => (!p.companySupervisor ? <Status tone="warning">{t('noSupervisor')}</Status> : p.status === 'pending_university_approval' ? <Status tone="info">{t('withUniversity')}</Status> : !p.universitySupervisor ? <Status tone="warning">{t('trainees.noUniversitySupervisor')}</Status> : <Status tone="success">{t('trainees.ready')}</Status>) }}
          action={(p) => p.companySupervisor ? <TextLink href={`/trainees/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink> : <LinkButton compact variant="secondary" href={`/trainees/${p.id}/supervisor`}>{t('assign.short')}</LinkButton>} />
      </>}</Query>
    </Page>
  );
}

export function Archive() {
  const { t } = useTranslation('company');
  const q = useApi(api.placements.list);
  const [find, setFind] = useState('');
  const [term, setTerm] = useState('');
  return (
    <Page title={t('core:nav.archive')}>
      <Query q={q}>{(ps) => {
        const past = ps.filter((p) => PAST.includes(p.status));
        const terms = [...new Set(past.map((p) => p.term).filter((x): x is string => !!x))];
        return <>
          {past.length > 0 && <div className="flex flex-col gap-3 lg:flex-row"><SearchInput label={t('searchStudent')} value={find} onChange={setFind} />
            <div className="lg:w-60"><Select bare label={t('term')} optional value={term} onChange={(e) => setTerm(e.target.value)}><option value="">{t('allTerms')}</option>{terms.map((x) => <option key={x}>{x}</option>)}</Select></div></div>}
          <Table rows={past.filter((p) => (!term || p.term === term) && matches(find, p.student.name))} rowKey={(p) => p.id}
            empty={past.length ? <EmptyState title={t('noMatch')} text={t('noMatchText')} /> : <EmptyState title={t('archive.empty')} text={t('archive.emptyText')} />}
            columns={[
              { head: t('student'), cell: (p) => <span dir="auto">{p.student.name}</span> }, { head: t('university'), cell: (p) => localName(p.university) },
              { head: t('term'), cell: (p) => <span dir="auto">{p.term ?? '—'}</span> }, { head: t('hours'), cell: (p) => p.hours.completed },
            ]}
            status={{ head: t('status'), cell: (p) => <PlacementStatusLabel status={p.status} /> }}
            action={(p) => <TextLink href={`/trainees/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink>} />
        </>;
      }}</Query>
    </Page>
  );
}

// ── one placement ───────────────────────────────────────
type Act = 'suspend' | 'resume' | 'cancel' | 'withdraw' | 'decline' | null;
export function Suspensions({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('company');
  return <>{p.suspensions.filter((s) => !s.liftedAt).map((s) => (
    <Alert key={`${s.side}${s.at}`} tone="warning"><p className="font-medium">{t(`trainee.suspended.${s.side}`)}</p><p>{t('trainee.since', { date: fmtDate(s.at), by: s.by })}</p><p dir="auto">{t('trainee.because', { reason: s.reason })}</p></Alert>
  ))}</>;
}
export function Records({ p, history }: { p: PlacementDetail; history?: boolean }) {
  const { t } = useTranslation('company');
  return <div className="flex flex-wrap gap-x-5 gap-y-2"><TextLink href={`/trainees/${p.id}/attendance`}>{t('core:nav.attendance')}</TextLink><TextLink href={`/trainees/${p.id}/documents`}>{t('core:nav.documents')}</TextLink>{history && <TextLink href={`/trainees/${p.id}/history`}>{t('history.title')}</TextLink>}</div>;
}
export function Archived({ p, history }: { p: PlacementDetail; history?: boolean }) {
  const { t } = useTranslation('company');
  const people = [p.universitySupervisor, p.companySupervisor].filter(Boolean).join(t('comma'));
  const reason = p.closedReason ?? p.outcome?.reason;
  return (
    <>
      <Alert tone="info">{t('archive.readOnly')}</Alert>
      <Columns
        main={<Card>
          <Head name={p.student.name} detail={localName(p.university)} status={<PlacementStatusLabel status={p.status} />} />
          <Details rows={[[t('dates'), range(p.actualStart ?? p.plannedStart, p.plannedEnd)], [t('hours'), t('hoursShort', { done: p.hours.completed, required: p.hours.required ?? '—' })], [t('supervisors'), <span dir="auto">{people || '—'}</span>]]} />
          {reason && <Quote label={t('reason')}>{reason}</Quote>}
        </Card>}
        side={<Card title={t('records')}><Records p={p} history={history} /></Card>} />
    </>
  );
}
function Extension({ p, onDecline }: { p: PlacementDetail; onDecline: () => void }) {
  const { t } = useTranslation('company');
  const a = useAction(api.placements.confirmExtension);
  const error = useErrorText();
  const x = p.extension;
  if (!x || x.status !== 'pending_company' && x.status !== 'pending_university') return null;
  const mine = p.actions.includes('confirm_extension');
  return (
    <Card title={t('extension.title')} action={<Status tone={mine ? 'warning' : 'info'}>{t(mine ? 'needsAnswer' : x.status === 'pending_university' ? 'withUniversity' : 'extension.waiting')}</Status>}>
      <Details rows={[[t('extension.current'), fmtDate(p.plannedEnd, true)], [t('extension.newDate'), fmtDate(x.newEndDate, true)]]} />
      <Quote label={t('reason')}>{x.reason}</Quote>
      {a.error && <Alert tone="error">{error(a.error)}</Alert>}
      {mine && <div className="flex flex-col gap-3 lg:flex-row"><Button busy={a.isPending} onClick={() => a.mutate({ params: { id: x.id }, body: { confirm: true } }, { onSuccess: () => toast(t('extension.confirmed')) })}>{t('extension.confirm')}</Button><Button variant="secondary" onClick={onDecline}>{t('extension.decline')}</Button></div>}
    </Card>
  );
}
export function TraineePage() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.placements.get, { params: { id: id! } });
  const [act, setAct] = useState<Act>(null);
  const p = q.data;
  const early = !!p && BEFORE.includes(p.status);
  const past = !!p && PAST.includes(p.status);
  return (
    <Page title={t(past ? 'archive.one' : early ? 'trainees.beforeTitle' : 'trainee.title')} back={past ? '/archive' : early ? '/trainees?tab=before' : '/trainees'}>
      <Query q={q}>{(p) => {
        if (p.status === 'pending_company_approval' || p.status === 'draft') return <Redirect to={`/requests/${p.id}`} replace />;
        const can = (a: PlacementDetail['actions'][number]) => p.actions.includes(a);
        const dialogs = { params: { id: p.id }, onClose: () => setAct(null) };
        return (
          <>
            {past ? <Archived p={p} history /> : early ? (
              <Columns
                main={<Card><StartConditions conditions={p.conditions} /></Card>}
                side={<Card>
                  <Head name={p.student.name} detail={localName(p.major)} />
                  <PlacementStatusLabel status={p.status} />
                  <Details rows={[[t('university'), localName(p.university)], [t('start'), fmtDate(p.plannedStart)], [t('plannedEnd'), fmtDate(p.plannedEnd)]]} />
                  {can('assign_company_supervisor') && <LinkButton href={`/trainees/${p.id}/supervisor`} variant="secondary">{t(p.companySupervisor ? 'assign.change' : 'assign.assign')}</LinkButton>}
                  <LinkButton href={`/trainees/${p.id}/history`} variant="secondary">{t('history.title')}</LinkButton>
                  {can('withdraw_approval') && <Button variant="text" onClick={() => setAct('withdraw')}>{t('withdraw.button')}</Button>}
                </Card>} />
            ) : (
              <>
                <Suspensions p={p} />
                <Columns
                  main={<>
                    <PlacementHead p={p}><PlacementDates p={p} /><Records p={p} history /></PlacementHead>
                    <Extension p={p} onDecline={() => setAct('decline')} />
                    <Card title={t('supervisors')}><Rows>
                      <Row title={p.companySupervisor ?? t('notAssigned')} detail={localName(p.company)}>{can('assign_company_supervisor') && <TextLink href={`/trainees/${p.id}/supervisor`} label={t(p.companySupervisor ? 'assign.change' : 'assign.assign')}>{t(p.companySupervisor ? 'change' : 'assign.short')}</TextLink>}</Row>
                      <Row title={p.universitySupervisor ?? t('notAssigned')} detail={localName(p.university)} />
                    </Rows></Card>
                  </>}
                  side={<Card title={t('trainee.manage')}>
                    {can('resume') && <Button onClick={() => setAct('resume')}>{t('resume.button')}</Button>}
                    {can('suspend') && <Button variant="secondary" onClick={() => setAct('suspend')}>{t('suspend.button')}</Button>}
                    <MessageButton userId={p.student.id} />
                    {can('cancel') && <Button variant="text" onClick={() => setAct('cancel')}>{t('cancelTraining.button')}</Button>}
                  </Card>} />
              </>
            )}
            <ReasonDialog {...dialogs} open={act === 'suspend'} e={api.placements.suspend} title={t('suspend.title')} text={t('suspend.text')} hint={t('tellEveryone')} confirm={t('suspend.button')} success={t('suspend.done')} />
            <ReasonDialog {...dialogs} open={act === 'resume'} e={api.placements.resume} title={t('resume.title')} text={t('resume.text')} hint={t('tellEveryone')} confirm={t('resume.button')} success={t('resume.done')} />
            <ReasonDialog {...dialogs} open={act === 'cancel'} e={api.placements.cancel} title={t('cancelTraining.title')} text={t('cancelTraining.text')} hint={t('tellEveryone')} confirm={t('cancelTraining.button')} cancel={t('cancelTraining.keep')} success={t('cancelTraining.done')} />
            <ReasonDialog {...dialogs} open={act === 'withdraw'} e={api.placements.withdrawApproval} title={t('withdraw.title')} text={t('withdraw.text')} hint={t('withdraw.hint')} confirm={t('withdraw.button')} success={t('withdraw.done')} />
            {p.extension && <ReasonDialog open={act === 'decline'} onClose={() => setAct(null)} e={api.placements.confirmExtension} params={{ id: p.extension.id }} body={(reason) => ({ confirm: false, reason })} title={t('extension.declineTitle')} hint={t('withdraw.hint')} confirm={t('extension.decline')} success={t('extension.declined')} />}
          </>
        );
      }}</Query>
    </Page>
  );
}

function SupervisorForm({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('company');
  const [, navigate] = useLocation();
  const options = useApi(api.placements.supervisorOptions, { params: { id: p.id } });
  const a = useAction(api.placements.assignSupervisor);
  const error = useErrorText();
  const { tried, fail } = useTried();
  const [who, setWho] = useState('');
  const [reason, setReason] = useState('');
  const changing = !!p.companySupervisor;
  const back = `/trainees/${p.id}`;
  return (
    <Query q={options}>{(all) => {
      const list = all.filter((o) => !o.current);
      const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!who || (changing && !reason.trim())) return fail();
        a.mutate({ params: { id: p.id }, body: { membershipId: who, reason: reason.trim() || undefined } }, { onSuccess: () => { toast(t('core:saved')); navigate(back); } });
      };
      return (
        <Columns
          main={<Card>
            <form noValidate onSubmit={submit} className="flex flex-col gap-4">
              {changing && <p>{t('assign.current', { name: p.companySupervisor })}</p>}
              {list.length ? <div role="radiogroup" aria-label={t('companySupervisor')} className="flex flex-col gap-3">{list.map((o) => <ChoiceCard key={o.membershipId} name="supervisor" selected={who === o.membershipId} title={o.name} detail={t('assign.now', { count: o.studentsNow })} onSelect={() => setWho(o.membershipId)} />)}</div> : <p>{t('assign.none')}</p>}
              {tried && !who && <p role="alert" className="text-sm text-danger">{t('assign.chooseOne')}</p>}
              <p>{t('assign.notListed')} <TextLink href="/staff/invite">{t('assign.invite')}</TextLink></p>
              {changing && <TextArea label={t('assign.reason')} maxLength={1000} value={reason} onChange={(e) => setReason(e.target.value)} error={tried && !reason.trim() ? t('core:required') : undefined} />}
              {a.error && <Alert tone="error">{error(a.error)}</Alert>}
              <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" disabled={!list.length} busy={a.isPending}>{t(changing ? 'assign.change' : 'assign.assign')}</Button><LinkButton href={back} variant="secondary">{t(changing ? 'core:cancel' : 'assign.later')}</LinkButton></div>
            </form>
          </Card>}
          side={<>
            <Card title={t('training')}><Details rows={[[t('student'), <span dir="auto">{p.student.name}</span>], [t('university'), localName(p.university)], [t('start'), fmtDate(p.actualStart ?? p.plannedStart)]]} /></Card>
            <Alert tone="info">{changing ? t('assign.loses', { name: p.companySupervisor }) : t('assign.only')}</Alert>
          </>} />
      );
    }}</Query>
  );
}
export function AssignPage() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.placements.get, { params: { id: id! } });
  return (
    <Page title={t(q.data?.companySupervisor ? 'assign.change' : 'assign.assign')} back={`/trainees/${id}`}>
      <Query q={q}>{(p) => (p.actions.includes('assign_company_supervisor') ? <SupervisorForm p={p} /> : <MessagePage icon="lock" tone="warning" title={t('assign.closed')} actions={<LinkButton href={`/trainees/${id}`}>{t('core:back')}</LinkButton>} />)}</Query>
    </Page>
  );
}

// ── read-only records ───────────────────────────────────
export function TraineeDocuments({ supervisor }: { supervisor?: boolean }) {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const p = useApi(api.placements.get, { params: { id: id! } });
  const docs = useApi(api.documents.list, { query: { placementId: id } });
  return (
    <Page title={t('core:nav.documents')} back={`/trainees/${id}`}>
      <Query q={p}>{(p) => <PlacementHead p={p} />}</Query>
      {!supervisor && <p>{t('documents.readOnly')}</p>}
      <Query q={docs}>{(rows) => (
        <Table rows={rows} rowKey={(d) => d.id} empty={<EmptyState title={t('documents.none')} text={t('documents.noneText')} />}
          columns={[{ head: t('document'), cell: (d) => <span dir="auto">{d.title}</span> }, { head: t('due'), cell: (d) => fmtDate(d.dueDate) }, { head: t('documents.required'), cell: (d) => t(d.mandatory ? 'yes' : 'no') }]}
          status={{ head: t('status'), cell: (d) => <DocumentStateLabel state={d.state} overdue={d.overdue} /> }}
          action={(d) => (d.state !== 'not_submitted' || d.canSubmit ? <TextLink href={`/documents/${d.id}`} label={`${t('core:open')}: ${d.title}`}>{t('core:open')}</TextLink> : null)} />
      )}</Query>
    </Page>
  );
}

/** Stable event codes are grouped by what they describe; anything new shows as a general update. */
const EVENTS: [RegExp, string][] = [
  [/extension.*(request|propos|creat)/, 'extensionRequested'], [/extension.*(reject|declin)/, 'extensionRejected'], [/extension.*(company|confirm)/, 'extensionConfirmed'], [/extension/, 'extensionApproved'],
  [/university.*supervisor|supervisor.*university/, 'universitySupervisor'], [/company.*supervisor|supervisor.*company/, 'companySupervisor'], [/supervisor/, 'supervisor'],
  [/suspend/, 'suspended'], [/resum|lift/, 'resumed'], [/recommend/, 'failureRecommended'], [/fail/, 'failed'], [/complet/, 'completed'], [/ready|requirements/, 'finishing'], [/cancel/, 'cancelled'],
  [/withdraw/, 'withdrawn'], [/activat|start/, 'started'], [/resubmit/, 'resubmitted'], [/return/, 'returned'], [/request|submit|creat/, 'requested'], [/accept/, 'accepted'], [/grade|evaluat/, 'grade'],
];
const isApproval = (type: string) => !/extension|supervisor/.test(type) && /approv|confirm|reject|return|decision|decid/.test(type);
export function TraineeHistory() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.placements.get, { params: { id: id! } });
  return (
    <Page title={t('history.title')} back={`/trainees/${id}`}>
      <Query q={q}>{(p) => {
        const rows = [
          ...p.approvals.map((a) => ({ label: t(`history.${a.side}.${a.decision}`, { defaultValue: t('history.events.other') }), by: a.by, at: a.at, detail: a.reason ?? localName(a.side === 'company' ? p.company : p.university) })),
          ...p.events.filter((e) => !isApproval(e.type)).map((e) => ({ label: t(`history.events.${EVENTS.find(([r]) => r.test(e.type))?.[1] ?? 'other'}`), by: e.by, at: e.at, detail: e.reason ?? '—' })),
        ].sort((a, b) => b.at.localeCompare(a.at));
        return <>
          <PlacementHead p={p} />
          <p>{t('history.text')}</p>
          <Table rows={rows} rowKey={(r) => `${r.at}${r.label}`} empty={<EmptyState title={t('history.empty')} />}
            columns={[{ head: t('history.decision'), cell: (r) => r.label }, { head: t('history.by'), cell: (r) => (r.by ? <span dir="auto">{r.by}</span> : t('history.auto')) }, { head: t('date'), cell: (r) => fmtDate(r.at) }, { head: t('details'), cell: (r) => <span dir="auto">{r.detail}</span> }]} />
        </>;
      }}</Query>
    </Page>
  );
}
