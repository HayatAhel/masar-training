import { Route, Switch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api } from '@workspace/contracts';
import { Page } from '@/components/m/Page';
import { Card, LinkButton, NextStep, Query, TextLink, Tiles } from '@/components/m/ui';
import { useApi } from '@/lib/api';
import { useSession } from '@/lib/session';
import { fmtDate } from '@/lib/format';
import { NotFound } from '../company/routes';
import { Row, Rows, firstName } from '../company/shared';
import { Activity, ActivityEntry, useActivityText } from './activity';
import { Account, Accounts, Organization, Organizations } from './directory';
import { Verification, Verifications } from './verification';

function Home() {
  const { t } = useTranslation('admin');
  const { me } = useSession();
  const text = useActivityText();
  const overview = useApi(api.admin.overview);
  const organizations = useApi(api.admin.organizations);
  const verifications = useApi(api.admin.verifications);
  const tickets = useApi(api.support.list);
  return (
    <Page title={t('company:welcome', { name: firstName(me!.user.name) })}>
      <Query q={overview}>{(o) => {
        const oldest = verifications.data?.filter((v) => v.status === 'submitted' || v.status === 'under_review').map((v) => v.submittedAt).sort()[0];
        const count = (type: string) => organizations.data?.filter((x) => x.type === type).length ?? '—';
        return <>
          {o.pendingVerifications > 0
            ? <NextStep label={t('company:nextStep')} title={t('home.waiting', { count: o.pendingVerifications })} text={oldest && t('home.oldest', { date: fmtDate(oldest) })} action={<LinkButton href="/verifications" variant="onBlue">{t('home.review')}</LinkButton>} />
            : <NextStep label={t('company:nothing')} title={t('home.allAnswered')} text={t('home.newOnes')} action={<LinkButton href="/organizations" variant="onBlue">{t('home.seeOrganizations')}</LinkButton>} />}
          <Tiles items={[
            { label: t('home.universities'), value: count('university'), href: '/organizations' }, { label: t('home.companies'), value: count('company'), href: '/organizations' },
            { label: t('core:nav.accounts'), value: o.accounts, href: '/accounts' }, { label: t('home.openTickets'), value: o.openTickets, href: '/support' },
          ]} />
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <Card title={t('core:nav.tickets')}><Query q={tickets}>{(all) => {
              const open = all.filter((x) => x.status !== 'resolved' && x.status !== 'closed').slice(0, 4);
              return open.length ? <Rows>{open.map((x) => <Row key={x.id} title={x.subject} detail={<span dir="auto">{x.requester}{t('company:comma')}{fmtDate(x.createdAt)}</span>}><TextLink href={`/support/${x.id}`} label={`${t('core:open')}: ${x.subject}`}>{t('core:open')}</TextLink></Row>)}</Rows> : <p className="text-calypso">{t('home.noTickets')}</p>;
            }}</Query></Card>
            <Card title={t('home.recent')} action={<TextLink href="/activity">{t('core:nav.activity')}</TextLink>}>
              {o.recent.length ? <Rows>{o.recent.slice(0, 5).map((r) => <Row key={r.id} title={`${text.action(r)}${r.organization ? `: ${r.organization}` : ''}`} detail={`${text.by(r)}${t('company:comma')}${fmtDate(r.at)}`} />)}</Rows> : <p className="text-calypso">{t('home.noActivity')}</p>}
            </Card>
          </div>
        </>;
      }}</Query>
    </Page>
  );
}
export function AdminRoutes() {
  return (
    <Switch>
      <Route path="/home"><Home /></Route>
      <Route path="/verifications"><Verifications /></Route>
      <Route path="/verifications/:id"><Verification /></Route>
      <Route path="/organizations"><Organizations /></Route>
      <Route path="/organizations/:id"><Organization /></Route>
      <Route path="/accounts"><Accounts /></Route>
      <Route path="/accounts/:id"><Account /></Route>
      <Route path="/activity"><Activity /></Route>
      <Route path="/activity/:id"><ActivityEntry /></Route>
      <Route><NotFound /></Route>
    </Switch>
  );
}
