import { useState } from 'react';
import { useParams, useSearchParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type ActivityRow } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Alert, Card, Details, EmptyState, MessagePage, Query, Quote, SearchInput, Select, Table, TextLink } from '@/components/m/ui';
import { useApi } from '@/lib/api';
import { fmtDateTime, today } from '@/lib/format';
import { addDays, dayOf, matches } from '../company/shared';

/** Action codes grouped by what they describe. Order matters: the first match wins. */
const ACTIONS: [RegExp, string][] = [
  [/verif.*(approv|accept)|organization.*(verified|approved)/, 'organizationVerified'], [/verif.*reject|organization.*rejected/, 'organizationRejected'], [/verif.*(more_info|correct|information)/, 'correctionRequested'],
  [/verif|organization.*regist/, 'registration'], [/organization.*(suspend|stop)/, 'organizationSuspended'], [/organization.*(activ|restor)/, 'organizationRestored'], [/(account|user).*(suspend|stop)/, 'accountStopped'], [/(account|user).*(activ|restor)/, 'accountRestored'],
  [/password/, 'password'], [/log_?in|sign_?in/, 'signIn'], [/attendance.*correct/, 'attendanceCorrected'], [/attendance/, 'attendance'], [/extension/, 'extension'], [/supervisor/, 'supervisor'],
  [/placement.*suspend/, 'trainingSuspended'], [/placement.*resum/, 'trainingResumed'], [/placement.*cancel/, 'trainingCancelled'], [/placement.*complet/, 'trainingCompleted'], [/placement.*fail/, 'trainingFailed'], [/placement.*(approv|confirm)/, 'trainingApproved'], [/placement.*reject/, 'trainingRejected'], [/placement/, 'training'],
  [/invit/, 'invitation'], [/role|member|staff|access/, 'staff'], [/student|major/, 'student'], [/requirement|version|term|template/, 'requirements'], [/document|submission|review/, 'document'], [/ticket|support|outreach/, 'ticket'], [/opportunit|application/, 'application'], [/announce/, 'announcement'], [/grade|evaluat/, 'grade'], [/profile/, 'profile'],
];
const keyOf = (r: ActivityRow) => ACTIONS.find(([re]) => re.test(`${r.targetType}.${r.action}`.toLowerCase()))?.[1] ?? 'other';
export function useActivityText() {
  const { t } = useTranslation('admin');
  return { action: (r: ActivityRow) => t(`action.${keyOf(r)}`), by: (r: ActivityRow) => r.actor ?? t('activity.system') };
}
export function Activity() {
  const { t } = useTranslation('admin');
  const text = useActivityText();
  const [params] = useSearchParams();
  const q = useApi(api.admin.activity);
  const [find, setFind] = useState(params.get('q') ?? '');
  const [action, setAction] = useState('');
  const [period, setPeriod] = useState('30');
  return (
    <Page title={t('core:nav.activity')}>
      <p>{t('activity.text')}</p>
      <Query q={q}>{(all) => {
        const from = period && addDays(today(), -Number(period));
        const rows = all.filter((r) => (!from || dayOf(r.at) >= from) && (!action || keyOf(r) === action) && (!find.trim() || matches(find, r.actor, r.organization)));
        const keys = [...new Set(all.map(keyOf))];
        return <>
          <div className="grid gap-3 max-lg:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_220px_180px] max-lg:[&>*:first-child]:col-span-2">
            <SearchInput label={t('activity.search')} value={find} onChange={setFind} />
            <Select bare label={t('activity.action')} optional value={action} onChange={(e) => setAction(e.target.value)}><option value="">{t('activity.allActions')}</option>{keys.map((k) => <option key={k} value={k}>{t(`action.${k}`)}</option>)}</Select>
            <Select bare label={t('activity.period')} optional value={period} onChange={(e) => setPeriod(e.target.value)}>{['7', '30', '90'].map((n) => <option key={n} value={n}>{t('activity.days', { count: Number(n) })}</option>)}<option value="">{t('activity.all')}</option></Select>
          </div>
          <Table rows={rows} rowKey={(r) => r.id} empty={<EmptyState title={t('activity.empty')} text={t('activity.emptyText')} />}
            columns={[{ head: t('activity.action'), cell: text.action }, { head: t('organization'), cell: (r) => <span dir="auto">{r.organization ?? '—'}</span> }, { head: t('activity.by'), cell: (r) => <span dir="auto">{text.by(r)}</span> }, { head: t('company:date'), cell: (r) => fmtDateTime(r.at) }]}
            action={(r) => <TextLink href={`/activity/${r.id}`} label={`${t('core:open')}: ${text.action(r)}`}>{t('core:open')}</TextLink>} />
        </>;
      }}</Query>
    </Page>
  );
}
export function ActivityEntry() {
  const { t } = useTranslation('admin');
  const text = useActivityText();
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.admin.activity);
  return (
    <Page title={t('activity.one')} back="/activity">
      <Query q={q}>{(all) => {
        const r = all.find((x) => x.id === id);
        if (!r) return <MessagePage icon="search" title={t('core:notFoundTitle')}><p>{t('core:notFoundText')}</p></MessagePage>;
        return <Columns
          main={<Card title={text.action(r)}>
            <Details rows={[[t('organization'), <span dir="auto">{r.organization ?? '—'}</span>], [t('activity.by'), <span dir="auto">{text.by(r)}</span>], [t('company:date'), fmtDateTime(r.at)], [t('activity.code'), <bdi dir="ltr" className="break-all">{r.action}</bdi>]]} />
            {r.reason && <Quote label={t('company:reason')}>{r.reason}</Quote>}
          </Card>}
          side={<Alert tone="info"><p className="font-medium">{t('activity.about')}</p><p>{t('activity.aboutText')}</p></Alert>} />;
      }}</Query>
    </Page>
  );
}
