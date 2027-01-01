import { useState } from 'react';
import { Link, Redirect, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, fileUrl, type TicketCategory, type TicketDetail, type TicketStatus } from '@workspace/contracts';
import { Icon } from '@/components/m/Icon';
import { Columns, Page } from '@/components/m/Page';
import { toast } from '@/components/m/toast';
import { Alert, Button, Card, ConfirmDialog, Details, Dialog, EmptyState, Input, LinkButton, MessagePage, Query, Quote, Select, Status, Table, Tabs, TextArea, TextLink, type Tone } from '@/components/m/ui';
import { useAction, useApi } from '@/lib/api';
import { fmtDate, fmtDateTime } from '@/lib/format';
import { useSession } from '@/lib/session';
import { isEmail, useErrorText } from './common';
import { Composer, FileChips, FileInput, filesProblem, Thread, type Entry } from './conversation';

const CATEGORIES: TicketCategory[] = ['technical_issue', 'missing_company', 'missing_university', 'report_issue', 'other'];
const TONE: Record<TicketStatus, Tone> = { submitted: 'info', under_review: 'info', in_progress: 'warning', resolved: 'success', closed: 'neutral' };
const FILES = '.pdf,.png,.jpg,.jpeg';
const isDone = (s: TicketStatus) => s === 'resolved' || s === 'closed';
const useIsAdmin = () => useSession().context?.role === 'platform_administrator';

function TicketStatusLabel({ status }: { status: TicketStatus }) {
  const { t } = useTranslation('shared');
  return <Status tone={TONE[status]}>{t(`ticket.statuses.${status}`)}</Status>;
}

export function Tickets() {
  const { t } = useTranslation('shared');
  const admin = useIsAdmin();
  const q = useApi(api.support.list);
  const [tab, setTab] = useState<'open' | 'resolved'>('open');
  const [category, setCategory] = useState('');
  const add = <LinkButton href="/support/new" icon="plus">{t('ticket.new')}</LinkButton>;
  const open = q.data?.filter((x) => !isDone(x.status)).length;
  return (
    <Page title={t(admin ? 'core:nav.tickets' : 'core:nav.support')} actions={!admin && add}
      tabs={admin && <Tabs<'open' | 'resolved'> value={tab} onChange={setTab} items={[{ value: 'open', label: t('ticket.open'), count: open }, { value: 'resolved', label: t('ticket.resolvedTab') }]} />}>
      {admin ? <div className="lg:w-[260px]"><Select bare label={t('ticket.category')} value={category} onChange={(e) => setCategory(e.target.value)}><option value="">{t('ticket.allCategories')}</option>{CATEGORIES.map((c) => <option key={c} value={c}>{t(`ticket.categories.${c}`)}</option>)}</Select></div> : <p>{t('ticket.intro')}</p>}
      <Query q={q}>
        {(all) => (
          <Table rows={admin ? all.filter((x) => isDone(x.status) === (tab === 'resolved') && (!category || x.category === category)) : all} rowKey={(r) => r.id}
            empty={!admin ? <EmptyState title={t('ticket.emptyTitle')} text={t('ticket.emptyText')} action={add} /> : category || tab === 'resolved' ? <EmptyState title={t('ticket.noneHere')} text={t('ticket.noneHereText')} /> : <EmptyState title={t('ticket.noOpen')} text={t('ticket.noOpenText')} />}
            columns={[
              { head: t('ticket.subject'), cell: (r) => <Link href={`/support/${r.id}`} dir="auto" className="break-words hover:underline">{r.subject}</Link> },
              ...(admin ? [{ head: t('ticket.from'), cell: (r: { requester: string }) => <bdi>{r.requester}</bdi> }] : []),
              { head: t('ticket.category'), cell: (r) => t(`ticket.categories.${r.category}`) },
              { head: t('ticket.sent'), cell: (r) => fmtDate(r.createdAt) },
            ]}
            status={{ head: t('ticket.status'), cell: (r) => <TicketStatusLabel status={r.status} /> }}
            action={(r) => <TextLink href={`/support/${r.id}`} label={`${t('core:open')} ${r.subject}`}>{t('core:open')}</TextLink>} />
        )}
      </Query>
    </Page>
  );
}

export function NewTicket() {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const admin = useIsAdmin();
  const asked = new URLSearchParams(useSearch()).get('category') as TicketCategory | null;
  const [category, setCategory] = useState<TicketCategory>(asked && CATEGORIES.includes(asked) ? asked : 'technical_issue');
  const [v, setV] = useState({ subject: '', description: '', companyName: '', contactPerson: '', contactPhone: '', contactEmail: '', contactWebsite: '' });
  const [files, setFiles] = useState<File[]>([]);
  const [tried, setTried] = useState(false);
  const create = useAction(api.support.create);
  if (admin) return <Redirect to="/support" />;
  const missing = category === 'missing_company';
  if (create.isSuccess) {
    return (
      <Page title={t('core:nav.support')} back="/support">
        <MessagePage icon="check" tone="success" title={t('ticket.sentTitle')} actions={<>{create.data.id && <LinkButton href={`/support/${create.data.id}`}>{t('ticket.view')}</LinkButton>}<TextLink href="/support">{t('ticket.backToSupport')}</TextLink></>}><p>{t('ticket.sentText')}</p></MessagePage>
      </Page>
    );
  }
  const needed: (keyof typeof v)[] = missing ? ['companyName', 'contactPhone', 'contactEmail', 'description'] : ['subject', 'description'];
  const problem = (k: keyof typeof v) => (needed.includes(k) && !v[k].trim() ? t('core:required') : k === 'contactEmail' && missing && !isEmail(v[k]) ? t('ticket.emailInvalid') : undefined);
  const field = (k: keyof typeof v, max = 200) => ({ value: v[k], maxLength: max, error: tried ? problem(k) : undefined, onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });
  const fileProblem = filesProblem(files);
  const submit = () => {
    setTried(true);
    if (needed.some(problem) || fileProblem) return;
    const body = missing ? { ...v, category, subject: t('ticket.addCompany', { name: v.companyName.trim() }).slice(0, 200) } : { category, subject: v.subject, description: v.description };
    create.mutate({ body, files: { files } });
  };
  const about = <Select label={t('ticket.about')} value={category} onChange={(e) => setCategory(e.target.value as TicketCategory)}>{CATEGORIES.map((c) => <option key={c} value={c}>{t(`ticket.categories.${c}`)}</option>)}</Select>;
  return (
    <Page title={t(missing ? 'ticket.missingTitle' : 'ticket.newTitle')} back="/support">
      <Card className="max-w-[760px]">
        <form noValidate onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex flex-col gap-[18px]">
          <div className="grid items-start gap-[18px] lg:grid-cols-2 lg:gap-x-5">
            {about}
            {missing ? (
              <>
                <Input label={t('ticket.company')} {...field('companyName')} /><Input label={t('ticket.contact')} optional {...field('contactPerson')} />
                <Input label={t('ticket.phone')} type="tel" {...field('contactPhone', 40)} /><Input label={t('ticket.email')} type="email" {...field('contactEmail')} /><Input label={t('ticket.website')} type="url" optional {...field('contactWebsite')} />
              </>
            ) : <Input label={t('ticket.subject')} {...field('subject')} />}
          </div>
          <TextArea label={t(missing ? 'ticket.more' : 'ticket.what')} {...field('description', 5000)} />
          <div className="flex flex-col gap-2">
            <FileInput files={files} onChange={setFiles} accept={FILES} label={t('ticket.addFile')} className="flex min-h-14 items-center justify-center gap-3 rounded-2xl border-[1.5px] border-dashed border-waikawa bg-mist px-4 font-medium text-calypso"><Icon name="upload" />{t('ticket.addFile')}</FileInput>
            <p className={fileProblem ? 'text-sm text-danger' : 'text-sm text-calypso'}>{fileProblem ? t(`sharedErrors:${fileProblem}`) : t('ticket.filesHint')}</p>
            <FileChips files={files} onChange={setFiles} />
          </div>
          {missing && <Alert tone="info">{t('ticket.missingNote')}</Alert>}
          {create.error && <Alert tone="error">{errorText(create.error)}</Alert>}
          <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={create.isPending}>{t(missing ? 'ticket.sendRequest' : 'ticket.send')}</Button><LinkButton href="/support" variant="secondary">{t('core:cancel')}</LinkButton></div>
        </form>
      </Card>
    </Page>
  );
}

function AdminActions({ x }: { x: TicketDetail }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const [dialog, setDialog] = useState<null | 'resolve' | 'note' | 'outreach'>(null);
  const [answer, setAnswer] = useState('');
  const reply = useAction(api.support.reply);
  const status = useAction(api.support.setStatus);
  const outreach = useAction(api.support.outreach);
  const params = { id: x.id };
  const open = (d: typeof dialog) => { reply.reset(); status.reset(); outreach.reset(); setAnswer(''); setDialog(d); };
  const saved = () => { setDialog(null); toast(t('core:saved')); };
  const change = (s: TicketStatus) => status.mutate({ params, body: { status: s } }, { onSuccess: saved });
  // The answer is cleared once it is sent, so that a second try only sets the status.
  const resolve = () => (answer.trim() ? reply.mutate({ params, body: { body: answer.trim() } }, { onSuccess: () => { setAnswer(''); change('resolved'); } }) : change('resolved'));
  const link = `${window.location.origin}${import.meta.env.BASE_URL}register/organization`;
  const copy = () => navigator.clipboard.writeText(link).then(() => toast(t('ticket.copied')), () => toast(t('ticket.copyFailed')));
  const error = errorText(reply.error ?? status.error ?? outreach.error);
  return (
    <div className="flex flex-col gap-3">
      {!isDone(x.status) && <Button block onClick={() => open('resolve')}>{t('ticket.resolve')}</Button>}
      {x.category === 'missing_company' && !isDone(x.status) && <Button block variant="secondary" icon="mail" onClick={() => open('outreach')}>{t('ticket.invite')}</Button>}
      {x.status !== 'closed' && <Button block variant="secondary" icon="lock" onClick={() => open('note')}>{t('ticket.addNote')}</Button>}
      <Select label={t('ticket.setStatus')} value={x.status} disabled={status.isPending} onChange={(e) => { const s = e.target.value as TicketStatus; if (s === 'resolved') open('resolve'); else change(s); }}>
        {x.status === 'submitted' && <option value="submitted">{t('ticket.statuses.submitted')}</option>}
        {(['under_review', 'in_progress', 'resolved', 'closed'] as const).map((s) => <option key={s} value={s}>{t(`ticket.statuses.${s}`)}</option>)}
      </Select>
      {!dialog && error && <Alert tone="error">{error}</Alert>}
      <Dialog open={dialog === 'resolve'} onClose={() => setDialog(null)} title={t('ticket.resolveTitle')} footer={<><Button busy={reply.isPending || status.isPending} onClick={resolve}>{t('ticket.resolve')}</Button><Button variant="secondary" onClick={() => setDialog(null)}>{t('core:cancel')}</Button></>}>
        {x.status !== 'closed' && <TextArea label={t('ticket.lastAnswer')} hint={t('ticket.lastAnswerHint')} optional maxLength={5000} value={answer} onChange={(e) => setAnswer(e.target.value)} />}
        {error && <Alert tone="error">{error}</Alert>}
      </Dialog>
      <ConfirmDialog open={dialog === 'note'} onClose={() => setDialog(null)} title={t('ticket.addNote')} confirm={t('ticket.saveNote')} reasonLabel={t('ticket.noteTitle')} reasonHint={t('ticket.noteHint')} busy={reply.isPending} error={error} onConfirm={(body) => reply.mutate({ params, body: { body, internal: true } }, { onSuccess: saved })} />
      <ConfirmDialog open={dialog === 'outreach'} onClose={() => setDialog(null)} title={t('ticket.invite')} text={t('ticket.inviteText')} confirm={t('ticket.record')} reasonLabel={t('ticket.outreach')} busy={outreach.isPending} error={error} onConfirm={(notes) => outreach.mutate({ params, body: { notes } }, { onSuccess: saved })}>
        <div className="flex flex-col gap-2 rounded-xl border border-line bg-mist p-4"><span className="text-sm text-calypso">{t('ticket.link')}</span><bdi dir="ltr" className="font-medium break-all select-all">{link}</bdi><Button variant="secondary" compact onClick={() => void copy()} className="self-start">{t('ticket.copy')}</Button></div>
      </ConfirmDialog>
    </div>
  );
}

function TicketView({ x }: { x: TicketDetail }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const admin = useIsAdmin();
  const reply = useAction(api.support.reply);
  const closed = x.status === 'closed';
  const entries: Entry[] = [
    { id: x.id, mine: x.mine, author: x.requester, body: x.description, at: x.createdAt, attachments: x.attachments },
    ...x.messages.map((m) => ({ ...m, author: admin || m.mine ? m.author : t('ticket.team') })),
  ];
  const ltr = (v: string) => <bdi dir="ltr" className="break-all">{v}</bdi>;
  const rows: ([string, React.ReactNode] | false | null | '')[] = [
    admin && [t('ticket.from'), <bdi>{x.requester}</bdi>], [t('ticket.category'), t(`ticket.categories.${x.category}`)], [t('ticket.sent'), fmtDate(x.createdAt)],
    !!x.company?.name && [t('ticket.companyLabel'), <bdi>{x.company.name}</bdi>], !!x.company?.contactPerson && [t('ticket.contact'), <bdi>{x.company.contactPerson}</bdi>],
    !!x.company?.phone && [t('ticket.phone'), ltr(x.company.phone)], !!x.company?.email && [t('ticket.email'), ltr(x.company.email)], !!x.company?.website && [t('ticket.website'), ltr(x.company.website)],
    !!x.outreachRecordedAt && [t('ticket.outreachDone'), fmtDateTime(x.outreachRecordedAt)],
  ];
  return (
    <Columns
      main={
        <section className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white lg:h-[calc(100dvh-200px)] lg:min-h-[420px]">
          <Thread entries={entries} fileUrl={fileUrl.ticketAttachment} internalLabel={t('ticket.noteLabel')} />
          {closed ? <div className="flex flex-col items-start gap-3 border-t border-line p-4 lg:px-7"><Alert tone="info">{t(admin ? 'ticket.closedAdmin' : 'ticket.closedNote')}</Alert>{!admin && <LinkButton href="/support/new">{t('ticket.new')}</LinkButton>}</div>
            : <Composer accept={FILES} bodyRequired busy={reply.isPending} error={reply.error ? `${t('msg.notSent')} ${errorText(reply.error)}` : undefined} onSend={(body, files, done) => reply.mutate({ params: { id: x.id }, body: { body }, files: { files } }, { onSuccess: done })} />}
        </section>
      }
      side={
        <Card title={t('ticket.details')} action={<TicketStatusLabel status={x.status} />}>
          <Details rows={rows.filter((r): r is [string, React.ReactNode] => !!r)} />
          {admin && x.outreachNotes && <Quote label={t('ticket.outreach')}>{x.outreachNotes}</Quote>}
          {admin && <AdminActions x={x} />}
        </Card>
      } />
  );
}

export function Ticket({ id }: { id: string }) {
  const { t } = useTranslation('shared');
  const admin = useIsAdmin();
  const q = useApi(api.support.get, { params: { id } }, { refetchInterval: 15_000 });
  return <Page title={q.data?.subject ?? t(admin ? 'core:nav.tickets' : 'core:nav.support')} back="/support"><Query q={q}>{(x) => <TicketView x={x} />}</Query></Page>;
}
