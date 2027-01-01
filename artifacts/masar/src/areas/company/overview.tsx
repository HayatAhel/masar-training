import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api } from '@workspace/contracts';
import { Page } from '@/components/m/Page';
import { Icon } from '@/components/m/Icon';
import { Badge, Card, LinkButton, NextStep, Query, Status, TextLink, Tiles } from '@/components/m/ui';
import { useApi } from '@/lib/api';
import { useSession } from '@/lib/session';
import { fmtDate } from '@/lib/format';
import { BEFORE, Row, Rows, TRAINING, dayOf, firstName, useHoursText } from './shared';
import { today } from '@/lib/format';

function Attention({ href, title, detail, n }: { href: string; title: string; detail: string; n: number }) {
  return <Link href={href} className="block hover:text-calypso"><Row title={title} detail={detail}><Badge n={n} /><Icon name="chevron-next" /></Row></Link>;
}

export function CoordinatorHome() {
  const { t } = useTranslation('company');
  const { me } = useSession();
  const hours = useHoursText();
  const placements = useApi(api.placements.list);
  const applications = useApi(api.applications.list);
  const places = useApi(api.opportunities.list);
  const staff = useApi(api.staff.list);
  const profile = useApi(api.companies.profile);
  return (
    <Page title={t('welcome', { name: firstName(me!.user.name) })}>
      <Query q={placements}>{(ps) => <Query q={applications}>{(apps) => <Query q={places}>{(ops) => <Query q={staff}>{(people) => <Query q={profile}>{(company) => {
        const waiting = apps.filter((a) => a.status === 'submitted' || a.status === 'under_review').sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
        const requests = ps.filter((p) => p.status === 'pending_company_approval');
        const training = ps.filter((p) => TRAINING.includes(p.status));
        const before = ps.filter((p) => BEFORE.includes(p.status));
        const noSupervisor = [...before, ...training].filter((p) => !p.companySupervisor);
        const extensions = training.filter((p) => p.needsMyDecision);
        const openPlaces = ops.filter((o) => o.status === 'published' && (!o.applyBy || dayOf(o.applyBy) >= today()));
        if (!ps.length && !apps.length && !ops.length) {
          const steps = [
            { title: t('first.profile'), detail: t('first.profileText'), done: !!company.description, href: '/profile/edit' },
            { title: t('first.supervisors'), detail: t('first.supervisorsText'), done: people.some((s) => s.roles.includes('company_supervisor')), href: '/staff/invite' },
            { title: t('first.place'), detail: t('first.placeText'), done: false, href: '/places/new' },
          ];
          return (
            <>
              <NextStep label={t('first.label')} title={t('first.title')} text={t('first.text')} action={<LinkButton href={steps.find((s) => !s.done)!.href} variant="onBlue">{t('first.start')}</LinkButton>} />
              <Card title={t('first.ready')}><Rows>{steps.map((s) => <Row key={s.href} title={s.title} detail={s.detail}>{s.done ? <Status tone="success">{t('conditions:done')}</Status> : <TextLink href={s.href} label={s.title}>{t('core:open')}</TextLink>}</Row>)}</Rows></Card>
            </>
          );
        }
        const soon = before.filter((p) => p.plannedStart && p.plannedStart >= today()).sort((a, b) => a.plannedStart!.localeCompare(b.plannedStart!)).slice(0, 3);
        const attention = requests.length + noSupervisor.length + extensions.length > 0;
        return (
          <>
            {waiting.length ? <NextStep label={t('nextStep')} title={t('home.applied', { count: waiting.length })} text={t('home.oldest', { date: fmtDate(waiting[0]!.submittedAt) })} action={<LinkButton href="/requests" variant="onBlue">{t('home.reviewApplications')}</LinkButton>} />
              : requests.length ? <NextStep label={t('nextStep')} title={t('home.requests', { count: requests.length })} text={t('home.requestsText')} action={<LinkButton href="/requests?tab=agreed" variant="onBlue">{t('home.reviewRequests')}</LinkButton>} />
              : <NextStep label={t('nothing')} title={t('home.allAnswered')} text={t('home.newOnes')} action={<LinkButton href="/trainees" variant="onBlue">{t('home.seeTrainees')}</LinkButton>} />}
            <Tiles items={[
              { label: t('inTraining'), value: training.length, href: '/trainees' },
              { label: t('beforeStart'), value: before.length, href: '/trainees?tab=before' },
              { label: t('home.openPlaces'), value: openPlaces.reduce((n, o) => n + (o.places ?? 1), 0), href: '/requests?tab=places' },
              { label: t('home.completed'), value: ps.filter((p) => p.status === 'completed').length, href: '/archive' },
            ]} />
            <div className="grid items-start gap-4 lg:grid-cols-2">
              {attention ? (
                <Card title={t('attention')}><Rows>
                  {requests.length > 0 && <Attention href="/requests?tab=agreed" title={t('home.toConfirm')} detail={t('home.outside')} n={requests.length} />}
                  {extensions.length > 0 && <Attention href={`/trainees/${extensions[0]!.id}`} title={t('home.extensions')} detail={t('home.extensionsText')} n={extensions.length} />}
                  {noSupervisor.length > 0 && <Attention href={noSupervisor.length === 1 ? `/trainees/${noSupervisor[0]!.id}/supervisor` : '/trainees?tab=before'} title={t('noSupervisor')} detail={t('home.startsOn', { date: fmtDate(noSupervisor[0]!.actualStart ?? noSupervisor[0]!.plannedStart) })} n={noSupervisor.length} />}
                </Rows></Card>
              ) : (
                <Card title={t('home.comingUp')}>{soon.length ? <Rows>{soon.map((p) => <Row key={p.id} title={p.student.name} detail={t('home.startsOn', { date: fmtDate(p.plannedStart) })}><TextLink href={`/trainees/${p.id}`} label={p.student.name}>{t('core:open')}</TextLink></Row>)}</Rows> : <p className="text-calypso">{t('home.nothingSoon')}</p>}</Card>
              )}
              <Card title={t('core:nav.trainees')}>{training.length ? <Rows>{training.slice(0, 4).map((p) => <Row key={p.id} title={p.student.name} detail={hours(p)}><TextLink href={`/trainees/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink></Row>)}</Rows> : <p className="text-calypso">{t('trainees.emptyText')}</p>}</Card>
            </div>
          </>
        );
      }}</Query>}</Query>}</Query>}</Query>}</Query>
    </Page>
  );
}
