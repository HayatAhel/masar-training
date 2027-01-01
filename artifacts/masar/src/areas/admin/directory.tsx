/** Organizations and accounts. */
import { useState } from 'react';
import { useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type AccountRow } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Alert, Button, Card, Details, EmptyState, MessagePage, Query, SearchInput, Select, Status, Table, TextLink, type Tone } from '@/components/m/ui';
import { useApi } from '@/lib/api';
import { useSession } from '@/lib/session';
import { fmtDate, localName } from '@/lib/format';
import { Email, Head, ReasonDialog, Row, Rows, matches } from '../company/shared';
import { Website } from './verification';

type State = AccountRow['status'];
const TONE: Record<State, Tone> = { active: 'success', suspended: 'warning', inactive: 'neutral' };
const STATES: State[] = ['active', 'suspended', 'inactive'];
function StateLabel({ s, kind }: { s: State; kind: 'organizationStatus' | 'accountStatus' }) {
  const { t } = useTranslation('admin');
  return <Status tone={TONE[s]}>{t(`${kind}.${s}`)}</Status>;
}
const Filters = ({ children }: { children: React.ReactNode }) => <div className="grid gap-3 max-lg:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_200px_200px] max-lg:[&>*:first-child]:col-span-2">{children}</div>;

export function Organizations() {
  const { t } = useTranslation('admin');
  const q = useApi(api.admin.organizations);
  const [find, setFind] = useState('');
  const [type, setType] = useState('');
  const [state, setState] = useState('');
  return (
    <Page title={t('core:nav.organizations')}>
      <Filters>
        <SearchInput label={t('organizations.search')} value={find} onChange={setFind} />
        <Select bare label={t('typeLabel')} optional value={type} onChange={(e) => setType(e.target.value)}><option value="">{t('organizations.allTypes')}</option><option value="university">{t('type.university')}</option><option value="company">{t('type.company')}</option></Select>
        <Select bare label={t('status')} optional value={state} onChange={(e) => setState(e.target.value)}><option value="">{t('allStatuses')}</option>{STATES.map((s) => <option key={s} value={s}>{t(`organizationStatus.${s}`)}</option>)}</Select>
      </Filters>
      <Query q={q}>{(all) => {
        const rows = all.filter((o) => (!type || o.type === type) && (!state || o.status === state) && matches(find, o.name, o.nameAr));
        return <>
          <Table rows={rows} rowKey={(o) => o.id} empty={<EmptyState title={t(all.length ? 'organizations.none' : 'organizations.empty')} text={all.length ? t('company:noMatchText') : undefined} />}
            columns={[{ head: t('organization'), cell: (o) => localName(o) }, { head: t('typeLabel'), cell: (o) => t(`type.${o.type}`) }, { head: t('city'), cell: (o) => <span dir="auto">{o.city ?? '—'}</span> }, { head: t('core:nav.accounts'), cell: (o) => o.members }]}
            status={{ head: t('status'), cell: (o) => <StateLabel s={o.status} kind="organizationStatus" /> }}
            action={(o) => <TextLink href={`/organizations/${o.id}`} label={`${t('core:open')}: ${localName(o)}`}>{t('core:open')}</TextLink>} />
          {rows.length > 0 && <p className="text-sm text-calypso">{t('organizations.showing', { shown: rows.length, count: all.length })}</p>}
        </>;
      }}</Query>
    </Page>
  );
}
export function Organization() {
  const { t } = useTranslation('admin');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.admin.organization, { params: { id: id! } });
  const [dialog, setDialog] = useState(false);
  return (
    <Page title={t('organizations.one')} back="/organizations">
      <Query q={q}>{(o) => {
        const stopped = o.status === 'suspended';
        const name = localName(o);
        const coordinators = o.staff.filter((s) => s.status !== 'revoked' && s.roles.some((r) => r.endsWith('coordinator')));
        return <>
          {stopped && <Alert tone="warning">{t('organizations.stoppedText')}</Alert>}
          <Columns
            main={<Card>
              <Head name={name} detail={[t(`type.${o.type}`), o.city].filter(Boolean).join(t('company:comma'))} status={<StateLabel s={o.status} kind="organizationStatus" />} />
              <Details rows={[
                [t('website'), <Website url={o.website} />], [t('officialEmail'), o.officialEmail ? <Email>{o.officialEmail}</Email> : '—'], [t('registration'), o.registrationRef ? <bdi dir="ltr">{o.registrationRef}</bdi> : '—'],
                [t('core:nav.verification'), t(`verification.status.${o.verification}`, { defaultValue: t('verification.status.none') })],
              ]} />
              <TextLink href={`/activity?q=${encodeURIComponent(o.name)}`}>{t('organizations.activity')}</TextLink>
            </Card>}
            side={<>
              <Card title={t('organizations.coordinators')}>
                {coordinators.length ? <Rows>{coordinators.map((s) => <Row key={s.membershipId ?? s.invitationId ?? s.person.id} title={s.person.name} detail={<Email>{s.person.email}</Email>}>{s.membershipId ? <TextLink href={`/accounts/${s.person.id}`} label={`${t('core:open')}: ${s.person.name}`}>{t('core:open')}</TextLink> : <Status tone="warning">{t('company:staffStatus.invited')}</Status>}</Row>)}</Rows> : <p className="text-calypso">{t('organizations.noCoordinators')}</p>}
                <p className="text-sm text-calypso">{t('organizations.total', { count: o.members })}</p>
              </Card>
              {o.status !== 'inactive' && <Card title={t('organizations.manage')}><Button variant={stopped ? 'primary' : 'secondary'} onClick={() => setDialog(true)}>{t(stopped ? 'organizations.restore' : 'organizations.suspend')}</Button></Card>}
            </>} />
          <ReasonDialog open={dialog} onClose={() => setDialog(false)} e={api.admin.organizationStatus} params={{ id: o.id }} body={(reason) => ({ status: stopped ? 'active' : 'suspended', reason })} hint={t('savedInLog')}
            title={t(stopped ? 'organizations.restoreTitle' : 'organizations.suspendTitle', { name })} text={t(`organizations.${stopped ? 'restoreText' : 'suspendText'}.${o.type}`, { count: o.members })}
            confirm={t(stopped ? 'organizations.restore' : 'organizations.suspend')} success={t(stopped ? 'organizations.restored' : 'organizations.suspended')} />
        </>;
      }}</Query>
    </Page>
  );
}

export function Accounts() {
  const { t } = useTranslation('admin');
  const q = useApi(api.admin.accounts);
  const role = (r: string) => t(`core:role.${r}`, { defaultValue: r });
  const [find, setFind] = useState('');
  const [who, setWho] = useState('');
  const [state, setState] = useState('');
  const roles = [...new Set(q.data?.flatMap((a) => a.roles))];
  return (
    <Page title={t('core:nav.accounts')}>
      <Filters>
        <SearchInput label={t('accounts.search')} value={find} onChange={setFind} />
        <Select bare label={t('company:role')} optional value={who} onChange={(e) => setWho(e.target.value)}><option value="">{t('accounts.allRoles')}</option>{roles.map((r) => <option key={r} value={r}>{role(r)}</option>)}</Select>
        <Select bare label={t('status')} optional value={state} onChange={(e) => setState(e.target.value)}><option value="">{t('allStatuses')}</option>{STATES.map((s) => <option key={s} value={s}>{t(`accountStatus.${s}`)}</option>)}</Select>
      </Filters>
      <Query q={q}>{(all) => {
        const rows = all.filter((a) => (!who || a.roles.includes(who)) && (!state || a.status === state) && matches(find, a.name, a.email));
        return <>
          <Table rows={rows} rowKey={(a) => a.id} empty={<EmptyState title={t('accounts.none')} text={t('accounts.noneText')} />}
            columns={[
              { head: t('company:name'), cell: (a) => <><span dir="auto">{a.name}</span><span className="block text-sm font-normal text-calypso"><Email>{a.email}</Email></span></> },
              { head: t('company:role'), cell: (a) => a.roles.map(role).join(t('company:comma')) || '—' }, { head: t('accounts.last'), cell: (a) => (a.lastLoginAt ? fmtDate(a.lastLoginAt) : t('accounts.never')) },
            ]}
            status={{ head: t('status'), cell: (a) => <StateLabel s={a.status} kind="accountStatus" /> }}
            action={(a) => <TextLink href={`/accounts/${a.id}`} label={`${t('core:open')}: ${a.name}`}>{t('core:open')}</TextLink>} />
          {rows.length > 0 && <p className="text-sm text-calypso">{t('accounts.showing', { shown: rows.length, count: all.length })}</p>}
        </>;
      }}</Query>
    </Page>
  );
}
export function Account() {
  const { t } = useTranslation('admin');
  const { me } = useSession();
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.admin.accounts);
  const [dialog, setDialog] = useState(false);
  return (
    <Page title={t('accounts.one')} back="/accounts">
      <Query q={q}>{(all) => {
        const a = all.find((x) => x.id === id);
        if (!a) return <MessagePage icon="search" title={t('accounts.none')}><p>{t('accounts.noneText')}</p></MessagePage>;
        const stopped = a.status === 'suspended';
        return <>
          <Columns
            main={<>
              <Card>
                <Head name={a.name} detail={<Email>{a.email}</Email>} status={<StateLabel s={a.status} kind="accountStatus" />} />
                <Details rows={[[t('accounts.emailCheck'), <Status tone={a.verified ? 'success' : 'warning'}>{t(a.verified ? 'confirmed' : 'notConfirmed')}</Status>], [t('accounts.last'), a.lastLoginAt ? fmtDate(a.lastLoginAt) : t('accounts.never')], [t('accounts.since'), fmtDate(a.createdAt, true)]]} />
              </Card>
              <Card title={t('company:staff.roles')}>
                {a.roles.length ? <Rows>{a.roles.map((r) => <Row key={r} title={t(`core:role.${r}`, { defaultValue: r })} />)}</Rows> : <p className="text-calypso">{t('accounts.noRoles')}</p>}
                <p className="text-sm text-calypso">{t('accounts.rolesNote')}</p>
              </Card>
            </>}
            side={<Card title={t('accounts.manage')}>
              <p>{t(stopped ? 'accounts.stoppedText' : 'accounts.passwords')}</p>
              {a.id === me!.user.id ? <p className="text-sm text-calypso">{t('accounts.own')}</p> : a.status !== 'inactive' && <Button variant={stopped ? 'primary' : 'secondary'} onClick={() => setDialog(true)}>{t(stopped ? 'accounts.restore' : 'accounts.stop')}</Button>}
            </Card>} />
          <ReasonDialog open={dialog} onClose={() => setDialog(false)} e={api.admin.accountStatus} params={{ id: a.id }} body={(reason) => ({ status: stopped ? 'active' : 'suspended', reason })} hint={t('savedInLog')}
            title={t(stopped ? 'accounts.restoreTitle' : 'accounts.stopTitle')} text={t(stopped ? 'accounts.restoreText' : 'accounts.stopText')} confirm={t(stopped ? 'accounts.restore' : 'accounts.stop')} success={t(stopped ? 'accounts.restored' : 'accounts.stopped')} />
        </>;
      }}</Query>
    </Page>
  );
}
