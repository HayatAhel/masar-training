import { useState } from 'react';
import { Redirect, useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, fileUrl, type ApplicationDetail, type OpportunityRow, type PlacementDetail } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Icon } from '@/components/m/Icon';
import { Alert, Button, Card, ConfirmDialog, Details, EmptyState, FileLink, Input, LinkButton, MessagePage, Query, Quote, Select, Status, Table, Tabs, TextArea, TextLink, type Tone } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { PlacementStatusLabel } from '@/features/status';
import { downloadHref, useAction, useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { Email, Head, MessageButton, ReasonDialog, firstName, useErrorText, useTab, useTried } from './shared';

const PLACE_TONE: Record<OpportunityRow['status'], Tone> = { draft: 'warning', published: 'success', paused: 'warning', closed: 'neutral', archived: 'neutral' };
const waits = (s: ApplicationDetail['status']) => s === 'submitted' || s === 'under_review';

export function Requests() {
  const { t } = useTranslation('company');
  const [tab, setTab] = useTab(['applications', 'agreed', 'places'] as const);
  const apps = useApi(api.applications.list);
  const placements = useApi(api.placements.list);
  const places = useApi(api.opportunities.list);
  const waiting = apps.data?.filter((a) => waits(a.status)).sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
  const agreed = placements.data?.filter((p) => p.status === 'pending_company_approval').sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const add = <LinkButton href="/places/new" icon="plus">{t('places.add')}</LinkButton>;
  return (
    <Page title={t('core:nav.requests')} actions={tab === 'places' && !!places.data?.length && add}
      tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'applications', label: t('requests.applications'), count: waiting?.length }, { value: 'agreed', label: t('requests.agreed'), count: agreed?.length }, { value: 'places', label: t('requests.places') }]} />}>
      {tab === 'applications' && <Query q={apps}>{() => <>
        {!!waiting?.length && <p>{t('requests.applicationsText')}</p>}
        <Table rows={waiting!} rowKey={(a) => a.id} empty={<EmptyState title={t('requests.noApplications')} text={t('requests.noApplicationsText')} action={add} />}
          columns={[
            { head: t('student'), cell: (a) => <span dir="auto">{a.student.name}</span> }, { head: t('university'), cell: (a) => localName(a.university) },
            { head: t('place'), cell: (a) => <span dir="auto">{a.opportunity.title}</span> }, { head: t('sent'), cell: (a) => fmtDate(a.submittedAt) },
          ]}
          action={(a) => <LinkButton href={`/applications/${a.id}`} variant="secondary" compact>{t('core:review')}</LinkButton>} />
      </>}</Query>}
      {tab === 'agreed' && <Query q={placements}>{() => <>
        {!!agreed?.length && <p>{t('requests.agreedText')}</p>}
        <Table rows={agreed!} rowKey={(p) => p.id} empty={<EmptyState title={t('requests.noAgreed')} text={t('requests.noAgreedText')} />}
          columns={[
            { head: t('student'), cell: (p) => <span dir="auto">{p.student.name}</span> }, { head: t('university'), cell: (p) => localName(p.university) },
            { head: t('plannedStart'), cell: (p) => fmtDate(p.plannedStart) }, { head: t('sent'), cell: (p) => fmtDate(p.createdAt) },
          ]}
          action={(p) => <LinkButton href={`/requests/${p.id}`} variant="secondary" compact>{t(p.needsMyDecision ? 'core:review' : 'core:open')}</LinkButton>} />
      </>}</Query>}
      {tab === 'places' && <Query q={places}>{(rows) => <>
        {rows.length > 0 && <p>{t('places.text')}</p>}
        <Table rows={rows} rowKey={(o) => o.id} empty={<EmptyState title={t('places.empty')} text={t('places.emptyText')} action={add} />}
          columns={[
            { head: t('place'), cell: (o) => <span dir="auto">{o.title}</span> }, { head: t('places.count'), cell: (o) => o.places ?? '—' },
            { head: t('places.deadline'), cell: (o) => fmtDate(o.applyBy) }, { head: t('places.applications'), cell: (o) => o.applications },
          ]}
          status={{ head: t('status'), cell: (o) => <Status tone={PLACE_TONE[o.status]}>{t(`placeStatus.${o.status}`)}</Status> }}
          action={(o) => <TextLink href={`/places/${o.id}`} label={`${t(o.status === 'closed' || o.status === 'archived' ? 'core:open' : 'edit')}: ${o.title}`}>{t(o.status === 'closed' || o.status === 'archived' ? 'core:open' : 'edit')}</TextLink>} />
      </>}</Query>}
    </Page>
  );
}

// ── one agreed request ──────────────────────────────────
function ConfirmTraining({ p, open, onClose, onDone }: { p: PlacementDetail; open: boolean; onClose: () => void; onDone: () => void }) {
  const { t } = useTranslation('company');
  const options = useApi(api.placements.supervisorOptions, { params: { id: p.id } }, { enabled: open });
  const a = useAction(api.placements.companyDecision);
  const error = useErrorText();
  const [who, setWho] = useState('');
  return (
    <ConfirmDialog open={open} onClose={onClose} title={t('request.question')} text={t('request.after')} confirm={t('request.confirm')} busy={a.isPending} error={error(a.error ?? options.error)}
      onConfirm={() => a.mutate({ params: { id: p.id }, body: { decision: 'approved', supervisorMembershipId: who || undefined } }, { onSuccess: () => { toast(t('request.confirmed')); onDone(); } })}>
      <Select label={t('companySupervisor')} optional hint={t('assign.laterHint')} value={who} onChange={(e) => setWho(e.target.value)}>
        <option value="">{t('assign.later')}</option>
        {options.data?.map((o) => <option key={o.membershipId} value={o.membershipId}>{o.name}</option>)}
      </Select>
    </ConfirmDialog>
  );
}
export function RequestPage() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const q = useApi(api.placements.get, { params: { id: id! } });
  const [dialog, setDialog] = useState<null | 'confirm' | 'return' | 'reject'>(null);
  const close = () => setDialog(null);
  const back = '/requests?tab=agreed';
  const leave = () => navigate(back);
  return (
    <Page title={t('request.title')} back={back}>
      <Query q={q}>{(p) => {
        if (p.status !== 'pending_company_approval' && p.status !== 'draft') return dialog ? null : <Redirect to={`/trainees/${p.id}`} replace />;
        const decide = p.actions.includes('company_decide');
        return (
          <>
            <Columns
              main={<Card>
                <Head name={p.student.name} detail={t('majorAt', { major: localName(p.major), university: localName(p.university) })} status={decide ? <Status tone="warning">{t('needsAnswer')}</Status> : <PlacementStatusLabel status={p.status} />} />
                <Details rows={[[t('request.start'), fmtDate(p.plannedStart, true)], [t('request.end'), fmtDate(p.plannedEnd, true)], [t('email'), <Email>{p.student.email}</Email>]]} />
                {p.note && <Quote label={t('request.note')}>{p.note}</Quote>}
                {p.returnReason && <Quote label={t('request.returnedWith')}>{p.returnReason}</Quote>}
              </Card>}
              side={decide ? (
                <Card title={t('request.question')}>
                  <p>{t('request.after')}</p>
                  <Button onClick={() => setDialog('confirm')}>{t('request.confirm')}</Button>
                  <Button variant="secondary" onClick={() => setDialog('return')}>{t('request.return')}</Button>
                  <Button variant="text" onClick={() => setDialog('reject')}>{t('reject')}</Button>
                </Card>
              ) : <Alert tone="info">{t('request.withStudent')}</Alert>} />
            <ConfirmTraining p={p} open={dialog === 'confirm'} onClose={close} onDone={leave} />
            <ReasonDialog open={dialog === 'return'} onClose={close} e={api.placements.companyDecision} params={{ id: p.id }} body={(reason) => ({ decision: 'returned_for_changes', reason })}
              title={t('request.returnTitle')} label={t('request.whatChange')} hint={t('request.returnHint')} confirm={t('request.returnConfirm')} success={t('request.returned')} onDone={leave} />
            <ReasonDialog open={dialog === 'reject'} onClose={close} e={api.placements.companyDecision} params={{ id: p.id }} body={(reason) => ({ decision: 'rejected', reason })}
              title={t('request.rejectTitle')} text={t('request.rejectText')} hint={t('request.rejectHint')} confirm={t('request.rejectConfirm')} success={t('request.rejected')} onDone={leave} />
          </>
        );
      }}</Query>
    </Page>
  );
}

// ── one application ─────────────────────────────────────
function KindAnswer({ id, open, onClose, onDone }: { id: string; open: boolean; onClose: () => void; onDone: () => void }) {
  const { t } = useTranslation('company');
  const a = useAction(api.applications.reject);
  const error = useErrorText();
  const { tried, fail } = useTried();
  const [note, setNote] = useState(() => t('application.kindText'));
  return (
    <ConfirmDialog open={open} onClose={onClose} title={t('application.kindTitle')} confirm={t('application.sendAnswer')} busy={a.isPending} error={error(a.error)}
      onConfirm={() => (note.trim() ? a.mutate({ params: { id }, body: { note: note.trim() } }, { onSuccess: () => { toast(t('sentToast')); onDone(); } }) : fail())}>
      <TextArea label={t('application.toStudent')} hint={t('application.toStudentHint')} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} error={tried && !note.trim() ? t('core:required') : undefined} />
    </ConfirmDialog>
  );
}
const APP_TONE: Record<ApplicationDetail['status'], Tone> = { submitted: 'warning', under_review: 'warning', accepted: 'success', committed: 'success', rejected: 'error', withdrawn: 'neutral' };
export function ApplicationPage() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const q = useApi(api.applications.get, { params: { id: id! } });
  const places = useApi(api.opportunities.list);
  const [kind, setKind] = useState(false);
  return (
    <Page title={t('application.title')} back="/requests">
      <Query q={q}>{(a) => {
        const place = places.data?.find((o) => o.id === a.opportunity.id);
        return (
          <>
            <div className="grid items-start gap-4 lg:grid-cols-2 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_300px]">
              <Card>
                <Head name={a.student.name} detail={t('majorAt', { major: localName(a.major), university: localName(a.university) })} />
                <Status tone={APP_TONE[a.status]}>{t(`applicationStatus.${a.status}`)}</Status>
                <Details rows={[[t('place'), <span dir="auto">{a.opportunity.title}</span>], [t('sent'), fmtDate(a.submittedAt)], [t('email'), <Email>{a.student.email}</Email>]]} />
                {a.coverNote && <Quote label={t('application.message')}>{a.coverNote}</Quote>}
              </Card>
              <Card title={t('core:nav.documents')}>
                {a.documents.length ? a.documents.map((d) => (
                  <div key={d.id} className="flex flex-col items-start gap-1.5"><span className="font-medium" dir="auto">{d.requirement}</span><FileLink href={downloadHref(fileUrl.applicationDocument(d.id))} name={d.name} size={d.size} /></div>
                )) : <p className="text-calypso">{t('application.noDocuments')}</p>}
              </Card>
              <Card title={t('application.answer')}>
                {waits(a.status) ? (
                  <>
                    {place?.status === 'published' && place.places != null && <p>{t('application.placesOpen', { count: place.places, title: place.title })}</p>}
                    <LinkButton href={`/applications/${a.id}/accept`}>{t('application.accept')}</LinkButton>
                    <Button variant="secondary" onClick={() => setKind(true)}>{t('application.notThisTime')}</Button>
                  </>
                ) : (
                  <>
                    <p>{t(`application.answered.${a.status}`)}</p>
                    {a.decisionNote && <Quote label={t('application.toStudent')}>{a.decisionNote}</Quote>}
                    {a.placementId && <LinkButton href={`/trainees/${a.placementId}`} variant="secondary">{t('application.seeTraining')}</LinkButton>}
                  </>
                )}
                <MessageButton userId={a.student.id} />
              </Card>
            </div>
            <KindAnswer id={a.id} open={kind} onClose={() => setKind(false)} onDone={() => navigate('/requests')} />
          </>
        );
      }}</Query>
    </Page>
  );
}

function AcceptForm({ a, onAccepted }: { a: ApplicationDetail; onAccepted: () => void }) {
  const { t } = useTranslation('company');
  const staff = useApi(api.staff.list);
  const accept = useAction(api.applications.accept);
  const error = useErrorText();
  const { tried, fail } = useTried();
  const [f, setF] = useState({ startDate: '', endDate: '', supervisorMembershipId: '', note: '' });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const need = (v: string) => (tried && !v ? t('core:required') : undefined);
  const order = f.startDate && f.endDate && f.endDate <= f.startDate;
  const supervisors = staff.data?.filter((s) => s.status === 'active' && s.membershipId && s.roles.includes('company_supervisor')) ?? [];
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.startDate || !f.endDate || !f.supervisorMembershipId || order) return fail();
    accept.mutate({ params: { id: a.id }, body: { ...f, note: f.note.trim() || undefined } }, { onSuccess: onAccepted });
  };
  const steps = [[t('accept.company'), t('accept.companyText')], [t('conditions:university'), t('accept.universityText')], [t('accept.starts'), t('accept.startsText')]] as const;
  return (
    <Columns
      main={<Card>
        <Head name={a.student.name} detail={<span dir="auto">{a.opportunity.title}</span>} />
        <form noValidate onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Input type="date" label={t('startDate')} value={f.startDate} onChange={set('startDate')} error={need(f.startDate)} />
            <Input type="date" label={t('endDate')} min={f.startDate} value={f.endDate} onChange={set('endDate')} error={need(f.endDate) ?? (order ? t('accept.endAfter') : undefined)} />
          </div>
          <Select label={t('companySupervisor')} value={f.supervisorMembershipId} onChange={set('supervisorMembershipId')} error={need(f.supervisorMembershipId)} hint={t('assign.only')}>
            <option value="">{t('choose')}</option>
            {supervisors.map((s) => <option key={s.membershipId} value={s.membershipId!}>{s.person.name}</option>)}
          </Select>
          {staff.data && !supervisors.length && <Alert tone="warning">{t('accept.noSupervisors')} <TextLink href="/staff/invite">{t('assign.invite')}</TextLink></Alert>}
          <TextArea label={t('application.toStudent')} optional maxLength={1000} value={f.note} onChange={set('note')} />
          {(accept.error || staff.error) && <Alert tone="error">{error(accept.error ?? staff.error)}</Alert>}
          <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={accept.isPending}>{t('accept.submit')}</Button><LinkButton href={`/applications/${a.id}`} variant="secondary">{t('core:cancel')}</LinkButton></div>
        </form>
      </Card>}
      side={<Card title={t('accept.next')}>
        <ol className="flex flex-col gap-3">{steps.map(([title, text], i) => (
          <li key={title} className="flex items-center gap-3"><span className={`grid size-[30px] shrink-0 place-items-center rounded-full ${i ? 'border-[3px] border-danube' : 'bg-calypso text-white'}`}>{!i && <Icon name="check" size={16} />}</span><span><span className="block font-medium">{title}</span><span className="block text-sm text-calypso">{text}</span></span></li>
        ))}</ol>
        <p className="text-sm text-calypso">{t('accept.noOther')}</p>
      </Card>} />
  );
}
export function AcceptPage() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.applications.get, { params: { id: id! } });
  const [done, setDone] = useState(false);
  return (
    <Page title={t('application.accept')} back={done ? '/requests' : `/applications/${id}`}>
      <Query q={q}>{(a) => done ? (
        <MessagePage icon="check" tone="success" title={t('accept.done', { name: firstName(a.student.name) })} actions={<><LinkButton href="/requests" block>{t('accept.nextApplication')}</LinkButton><LinkButton href="/trainees?tab=before" variant="secondary" block>{t('home.seeTrainees')}</LinkButton></>}>
          <p>{t('accept.doneText', { university: localName(a.university) })}</p>
        </MessagePage>
      ) : waits(a.status) ? <AcceptForm a={a} onAccepted={() => setDone(true)} /> : <Redirect to={`/applications/${a.id}`} replace />}</Query>
    </Page>
  );
}
