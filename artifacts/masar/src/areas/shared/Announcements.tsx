import { useEffect, useState } from 'react';
import { Link, Redirect, useLocation, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';
import { api, type AnnouncementDetail, type AnnouncementOptions, type AnnouncementRow } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { toast } from '@/components/m/toast';
import { Alert, Button, Card, Checkbox, ConfirmDialog, Details, EmptyState, Input, LinkButton, Query, Select, Status, Table, Tabs, TextArea, TextLink } from '@/components/m/ui';
import { useAction, useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { useSession } from '@/lib/session';
import { IconTile, useErrorText } from './common';

/** Everyone in a university or company can publish to the people in their scope. Students only read. */
const useIsAuthor = () => /^(university|company)_/.test(useSession().context?.role ?? '');
const TABS = ['received', 'published', 'drafts', 'archived'] as const;
type Tab = (typeof TABS)[number];
const STATUS = { published: 'published', drafts: 'draft', archived: 'archived' } as const;

function Inbox() {
  const { t } = useTranslation('shared');
  const { me, context } = useSession();
  const q = useApi(api.announcements.inbox);
  const [filter, setFilter] = useState<'all' | 'university' | 'companies'>('all');
  const university = me?.student?.university.id;
  return (
    <Query q={q}>
      {(all) => {
        const shown = all.filter((a) => filter === 'all' || (a.from.id === university) === (filter === 'university'));
        return (
          <>
            {context?.role === 'student' && all.length > 0 && <Tabs<typeof filter> value={filter} onChange={setFilter} items={(['all', 'university', 'companies'] as const).map((value) => ({ value, label: t(`ann.${value}`) }))} />}
            {!shown.length ? <EmptyState title={t('ann.emptyTitle')} text={t('ann.emptyText')} /> : (
              <ul className="flex flex-col gap-3">
                {shown.map((a) => (
                  <li key={a.id}>
                    <Link href={`/announcements/${a.id}`} className="flex items-start gap-4 rounded-2xl border border-line bg-white px-4 py-4 hover:border-calypso lg:px-5">
                      <IconTile icon={university && a.from.id === university ? 'university' : 'organization'} tone={a.read ? 'info' : 'brand'} size={48} />
                      <span className="min-w-0 grow">
                        <span className="flex flex-wrap items-start justify-between gap-2"><strong dir="auto" className="min-w-0 font-heading text-lg leading-normal font-semibold break-words">{a.title}</strong>{!a.read && <Status tone="info">{t('ann.isNew')}</Status>}</span>
                        <span dir="auto" className="line-clamp-2">{a.body}</span>
                        <span className="block text-sm text-calypso">{t('ann.byLine', { name: localName(a.from), date: fmtDate(a.publishedAt) })}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        );
      }}
    </Query>
  );
}

function Authored({ rows, tab }: { rows: AnnouncementRow[]; tab: Exclude<Tab, 'received'> }) {
  const { t } = useTranslation('shared');
  const drafts = tab === 'drafts';
  const href = (r: AnnouncementRow) => `/announcements/${r.id}${drafts ? '/edit' : ''}`;
  const empty = drafts ? <EmptyState title={t('ann.emptyDrafts')} text={t('ann.emptyDraftsText')} /> : tab === 'archived' ? <EmptyState title={t('ann.emptyArchived')} text={t('ann.emptyArchivedText')} /> : <EmptyState title={t('ann.emptyTitle')} text={t('ann.emptyOwn')} />;
  return (
    <>
      {drafts && <p>{t('ann.draftsNote')}</p>}
      <Table rows={rows.filter((r) => r.status === STATUS[tab])} rowKey={(r) => r.id} empty={empty}
        columns={[
          { head: t('ann.title'), cell: (r) => <Link href={href(r)} dir="auto" className="break-words hover:underline">{r.title}</Link> },
          { head: t('ann.postedBy'), cell: (r) => <bdi>{r.author}</bdi> },
          ...(drafts ? [] : [{ head: t('ann.date'), cell: (r: AnnouncementRow) => fmtDate(r.publishedAt) }, { head: t('ann.readBy'), cell: (r: AnnouncementRow) => t('ann.of', { read: r.readCount, total: r.recipients }) }]),
        ]}
        status={drafts ? { head: t('ann.status'), cell: () => <Status tone="warning">{t('ann.draft')}</Status> } : undefined}
        action={(r) => <TextLink href={href(r)} label={`${t(drafts ? 'ann.edit' : 'core:open')} ${r.title}`}>{t(drafts ? 'ann.edit' : 'core:open')}</TextLink>} />
    </>
  );
}

export function Announcements() {
  const { t } = useTranslation('shared');
  const author = useIsAuthor();
  const [, navigate] = useLocation();
  const asked = new URLSearchParams(useSearch()).get('tab') as Tab | null;
  const tab = author && asked && TABS.includes(asked) ? asked : 'received';
  const q = useApi(api.announcements.authored, {}, { enabled: author });
  const drafts = q.data?.filter((a) => a.status === 'draft').length;
  return (
    <Page title={t('core:nav.announcements')}
      tabs={author && <Tabs<Tab> value={tab} onChange={(v) => navigate(`/announcements${v === 'received' ? '' : `?tab=${v}`}`, { replace: true })} items={TABS.map((value) => ({ value, label: t(`ann.${value}`), count: value === 'drafts' ? drafts : undefined }))} />}
      actions={author && <LinkButton href="/announcements/new" icon="plus">{t('ann.new')}</LinkButton>}>
      {tab === 'received' ? <Inbox /> : <Query q={q}>{(rows) => <Authored rows={rows} tab={tab} />}</Query>}
    </Page>
  );
}

function OwnAnnouncement({ a }: { a: AnnouncementDetail }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const [, navigate] = useLocation();
  const [asking, setAsking] = useState(false);
  const [all, setAll] = useState(false);
  const archive = useAction(api.announcements.archive);
  const unread = a.readers.filter((r) => !r.readAt);
  const rows: [string, React.ReactNode][] = [[t('ann.postedBy'), <bdi>{a.author}</bdi>]];
  if (a.publishedAt) rows.unshift([t('ann.date'), fmtDate(a.publishedAt)]);
  if (a.majors.length) rows.push([t('ann.majors'), <bdi>{a.majors.join(', ')}</bdi>]);
  if (a.goodToHave) rows.push([t('ann.goodToHave'), <span dir="auto">{a.goodToHave}</span>]);
  if (a.opportunity) rows.push([t('ann.place'), <bdi>{a.opportunity.title}</bdi>]);
  return (
    <>
      <Columns
        main={
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-2"><h2 dir="auto" className="min-w-0 text-xl break-words">{a.title}</h2><Status tone={a.status === 'published' ? 'success' : a.status === 'draft' ? 'warning' : 'neutral'}>{t(`ann.${a.status}`)}</Status></div>
            <p dir="auto" className="break-words whitespace-pre-wrap">{a.body}</p>
            <Details rows={rows} />
            {a.status === 'archived' ? <p className="text-calypso">{t('ann.readOnly')}</p> : (
              <div className="flex flex-col gap-3 lg:flex-row">{a.status === 'draft' && <LinkButton href={`/announcements/${a.id}/edit`} variant="secondary">{t('ann.edit')}</LinkButton>}<Button variant="secondary" icon="archive" onClick={() => setAsking(true)}>{t('ann.archive')}</Button></div>
            )}
          </Card>
        }
        side={a.status !== 'draft' && (
          <Card title={t('ann.readTitle', { read: a.readCount, total: a.recipients })}>
            <div role="progressbar" aria-label={t('ann.readBy')} aria-valuemin={0} aria-valuenow={a.readCount} aria-valuemax={a.recipients} className="h-2.5 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-calypso" style={{ width: `${a.recipients ? (a.readCount / a.recipients) * 100 : 0}%` }} /></div>
            {unread.length > 0 && <><h3 className="font-sans font-medium">{t('ann.notRead', { n: unread.length })}</h3><ul className="max-h-[420px] divide-y divide-line overflow-y-auto">{(all ? unread : unread.slice(0, 5)).map((r, i) => <li key={`${r.name}${i}`} dir="auto" className="py-2.5">{r.name}</li>)}</ul></>}
            {!all && unread.length > 5 && <Button variant="text" compact className="self-start px-0! underline underline-offset-4" onClick={() => setAll(true)}>{t('ann.seeAll')}</Button>}
          </Card>
        )} />
      <ConfirmDialog open={asking} onClose={() => setAsking(false)} title={t('ann.archiveTitle')} text={t('ann.archiveText')} confirm={t('ann.archive')} busy={archive.isPending} error={errorText(archive.error)}
        onConfirm={() => archive.mutate({ params: { id: a.id } }, { onSuccess: () => { toast(t('ann.archivedToast')); navigate('/announcements?tab=archived'); } })} />
    </>
  );
}

function ReceivedAnnouncement({ a }: { a: AnnouncementDetail }) {
  const { t } = useTranslation('shared');
  const student = useSession().context?.role === 'student';
  const rows: [string, React.ReactNode][] = [];
  if (a.majors.length) rows.push([t('ann.majors'), <bdi>{a.majors.join(', ')}</bdi>]);
  if (a.goodToHave) rows.push([t('ann.goodToHave'), <span dir="auto">{a.goodToHave}</span>]);
  if (a.opportunity) rows.push([t('ann.place'), <bdi>{a.opportunity.title}</bdi>]);
  return (
    <Columns
      main={
        <Card>
          <h2 dir="auto" className="text-xl break-words">{a.title}</h2>
          <div className="flex items-center gap-3"><IconTile icon="organization" /><span><span className="block font-medium">{localName(a.from)}</span><span className="text-sm text-calypso"><bdi>{a.author}</bdi> · {t('ann.posted', { date: fmtDate(a.publishedAt) })}</span></span></div>
          <p dir="auto" className="break-words whitespace-pre-wrap">{a.body}</p>
          {rows.length > 0 && <><h3 className="text-lg">{t(a.opportunity ? 'ann.lookingFor' : 'ann.sendTo')}</h3><Details rows={rows} /></>}
        </Card>
      }
      side={a.opportunity && student
        ? <Card title={t('ann.apply')}><LinkButton block href={`/places/${a.opportunity.id}`}>{t('ann.seePlace')}</LinkButton><LinkButton block variant="secondary" href={`/companies/${a.from.id}`}>{t('ann.seeCompany')}</LinkButton></Card>
        : <Card title={t('ann.question')}><p>{t('ann.questionText')}</p><LinkButton block variant="secondary" icon="messages" href="/messages">{t('ann.sendMessage')}</LinkButton></Card>} />
  );
}

export function Announcement({ id }: { id: string }) {
  const { t } = useTranslation('shared');
  const qc = useQueryClient();
  const q = useApi(api.announcements.get, { params: { id } });
  const loaded = !!q.data;
  // Opening it marks it as read on the server.
  useEffect(() => { if (loaded) void qc.invalidateQueries({ queryKey: [api.announcements.inbox.path], exact: false }); }, [qc, loaded, id]);
  const back = q.data?.mine ? `/announcements?tab=${q.data.status === 'draft' ? 'drafts' : q.data.status}` : '/announcements';
  return <Page title={t('ann.one')} back={back}><Query q={q}>{(a) => (a.mine ? <OwnAnnouncement a={a} /> : <ReceivedAnnouncement a={a} />)}</Query></Page>;
}

function AnnouncementForm({ options, draft }: { options: AnnouncementOptions; draft?: AnnouncementDetail }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const { context } = useSession();
  const [, navigate] = useLocation();
  const [v, setV] = useState({ title: draft?.title ?? '', body: draft?.body ?? '', opportunityId: draft?.opportunity?.id ?? '', majors: draft?.majors ?? [], goodToHave: draft?.goodToHave ?? '' });
  const [tried, setTried] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const create = useAction(api.announcements.create);
  const update = useAction(api.announcements.update);
  const save = draft ? update : create;
  const company = options.audience === 'company_students';
  const targeted = company || options.audience === 'organization';
  const audience = !targeted ? options.audience : v.majors.length && v.opportunityId ? 'both' : v.majors.length ? 'majors' : v.opportunityId ? 'place' : options.audience;
  const submit = (publish: boolean) => {
    setTried(true);
    if (!v.title.trim() || !v.body.trim()) return;
    setPublishing(publish);
    const body = { title: v.title.trim(), body: v.body.trim(), publish, opportunityId: v.opportunityId || null, majors: v.majors, goodToHave: v.goodToHave.trim() || undefined };
    save.mutate({ params: draft && { id: draft.id }, body }, {
      onSuccess: (r) => {
        toast(t(publish ? 'ann.publishedToast' : 'ann.savedToast'));
        navigate(publish && (r.id ?? draft?.id) ? `/announcements/${r.id ?? draft?.id}` : '/announcements?tab=drafts');
      },
    });
  };
  // A place or major of a saved draft may have left the lists since.
  const majors = [...new Set([...options.majors, ...v.majors])];
  const places = draft?.opportunity && !options.opportunities.some((o) => o.id === draft.opportunity!.id) ? [draft.opportunity, ...options.opportunities] : options.opportunities;
  return (
    <Columns
      main={
        <Card>
          <form noValidate onSubmit={(e) => { e.preventDefault(); submit(true); }} className="flex flex-col gap-[18px]">
            {company && places.length > 0 && <Select label={t('ann.place')} optional hint={v.opportunityId ? t('ann.placeHint') : undefined} value={v.opportunityId} onChange={(e) => setV({ ...v, opportunityId: e.target.value })}><option value="">{t('ann.noPlace')}</option>{places.map((o) => <option key={o.id} value={o.id}>{o.title}</option>)}</Select>}
            <div className="flex flex-col gap-1"><span className="font-medium">{t('ann.sendTo')}</span><p className="rounded-[10px] border border-line bg-mist px-3.5 py-2.5" aria-live="polite">{t(`ann.audience.${audience}`)}</p></div>
            {targeted && majors.length > 0 && (
              <fieldset className="flex flex-col gap-1">
                <legend className="mb-1 font-medium">{t(company ? 'ann.majorsFor' : 'ann.majors')} <span className="font-normal text-calypso">({t('core:optional')})</span></legend>
                <div className="grid max-h-56 gap-x-4 overflow-y-auto rounded-[10px] border border-waikawa px-3.5 py-1 lg:grid-cols-2">{majors.map((m) => <Checkbox key={m} label={<bdi>{m}</bdi>} checked={v.majors.includes(m)} disabled={!v.majors.includes(m) && v.majors.length >= 30} onChange={(e) => setV({ ...v, majors: e.target.checked ? [...v.majors, m] : v.majors.filter((x) => x !== m) })} />)}</div>
                <p className="text-sm text-calypso">{t(company ? 'ann.majorsCompany' : 'ann.majorsHint')}</p>
              </fieldset>
            )}
            <Input label={t('ann.title')} maxLength={200} error={tried && !v.title.trim() ? t('ann.needTitle') : undefined} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} />
            {company && <Input label={t('ann.goodToHave')} optional maxLength={500} value={v.goodToHave} onChange={(e) => setV({ ...v, goodToHave: e.target.value })} />}
            <TextArea label={t('ann.message')} rows={6} maxLength={5000} error={tried && !v.body.trim() ? t('ann.needMessage') : undefined} value={v.body} onChange={(e) => setV({ ...v, body: e.target.value })} />
            {save.error && <Alert tone="error">{errorText(save.error)}</Alert>}
            <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" disabled={save.isPending} busy={save.isPending && publishing}>{t('ann.publish')}</Button><Button variant="secondary" disabled={save.isPending} busy={save.isPending && !publishing} onClick={() => submit(false)}>{t('ann.saveDraft')}</Button></div>
          </form>
        </Card>
      }
      side={
        <>
          {company && v.opportunityId && (
            <Card title={t('ann.preview')}>
              <div className="flex flex-col gap-2 rounded-xl border border-line p-4"><h3 dir="auto" className="break-words">{v.title || t('ann.previewTitle')}</h3><Status tone="info">{t('ann.accepting')}</Status><p className="text-sm text-calypso">{localName(context?.organization)}</p><p dir="auto" className="break-words whitespace-pre-wrap">{v.body || t('ann.previewText')}</p></div>
            </Card>
          )}
          <Card title={t('ann.next')}><p>{t('ann.nextText')}</p><p>{t('ann.nextText2')}</p></Card>
        </>
      } />
  );
}

export function EditAnnouncement({ id }: { id?: string }) {
  const { t } = useTranslation('shared');
  const author = useIsAuthor();
  const options = useApi(api.announcements.options, {}, { enabled: author });
  const draft = useApi(api.announcements.get, { params: { id: id ?? '' } }, { enabled: author && !!id });
  if (!author) return <Redirect to="/announcements" />;
  return (
    <Page title={t(id ? 'ann.editTitle' : 'ann.new')} back={id ? '/announcements?tab=drafts' : '/announcements'}>
      <Query q={options}>
        {(o) => !id ? <AnnouncementForm options={o} /> : <Query q={draft}>{(a) => (a.mine && a.status === 'draft' ? <AnnouncementForm key={a.id} options={o} draft={a} /> : <Redirect to={`/announcements/${a.id}`} />)}</Query>}
      </Query>
    </Page>
  );
}
