import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, fileUrl, type ApplicationDetail } from '@workspace/contracts';
import { Button, Card, ConfirmDialog, Details, EmptyState, FileLink, LinkButton, Query, Quote, Status, Table, TextLink } from '@/components/m/ui';
import { Columns, Page } from '@/components/m/Page';
import { Mark } from '@/components/m/Brand';
import { toast } from '@/components/m/toast';
import { downloadHref, useAction, useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { ApplicationStatusLabel, OrgHead, RowLink, Steps, hasStarted, isCommitted, useErrorText, usePlacements } from './common';

export function ApplicationsList() {
  const { t } = useTranslation('student');
  const q = useApi(api.applications.list);
  return (
    <Query q={q}>{(rows) => (
      <>
        {rows.length > 0 && <p>{t('app.hint')}</p>}
        <Table rows={[...rows].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))} rowKey={(a) => a.id} empty={<EmptyState title={t('app.emptyTitle')} text={t('app.emptyText')} action={<LinkButton href="/companies">{t('browse')}</LinkButton>} />}
          columns={[
            { head: t('app.company'), cell: (a) => localName(a.company) },
            { head: t('app.place'), cell: (a) => <span dir="auto">{a.opportunity.title}</span> },
            { head: t('app.sent'), cell: (a) => fmtDate(a.submittedAt) },
          ]}
          status={{ head: t('app.status'), cell: (a) => <ApplicationStatusLabel status={a.status} /> }}
          action={(a) => <TextLink href={`/applications/${a.id}`} label={`${t('view')}: ${localName(a.company)}, ${a.opportunity.title}`}>{t('view')}</TextLink>} />
      </>
    )}</Query>
  );
}

export function ApplicationPage() {
  const { t } = useTranslation('student');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.applications.get, { params: { id: id! } });
  return (
    <Page title={t('app.title')} back="/companies?tab=applications">
      <Query q={q}>{(a) => (a.status === 'rejected' ? <NotSelected a={a} /> : a.status === 'accepted' || a.status === 'committed' ? <Accepted a={a} /> : <InReview a={a} />)}</Query>
    </Page>
  );
}

const Head = ({ a }: { a: ApplicationDetail }) => <OrgHead name={localName(a.company)} detail={<span dir="auto">{a.opportunity.title}</span>}><ApplicationStatusLabel status={a.status} /></OrgHead>;

function Sent({ a }: { a: ApplicationDetail }) {
  const { t } = useTranslation('student');
  if (!a.documents.length && !a.coverNote) return null;
  return (
    <Card title={t('app.documentsSent')}>
      {a.documents.length ? <ul className="flex flex-col gap-3">{a.documents.map((d) => <li key={d.id} className="flex flex-col gap-1"><span dir="auto" className="text-sm text-calypso">{d.requirement}</span><FileLink href={downloadHref(fileUrl.applicationDocument(d.id))} name={d.name} size={d.size} /></li>)}</ul> : <p>{t('app.files', { count: 0 })}</p>}
      {a.coverNote && <Quote label={t('app.yourMessage')}>{a.coverNote}</Quote>}
    </Card>
  );
}

function InReview({ a }: { a: ApplicationDetail }) {
  const { t } = useTranslation('student');
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const withdraw = useAction(api.applications.withdraw);
  const error = useErrorText();
  const live = a.status !== 'withdrawn';
  return (
    <Columns
      main={
        <Card>
          <Head a={a} />
          <p>{t(`app.${a.status}Text`)}</p>
          <Details rows={[[t('app.sent'), fmtDate(a.submittedAt)], [t('app.documents'), t('app.files', { count: a.documents.length })]]} />
          {live && <div><Button variant="text" compact className="-mx-4" onClick={() => { withdraw.reset(); setOpen(true); }}>{t('app.withdraw')}</Button></div>}
          <ConfirmDialog open={open} onClose={() => setOpen(false)} title={t('app.withdrawTitle')} text={t('app.withdrawText', { company: localName(a.company) })} confirm={t('app.withdraw')} cancel={t('app.keep')} busy={withdraw.isPending} error={error(withdraw.error)}
            onConfirm={() => withdraw.mutate({ params: { id: a.id } }, { onSuccess: () => { setOpen(false); toast(t('app.withdrawn')); navigate('/companies?tab=applications'); } })} />
        </Card>
      }
      side={<Sent a={a} />} />
  );
}

function Accepted({ a }: { a: ApplicationDetail }) {
  const { t } = useTranslation('student');
  const q = usePlacements();
  const done = <Status tone="success">{t('app.done')}</Status>;
  return (
    <>
      <Head a={a} />
      <Query q={q}>{(list) => {
        const p = list.find((x) => x.id === a.placementId);
        const approved = a.status === 'committed' || (!!p && (isCommitted(p) || hasStarted(p)));
        const waiting = !approved && (!p || p.status.startsWith('pending_'));
        const last = approved ? done : waiting ? <Status tone="warning">{t('app.waiting')}</Status> : p?.status === 'rejected' ? <Status tone="error">{t('app.rejectedStep')}</Status> : <Status tone="neutral">{t('app.closedStep')}</Status>;
        return (
          <>
            <h2 className="text-xl">{t('app.acceptedTitle')}</h2>
            {(approved || waiting) && <p>{t(approved ? 'app.committedText' : 'app.acceptedText')}</p>}
            {a.decisionNote && <Quote label={t('app.companyMessage')}>{a.decisionNote}</Quote>}
            <Card><Steps steps={[
              { key: 'applied', done: true, title: t('app.applied'), detail: fmtDate(a.submittedAt), status: done },
              { key: 'company', done: true, title: t('app.companyAccepted'), status: done },
              { key: 'university', done: approved, title: t('app.universityApproves'), detail: t('app.auto'), status: last },
            ]} /></Card>
            <LinkButton block href={a.placementId ? `/training/${a.placementId}` : '/training'}>{t('seeProgress')}</LinkButton>
          </>
        );
      }}</Query>
      <Sent a={a} />
    </>
  );
}

function NotSelected({ a }: { a: ApplicationDetail }) {
  const { t } = useTranslation('student');
  const q = useApi(api.opportunities.list);
  const others = (q.data ?? []).filter((o) => o.id !== a.opportunity.id && o.status === 'published').slice(0, 2);
  return (
    <>
      <section className="flex flex-col items-center gap-3 rounded-2xl bg-citrine px-6 py-8 text-center"><Mark size={48} /><h2 className="text-xl">{t('app.thanks')}</h2><p className="max-w-[42rem]">{t('app.thanksText', { company: localName(a.company) })}</p></section>
      {a.decisionNote && <Quote label={t('app.companyMessage')}>{a.decisionNote}</Quote>}
      {others.length > 0 && <section><h2 className="text-lg">{t('app.others')}</h2><div className="divide-y divide-line">{others.map((o) => <RowLink key={o.id} href={`/places/${o.id}`} title={localName(o.company)} detail={<span dir="auto">{o.title}</span>} />)}</div></section>}
      <LinkButton block href="/companies">{t('app.explore')}</LinkButton>
      <Sent a={a} />
    </>
  );
}
