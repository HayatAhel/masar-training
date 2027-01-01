import { useState } from 'react';
import { useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type Notification } from '@workspace/contracts';
import type { IconName } from '@/components/m/Icon';
import { Page } from '@/components/m/Page';
import { Button, EmptyState, Query, Tabs, cx, type Tone } from '@/components/m/ui';
import { useAction, useApi } from '@/lib/api';
import { fmtAgo, IconTile, isToday } from './common';

const LOOK: Record<string, [IconName, Tone]> = {
  approval: ['route', 'info'], returned: ['warning', 'warning'], rejected: ['close', 'error'], activated: ['route', 'success'], supervisor_assigned: ['user', 'info'],
  suspended: ['warning', 'warning'], resumed: ['route', 'success'], cancelled: ['close', 'error'], completed: ['check', 'success'], failed: ['close', 'error'],
  document_submitted: ['document', 'info'], document_review: ['document', 'info'], document_approved: ['document', 'success'], document_revision_requested: ['document', 'warning'],
  message: ['messages', 'info'], ticket: ['help', 'info'], application: ['list', 'info'], announcement: ['announcement', 'info'], invitation: ['mail', 'info'], extension: ['calendar', 'info'], registration: ['users', 'info'], requirements_missing: ['warning', 'warning'],
};
/** Names and titles the server may send along. Codes, statuses and ids are never shown. */
const DETAIL = ['title', 'subject', 'sender', 'name', 'student', 'supervisor', 'company', 'university', 'organization', 'reason'];

function Row({ n, onOpen }: { n: Notification; onOpen: () => void }) {
  const { t } = useTranslation('shared');
  const key = n.type === 'document_review' && (n.params.decision === 'approved' || n.params.decision === 'revision_requested') ? `document_${n.params.decision}` : n.type in LOOK ? n.type : 'other';
  const [icon, tone] = LOOK[key] ?? ['bell', 'info'];
  const detail = [...new Set(DETAIL.map((k) => n.params[k]).filter(Boolean))].join(' · ');
  return (
    <li>
      <button type="button" onClick={onOpen} className={cx('flex w-full items-start gap-3 px-4 py-3 text-start hover:bg-info-bg lg:px-5', !n.read && 'bg-mist')}>
        <IconTile icon={icon} tone={tone} size={40} />
        <span className="flex min-w-0 grow flex-col lg:flex-row lg:gap-4"><span className="min-w-0 grow"><span className={cx('block', !n.read && 'font-medium')}>{t(`notif.type.${key}`)}</span>{detail && <span dir="auto" className="block text-sm break-words">{detail}</span>}</span><span className="shrink-0 text-sm text-calypso">{fmtAgo(n.at)}</span></span>
        <span className="mt-2 size-2.5 shrink-0">{!n.read && <span role="img" aria-label={t('notif.isNew')} className="block size-2.5 rounded-full bg-calypso" />}</span>
      </button>
    </li>
  );
}

export function Notifications() {
  const { t } = useTranslation('shared');
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<'all' | 'new'>('all');
  const q = useApi(api.notifications.list);
  const read = useAction(api.notifications.read);
  const readAll = useAction(api.notifications.readAll);
  const unread = q.data?.filter((n) => !n.read).length ?? 0;
  const open = (n: Notification) => { if (!n.read) read.mutate({ params: { id: n.id } }); if (n.link) navigate(n.link); };
  return (
    <Page title={t('core:notifications')} tabs={<Tabs<'all' | 'new'> value={tab} onChange={setTab} items={[{ value: 'all', label: t('notif.all') }, { value: 'new', label: t('notif.new'), count: unread }]} />}
      actions={unread > 0 && <Button variant="text" compact busy={readAll.isPending} onClick={() => readAll.mutate()} className="lg:-order-1">{t('notif.readAll')}</Button>}>
      <Query q={q}>
        {(all) => {
          const list = tab === 'new' ? all.filter((n) => !n.read) : all;
          if (!list.length) return all.length ? <EmptyState title={t('notif.noneNew')} text={t('notif.noneNewText')} /> : <EmptyState title={t('notif.emptyTitle')} text={t('notif.emptyText')} />;
          const groups = [['today', list.filter((n) => isToday(n.at))], ['earlier', list.filter((n) => !isToday(n.at))]] as const;
          return (
            <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {groups.map(([k, rows]) => rows.length > 0 && <section key={k}><h2 className="border-b border-line px-5 py-2.5 font-sans font-medium text-calypso">{t(`notif.${k}`)}</h2><ul className="divide-y divide-line">{rows.map((n) => <Row key={n.id} n={n} onOpen={() => open(n)} />)}</ul></section>)}
            </div>
          );
        }}
      </Query>
    </Page>
  );
}
