import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';
import { api, fileUrl, type ConversationRow } from '@workspace/contracts';
import { usePageMeta } from '@/components/shell/meta';
import { Alert, Avatar, Badge, Button, ChoiceCard, Dialog, EmptyState, Query, SearchInput, cx } from '@/components/m/ui';
import { useAction, useApi } from '@/lib/api';
import { fmtDay, fmtTime, IconTile, isToday, useErrorText, useIsPhone } from './common';
import { Composer, Thread } from './conversation';

const POLL = { refetchInterval: 15_000 };
const FILES = '.pdf,.doc,.docx,.png,.jpg,.jpeg';

function NewMessage({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const [, navigate] = useLocation();
  const q = useApi(api.messages.contacts, {}, { enabled: open });
  const [userId, setUserId] = useState('');
  const [search, setSearch] = useState('');
  const start = useAction(api.messages.start);
  const go = () => start.mutate({ body: { userId } }, { onSuccess: (r) => { onClose(); if (r.id) navigate(`/messages/${r.id}`); } });
  const found = q.data?.filter((c) => `${c.name} ${c.detail}`.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <Dialog open={open} onClose={onClose} title={t('msg.new')} footer={!!q.data?.length && <><Button disabled={!userId} busy={start.isPending} onClick={go}>{t('msg.openConversation')}</Button><Button variant="secondary" onClick={onClose}>{t('core:cancel')}</Button></>}>
      <Query q={q}>
        {(contacts) => !contacts.length ? <p>{t('msg.noContacts')}</p> : (
          <>
            <p>{t('msg.newText')}</p>
            {contacts.length > 6 && <SearchInput label={t('core:search')} value={search} onChange={setSearch} />}
            <div className="flex max-h-[45dvh] flex-col gap-2.5 overflow-y-auto p-0.5">{found?.map((c) => <ChoiceCard key={c.userId} name="contact" title={c.name} detail={c.detail} selected={userId === c.userId} onSelect={() => setUserId(c.userId)} />)}</div>
            {!found?.length && <p>{t('msg.noMatch')}</p>}
          </>
        )}
      </Query>
      {start.error && <Alert tone="error">{errorText(start.error)}</Alert>}
    </Dialog>
  );
}

function ListRow({ c, active }: { c: ConversationRow; active: boolean }) {
  const { t } = useTranslation('shared');
  const group = c.type === 'training_group';
  return (
    <Link href={`/messages/${c.id}`} aria-current={active ? 'page' : undefined} className={cx('flex items-center gap-3 rounded-xl px-3 py-2.5', active ? 'bg-info-bg' : 'hover:bg-mist')}>
      {group ? <IconTile icon="users" /> : <Avatar name={c.title} size={44} />}
      <span className="min-w-0 grow">
        <span className="flex items-baseline justify-between gap-2"><span dir="auto" className="truncate font-medium">{group ? t('msg.group') : c.title}</span>{c.lastAt && <span className="shrink-0 text-sm text-calypso">{isToday(c.lastAt) ? fmtTime(c.lastAt) : fmtDay(c.lastAt)}</span>}</span>
        {group && <span dir="auto" className="block truncate text-sm text-calypso">{c.title}</span>}
        <span className="flex items-center justify-between gap-2 text-sm"><span dir="auto" className={cx('truncate', c.unread > 0 && 'font-medium')}>{c.last ?? (c.lastAt ? t('msg.file') : '')}</span><Badge n={c.unread} /></span>
      </span>
    </Link>
  );
}

function Conversation({ id }: { id: string }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const qc = useQueryClient();
  const isPhone = useIsPhone();
  const setMeta = usePageMeta();
  const q = useApi(api.messages.get, { params: { id } }, POLL);
  const send = useAction(api.messages.send);
  const title = q.data ? (q.data.type === 'training_group' ? t('msg.group') : q.data.title) : t('core:nav.messages');
  useEffect(() => { setMeta({ title, back: isPhone ? '/messages' : undefined }); document.title = `${title} · Masar`; }, [title, isPhone, setMeta]);
  // Opening a conversation marks it as read on the server, so the counters are out of date.
  const last = q.data?.messages.at(-1)?.id;
  useEffect(() => { if (q.data) { void qc.invalidateQueries({ queryKey: [api.messages.list.path] }); void qc.invalidateQueries({ queryKey: ['me'] }); } }, [qc, id, last, !!q.data]);
  if (!q.data || q.error?.status) return <div className="w-full p-5"><Query q={q}>{() => null}</Query></div>;
  const c = q.data;
  return (
    <>
      <div className="shrink-0 border-b border-line bg-white px-4 py-2.5 lg:px-7 lg:py-3">
        <h2 dir="auto" className="hidden text-lg lg:block">{title}</h2>
        <p dir="auto" className="text-sm text-calypso">{c.type === 'training_group' ? `${c.title} — ${c.members.join(', ')}` : c.members.join(', ')}</p>
      </div>
      <Thread entries={c.messages.map((m) => ({ ...m, author: m.sender }))} fileUrl={fileUrl.messageAttachment} empty={c.readOnly ? undefined : t('msg.first')} />
      {c.readOnly ? <div className="shrink-0 border-t border-line bg-white p-4 lg:px-7"><Alert tone="info">{t('msg.readOnly')}</Alert></div>
        : <Composer key={id} accept={FILES} busy={send.isPending} error={send.error ? `${t('msg.notSent')} ${errorText(send.error)}` : undefined} onSend={(body, files, done) => send.mutate({ params: { id }, body: { body: body || undefined }, files: { files } }, { onSuccess: done })} />}
    </>
  );
}

/** Desktop: list and thread side by side. Phone: two pages. */
export function Messages({ id }: { id?: string }) {
  const { t } = useTranslation('shared');
  const isPhone = useIsPhone();
  const setMeta = usePageMeta();
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState(false);
  const q = useApi(api.messages.list, {}, POLL);
  const title = t('core:nav.messages');
  const active = id ?? (isPhone ? undefined : q.data?.[0]?.id);
  useEffect(() => { if (!active) { setMeta({ title }); document.title = `${title} · Masar`; } }, [active, title, setMeta]);
  const shown = q.data?.filter((c) => `${c.title} ${c.type === 'training_group' ? t('msg.group') : ''} ${c.last ?? ''}`.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <div className={cx('-mx-5 -mt-5 flex bg-white lg:-mx-8 lg:-mb-4 lg:h-[calc(100dvh-68px)]', id && '-mb-7 h-[calc(100dvh-64px)]')}>
      <div className={cx('w-full flex-col gap-3 px-5 py-4 lg:flex lg:w-[330px] lg:shrink-0 lg:overflow-y-auto lg:border-e lg:border-line lg:px-4', id ? 'hidden' : 'flex')}>
        <h1 className="hidden text-2xl lg:block">{title}</h1>
        <Button variant="secondary" icon="plus" block onClick={() => setCreating(true)}>{t('msg.new')}</Button>
        <Query q={q}>
          {(all) => !all.length ? <EmptyState title={t('msg.emptyTitle')} text={t('msg.emptyText')} /> : (
            <>
              <div><SearchInput label={t('msg.search')} value={search} onChange={setSearch} /></div>
              <nav aria-label={title} className="flex flex-col gap-1">{shown?.map((c) => <ListRow key={c.id} c={c} active={c.id === active} />)}</nav>
              {!shown?.length && <p className="text-calypso">{t('msg.noMatch')}. {t('msg.noMatchText')}</p>}
            </>
          )}
        </Query>
      </div>
      <section className={cx('min-w-0 grow flex-col lg:flex lg:bg-mist', id ? 'flex' : 'hidden')}>{active && <Conversation key={active} id={active} />}</section>
      {creating && <NewMessage open onClose={() => setCreating(false)} />}
    </div>
  );
}
