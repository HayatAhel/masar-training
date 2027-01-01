// One placement as the student sees it, for every status.
import { useState, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type PlacementDetail, type PlacementSummary } from '@workspace/contracts';
import { Alert, Avatar, Button, Card, ConfirmDialog, Details, LinkButton, Query, Quote, Status } from '@/components/m/ui';
import { Columns } from '@/components/m/Page';
import { Icon } from '@/components/m/Icon';
import { toast } from '@/components/m/toast';
import { DocumentStateLabel, PlacementStatusLabel, StartConditions } from '@/features/status';
import { useAction, useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { HoursCard, OrgHead, RowLink, Steps, toSend, useDue, useErrorText, type Step } from './common';
import { DocumentsCount } from './home';

export function PlacementProgress({ id, others = [] }: { id: string; others?: PlacementSummary[] }) {
  const q = useApi(api.placements.get, { params: { id } });
  return <Query q={q}>{(p) => <View p={p} others={others} />}</Query>;
}

function View({ p, others }: { p: PlacementDetail; others: PlacementSummary[] }) {
  if (p.actions.includes('resubmit')) return <Decision p={p} kind="returned" />;
  switch (p.status) {
    case 'rejected': return <Decision p={p} kind="rejected" />;
    case 'withdrawn': return <Withdrawn p={p} />;
    case 'in_progress': return <Active p={p} />;
    case 'suspended': return <Suspended p={p} />;
    case 'pending_final_requirements': case 'ready_for_university_approval': return <Finishing p={p} />;
    case 'cancelled': return <Cancelled p={p} />;
    case 'completed': case 'failed': return <><OrgCard p={p} /><Outcome p={p} /><HoursCard hours={p.hours} /></>;
    default: return <Tracker p={p} others={others} />;
  }
}

function Withdraw({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const [open, setOpen] = useState(false);
  const [, navigate] = useLocation();
  const withdraw = useAction(api.placements.withdraw);
  const error = useErrorText();
  if (!p.actions.includes('withdraw')) return null;
  return (
    <>
      <div><Button variant="text" className="-mx-4" compact onClick={() => { withdraw.reset(); setOpen(true); }}>{t('training.withdraw')}</Button></div>
      <ConfirmDialog open={open} onClose={() => setOpen(false)} title={t('training.withdrawTitle')} text={t('training.withdrawText', { company: localName(p.company) })} confirm={t('training.withdraw')} cancel={t('training.keep')}
        reasonLabel={t('training.reason')} busy={withdraw.isPending} error={error(withdraw.error)}
        onConfirm={(reason) => withdraw.mutate({ params: { id: p.id }, body: { reason } }, { onSuccess: () => { setOpen(false); toast(t('training.withdrawn')); navigate('/training'); } })} />
    </>
  );
}

function OrgCard({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const rows: [string, string][] = [
    p.actualStart ? [t('training.started'), fmtDate(p.actualStart)] : [t('training.plannedStart'), fmtDate(p.plannedStart)],
    [t('training.plannedEnd'), fmtDate(p.plannedEnd)],
  ];
  if (!p.actualStart) rows.push([t('training.sent'), fmtDate(p.createdAt)]);
  return (
    <Card>
      <OrgHead name={localName(p.company)} detail={p.term}><PlacementStatusLabel status={p.status} /></OrgHead>
      <Details rows={rows} />
      {p.note && !p.actualStart && <Quote label={t('training.yourNote')}>{p.note}</Quote>}
      <Withdraw p={p} />
    </Card>
  );
}

function Tracker({ p, others }: { p: PlacementDetail; others: PlacementSummary[] }) {
  const { t } = useTranslation('student');
  return (
    <Columns
      main={<Card title={t('training.conditions')}><p>{t('training.auto')}</p><StartConditions conditions={p.conditions} /></Card>}
      side={<>
        <OrgCard p={p} />
        {others.length > 0 && (
          <Card title={t('training.others')}>
            <div className="divide-y divide-line">{others.map((o) => <RowLink key={o.id} href={`/training/${o.id}`} title={localName(o.company)} detail={<>{t('sentOn', { date: fmtDate(o.createdAt) })}<span className="mt-1 block"><PlacementStatusLabel status={o.status} /></span></>} />)}</div>
          </Card>
        )}
      </>} />
  );
}

function Decision({ p, kind }: { p: PlacementDetail; kind: 'returned' | 'rejected' }) {
  const { t } = useTranslation('student');
  const returned = kind === 'returned';
  const last = [...p.approvals].sort((a, b) => b.at.localeCompare(a.at)).find((a) => a.decision === (returned ? 'returned_for_changes' : 'rejected'));
  const side = last?.side === 'university' ? 'University' : 'Company';
  const reason = last?.reason ?? (returned ? p.returnReason : p.closedReason);
  return (
    <div className="flex flex-col gap-4">
      <OrgHead name={localName(p.company)} detail={p.term}><Status tone={returned ? 'warning' : 'error'}>{returned ? t('training.changes') : t('core:placementStatus.rejected')}</Status></OrgHead>
      <h2 className="text-xl">{t(`training.${kind}${side}`)}</h2>
      {reason && <Quote label={t(`training.reason${side}`)}>{reason}</Quote>}
      {returned ? <LinkButton block href={`/training/${p.id}/edit`}>{t('training.editAgain')}</LinkButton> : <LinkButton block href="/companies">{t('browse')}</LinkButton>}
      <Withdraw p={p} />
    </div>
  );
}

function Withdrawn({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  return (
    <>
      <OrgCard p={p} />
      <h2 className="text-xl">{t('training.withdrawnTitle')}</h2>
      {p.closedReason && <Quote label={t('training.reason')}>{p.closedReason}</Quote>}
      <LinkButton block href="/companies">{t('browse')}</LinkButton>
    </>
  );
}

function Extension({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const x = p.extension;
  if (!x) return null;
  return (
    <Card title={t('training.extension')} action={<Status tone={x.status === 'approved' ? 'success' : x.status === 'rejected' ? 'error' : 'warning'}>{t(`training.extensionStatus.${x.status}`)}</Status>}>
      <Details rows={[[t('training.newEnd'), fmtDate(x.newEndDate, true)]]} />
      <Quote label={t('training.reason')}>{x.reason}</Quote>
    </Card>
  );
}

function Supervisors({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const contacts = useApi(api.messages.contacts);
  const start = useAction(api.messages.start);
  const error = useErrorText();
  const [, navigate] = useLocation();
  const people = [[p.universitySupervisor, 'university_supervisor'], [p.companySupervisor, 'company_supervisor']] as const;
  return (
    <Card title={t('training.supervisors')}>
      <ul className="divide-y divide-line">
        {people.map(([name, role]) => {
          const contact = name ? contacts.data?.find((c) => c.name === name) : undefined;
          return (
            <li key={role} className="flex items-center gap-3 py-2.5">
              <Avatar name={name ?? '–'} />
              <span className="min-w-0 grow"><span className="block font-medium break-words">{name ?? t('training.notAssigned')}</span><span className="block text-sm text-calypso">{t(`training.${role}`)}</span></span>
              {contact && (
                <button type="button" aria-label={t('training.message', { name })} disabled={start.isPending} className="grid size-11 shrink-0 place-items-center rounded-[10px] text-calypso hover:bg-mist"
                  onClick={() => start.mutate({ body: { userId: contact.userId } }, { onSuccess: (r) => navigate(r.id ? `/messages/${r.id}` : '/messages') })}><Icon name="messages" /></button>
              )}
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-calypso">{t('training.supervisorsHint')}</p>
      {start.error && <Alert tone="error">{error(start.error)}</Alert>}
    </Card>
  );
}

function Active({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const docs = useApi(api.documents.list, { query: { placementId: p.id } });
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <HoursCard hours={p.hours} status={<Status tone="success">{t('active')}</Status>} />
      <Query q={docs}>{(rows) => <DocumentsCount docs={rows} />}</Query>
      <OrgCard p={p} />
      <Supervisors p={p} />
      <Extension p={p} />
    </div>
  );
}

function Suspended({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const active = p.suspensions.filter((s) => !s.liftedAt).sort((a, b) => a.at.localeCompare(b.at));
  return (
    <>
      <Alert tone="warning">{active[0] ? t('training.suspendedAlert', { date: fmtDate(active[0].at) }) : t('home.suspendedText')}</Alert>
      <Card>
        <OrgHead name={localName(p.company)} detail={p.term}><PlacementStatusLabel status={p.status} /></OrgHead>
        {active.map((s) => <Details key={s.side} rows={[[t('training.by'), t(`training.side.${s.side}`)], [t('training.reason'), <span dir="auto">{s.reason}</span>]]} />)}
        <Details rows={[[t('training.hoursSoFar'), p.hours.completed]]} />
      </Card>
      <p>{t('training.suspendedNote')}</p>
      <LinkButton block variant="secondary" href="/messages">{t('training.messages')}</LinkButton>
      <Extension p={p} />
    </>
  );
}

function Cancelled({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  return (
    <>
      <Alert tone="error">{t('training.cancelledAlert')}</Alert>
      <Card>
        <OrgHead name={localName(p.company)} detail={p.term}><PlacementStatusLabel status={p.status} /></OrgHead>
        <Details rows={[[t('training.reason'), <span dir="auto">{p.closedReason ?? '—'}</span>], [t('training.hoursRecorded'), p.hours.completed]]} />
      </Card>
      <p>{t('training.cancelledNote')}</p>
      <LinkButton block href="/companies">{t('browse')}</LinkButton>
      <LinkButton block variant="secondary" href="/messages">{t('training.messages')}</LinkButton>
    </>
  );
}

function Finishing({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const due = useDue();
  const q = useApi(api.documents.list, { query: { placementId: p.id } });
  const ready = p.status === 'ready_for_university_approval';
  return (
    <Query q={q}>{(docs) => {
      const next = toSend(docs)[0];
      const left = docs.filter((d) => d.mandatory && d.state !== 'approved' && d.state !== 'waived');
      const done = <Status tone="success">{t('app.done')}</Status>;
      const steps: Step[] = [
        { key: 'hours', done: true, title: t('trainingHours'), detail: t('xOfY', { x: p.hours.completed, y: p.hours.required ?? '—' }), status: done },
        ...left.map((d) => ({ key: d.id, done: false, title: d.title, detail: due(d.dueDate), href: `/documents/${d.id}`, status: <DocumentStateLabel state={d.state} overdue={d.overdue} /> })),
        ...(left.length ? [] : [{ key: 'docs', done: true, title: t('training.docsApproved'), status: <Status tone="success">{t('core:documentState.approved')}</Status> }]),
        { key: 'final', done: false, title: t('training.finalApproval'), detail: t('training.finalHint'), status: ready ? <Status tone="warning">{t('app.waiting')}</Status> : <Status tone="neutral">{t('training.notYet')}</Status> },
      ];
      return (
        <>
          <Card>
            <OrgHead name={localName(p.company)} detail={p.term}><PlacementStatusLabel status={p.status} /></OrgHead>
            <p>{t(ready ? 'training.finishingApproved' : next ? 'training.finishing' : 'training.finishingSent')}</p>
            {next && !ready && <LinkButton block className="!whitespace-normal py-2" href={`/documents/${next.id}`}>{t(next.state === 'revision_requested' ? 'training.updateDoc' : 'training.sendDoc', { title: next.title })}</LinkButton>}
          </Card>
          <Card><Steps steps={steps} /></Card>
          <Extension p={p} />
        </>
      );
    }}</Query>
  );
}

/** Result of a closed training and the final grade, once the university published it. */
export function Outcome({ p }: { p: PlacementDetail }) {
  const { t } = useTranslation('student');
  const grade = p.grade?.status === 'published' ? p.grade : null;
  if (!p.outcome && !grade) return null;
  return (
    <Card title={t('training.outcome')}>
      <Details rows={[
        ...(p.outcome ? [[t('training.result'), <Status tone={p.outcome.result === 'passed' ? 'success' : 'error'}>{t(`training.${p.outcome.result}`)}</Status>], [t('training.decidedOn'), fmtDate(p.outcome.at, true)]] as [string, ReactNode][] : []),
        ...(grade ? [[t('training.grade'), <bdi>{grade.value}</bdi>]] as [string, ReactNode][] : []),
        ...(grade && grade.numeric !== null ? [[t('training.gradeNumeric'), grade.numeric]] as [string, ReactNode][] : []),
      ]} />
      {p.outcome?.reason && <Quote label={t('training.reason')}>{p.outcome.reason}</Quote>}
    </Card>
  );
}
