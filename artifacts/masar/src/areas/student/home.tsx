import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type DocumentRow, type PlacementSummary } from '@workspace/contracts';
import { Card, LinkButton, NextStep, Progress, Query, Status, TextLink } from '@/components/m/ui';
import { Page } from '@/components/m/Page';
import { DocumentStateLabel, PlacementStatusLabel } from '@/features/status';
import { useApi } from '@/lib/api';
import { useSession } from '@/lib/session';
import { fmtDate, localName } from '@/lib/format';
import { HoursCard, MISSING_COMPANY, arrange, byDue, toSend, useDue, useMajorPending, usePlacements } from './common';

export function HomePage() {
  const { t } = useTranslation('student');
  const { me } = useSession();
  const placements = usePlacements();
  return (
    <Page title={t('welcome', { name: me!.user.name.trim().split(/\s+/)[0] })}>
      <Query q={placements}>{(list) => {
        const { shown } = arrange(list);
        if (!shown || shown.status === 'cancelled') return <BeforeRequest />;
        return ['pending_company_approval', 'pending_university_approval', 'approved_awaiting_start', 'draft'].includes(shown.status) ? <BeforeStart p={shown} /> : <Training p={shown} />;
      }}</Query>
    </Page>
  );
}

const Two = ({ children }: { children: ReactNode }) => <div className="grid items-start gap-4 lg:grid-cols-2">{children}</div>;

function Waiting({ done }: { done: number }) {
  const { t } = useTranslation('student');
  return (
    <Two>
      <Card title={t('home.readyCount', { done })}><Progress value={done} max={5} text={t('home.readyHint')} /></Card>
      <Card title={t('home.waitCard')}><p>{t('home.waitCardText')}</p><div><TextLink href="/training?tab=requirements">{t('viewRequirements')}</TextLink></div></Card>
    </Two>
  );
}

function BeforeRequest() {
  const { t } = useTranslation('student');
  const pending = useMajorPending();
  const q = useApi(api.applications.list);
  return (
    <Query q={q}>{(apps) => {
      const open = apps.filter((a) => a.status === 'submitted' || a.status === 'under_review').sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0];
      if (open) return (
        <>
          <NextStep label={t('nothing')} title={t('home.appliedTitle')} text={t('home.appliedText', { company: localName(open.company) })} action={<LinkButton variant="onBlue" href="/companies?tab=applications">{t('home.seeApplications')}</LinkButton>} />
          <Waiting done={0} />
        </>
      );
      return (
        <>
          <NextStep label={t(pending ? 'nothing' : 'nextStep')} title={t(pending ? 'major.title' : 'home.startTitle')} text={t(pending ? 'major.text' : 'home.startText')} action={<LinkButton variant="onBlue" href="/companies">{t('browse')}</LinkButton>} />
          <Two>
            <Card title={t('home.howTitle')}><ul className="divide-y divide-line"><li className="pb-3">{t('home.howApply')}</li><li className="pt-3">{t('home.howRequest')}</li></ul></Card>
            <Card title={t('home.missingTitle')}><p>{t('home.missingText')}</p><div><LinkButton variant="secondary" href={MISSING_COMPANY}>{t('home.missingAction')}</LinkButton></div></Card>
          </Two>
        </>
      );
    }}</Query>
  );
}

function BeforeStart({ p }: { p: PlacementSummary }) {
  const { t } = useTranslation('student');
  const q = useApi(api.placements.get, { params: { id: p.id } });
  const company = localName(p.company);
  return (
    <Query q={q}>{(d) => {
      const returned = d.actions.includes('resubmit');
      const key = d.status === 'approved_awaiting_start' ? 'ready' : d.status === 'pending_university_approval' ? 'wait' : 'requested';
      const k = returned ? 'returned' : key;
      return (
        <>
          <NextStep label={t(returned ? 'nextStep' : 'nothing')} title={t(`home.${k}Title`, { date: fmtDate(d.plannedStart) })} text={t(`home.${k}Text`, { company })}
            action={<LinkButton variant="onBlue" href="/training">{t(returned ? 'home.openRequest' : 'seeProgress')}</LinkButton>} />
          <Waiting done={d.conditions.filter((c) => c.done).length} />
        </>
      );
    }}</Query>
  );
}

function Training({ p }: { p: PlacementSummary }) {
  const { t } = useTranslation('student');
  const q = useApi(api.documents.list, { query: { placementId: p.id } });
  const ended = p.status === 'completed' || p.status === 'failed';
  return (
    <Query q={q}>{(docs) => (
      <>
        <TrainingStep p={p} docs={docs} />
        <Two>
          <HoursCard hours={p.hours} status={p.status === 'in_progress' ? <Status tone="success">{t('active')}</Status> : <PlacementStatusLabel status={p.status} />} />
          {ended ? <DocumentsCount docs={docs} /> : <ComingUp docs={docs} />}
        </Two>
      </>
    )}</Query>
  );
}

function TrainingStep({ p, docs }: { p: PlacementSummary; docs: DocumentRow[] }) {
  const { t } = useTranslation('student');
  const next = toSend(docs)[0];
  const finishing = p.status === 'pending_final_requirements';
  const plain = (k: string, href: string, action: string) => <NextStep label={t('nothing')} title={t(`home.${k}Title`)} text={t(`home.${k}Text`)} action={<LinkButton variant="onBlue" href={href}>{t(action)}</LinkButton>} />;
  if (p.status === 'completed') return plain('done', '/training?tab=history', 'openHistory');
  if (p.status === 'failed') return plain('failed', '/training?tab=history', 'openHistory');
  if (p.status === 'suspended') return plain('suspended', '/training', 'openTraining');
  if (p.status === 'ready_for_university_approval') return plain('closing', '/training', 'openTraining');
  if (!next) return plain(finishing ? 'finishWait' : 'onTrack', '/training', 'openTraining');
  const update = next.state === 'revision_requested';
  const text = update ? t('home.updateText') : finishing ? t('home.finishSendText') : next.dueDate ? t('home.sendText', { date: fmtDate(next.dueDate) }) : t('home.sendTextNoDue');
  return <NextStep label={t('nextStep')} title={t(update ? 'home.updateTitle' : 'home.sendTitle', { title: next.title })} text={text} action={<LinkButton variant="onBlue" href={`/documents/${next.id}`}>{t('home.openDocument')}</LinkButton>} />;
}

function ComingUp({ docs }: { docs: DocumentRow[] }) {
  const { t } = useTranslation('student');
  const due = useDue();
  const rows = byDue(docs.filter((d) => d.canSubmit && (d.state === 'not_submitted' || d.state === 'revision_requested'))).slice(0, 3);
  return (
    <Card title={t('comingUp')}>
      {rows.length ? (
        <ul className="divide-y divide-line">
          {rows.map((d) => (
            <li key={d.id} className="flex items-center justify-between gap-3 py-2.5">
              <Link href={`/documents/${d.id}`} className="min-w-0 hover:text-calypso"><span dir="auto" className="block font-medium break-words">{d.title}</span><span className="block text-sm text-calypso">{due(d.dueDate)}</span></Link>
              {d.overdue ? <Status tone="error">{t('core:documentState.overdue')}</Status> : <DocumentStateLabel state={d.state} />}
            </li>
          ))}
        </ul>
      ) : <p>{t('nothingComing')}</p>}
      <div><TextLink href="/documents">{t('allDocuments')}</TextLink></div>
    </Card>
  );
}

export function DocumentsCount({ docs }: { docs: DocumentRow[] }) {
  const { t } = useTranslation('student');
  const counted = docs.filter((d) => d.state !== 'waived');
  const n = (f: (d: DocumentRow) => boolean) => counted.filter(f).length;
  const approved = n((d) => d.state === 'approved'), change = n((d) => d.state === 'revision_requested'), late = n((d) => d.overdue);
  const note = [change && t('needsChange', { count: change }), late && t('overdue', { count: late })].filter(Boolean).join(' · ');
  return (
    <Card title={t('documents')}>
      <p><span className="font-heading text-[34px] leading-tight font-semibold">{approved}</span> {t('ofApproved', { count: counted.length })}</p>
      <Progress value={approved} max={counted.length} text={note} />
    </Card>
  );
}
