import { useState, type ReactNode } from 'react';
import { Link, useLocation, useParams, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type ApplicationRow, type CompanyProfile } from '@workspace/contracts';
import { Card, Details, EmptyState, LinkButton, Query, SearchInput, Select, Status, Tabs, TextLink } from '@/components/m/ui';
import { Columns, Page } from '@/components/m/Page';
import { Icon } from '@/components/m/Icon';
import { useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { ApplicationsList } from './applications';
import { ApplicationStatusLabel, MISSING_COMPANY, MajorAlert, OrgHead, RowLink, useMajorPending } from './common';

type Tab = 'companies' | 'applications';
export function CompaniesPage() {
  const { t } = useTranslation('student');
  const [, navigate] = useLocation();
  const tab: Tab = new URLSearchParams(useSearch()).get('tab') === 'applications' ? 'applications' : 'companies';
  return (
    <Page title={t('companies.title')} tabs={<Tabs<Tab> value={tab} onChange={(v) => navigate(v === 'companies' ? '/companies' : '/companies?tab=applications')} items={[{ value: 'companies', label: t('companies.title') }, { value: 'applications', label: t('companies.applications') }]} />}>
      {tab === 'applications' ? <ApplicationsList /> : <CompanyList />}
    </Page>
  );
}

const Accepting = ({ on }: { on: boolean }) => {
  const { t } = useTranslation('student');
  return <><Status tone="success">{t('companies.verified')}</Status><Status tone={on ? 'info' : 'neutral'}>{t(on ? 'companies.accepting' : 'companies.notAccepting')}</Status></>;
};
/** Arabic text when it exists, otherwise the main text. */
const useLocal = () => { const { i18n } = useTranslation(); return (main: string | null, ar: string | null) => (i18n.language === 'ar' ? ar || main : main || ar); };

function CompanyList() {
  const { t } = useTranslation('student');
  const local = useLocal();
  const [text, setText] = useState('');
  const [city, setCity] = useState('');
  const q = useApi(api.companies.list);
  return (
    <>
      <MajorAlert />
      <Query q={q}>{(all) => {
        if (!all.length) return <EmptyState title={t('companies.emptyTitle')} text={t('companies.emptyText')} action={<LinkButton variant="secondary" href={MISSING_COMPANY}>{t('home.missingAction')}</LinkButton>} />;
        const cities = [...new Set(all.map((c) => c.city).filter((c): c is string => !!c))].sort();
        const needle = text.trim().toLowerCase();
        const rows = all.filter((c) => (!city || c.city === city) && (!needle || `${c.name} ${c.nameAr ?? ''}`.toLowerCase().includes(needle)));
        return (
          <>
            <div className="flex gap-3">
              <SearchInput value={text} onChange={setText} label={t('companies.search')} />
              <div className="w-36 shrink-0 lg:w-52"><Select bare label={t('companies.city')} value={city} onChange={(e) => setCity(e.target.value)}><option value="">{t('companies.allCities')}</option>{cities.map((c) => <option key={c}>{c}</option>)}</Select></div>
            </div>
            {rows.length ? (
              <>
                <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {rows.map((c) => (
                    <li key={c.id} className="min-w-0">
                      <Link href={`/companies/${c.id}`} className="flex h-full flex-col gap-2.5 rounded-2xl border border-line bg-white p-[18px] hover:border-danube">
                        <OrgHead name={localName(c)} detail={c.city} />
                        <p dir="auto" className="line-clamp-2 grow">{local(c.description, c.descriptionAr)}</p>
                        <span className="flex flex-wrap gap-2"><Accepting on={c.acceptingInterns} /></span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p>{t('companies.missing')} <TextLink href={MISSING_COMPANY}>{t('companies.askAdd')}</TextLink></p>
              </>
            ) : <EmptyState title={t('companies.noneTitle')} text={t('companies.noneText')} action={<LinkButton href={MISSING_COMPANY}>{t('home.missingAction')}</LinkButton>} />}
          </>
        );
      }}</Query>
    </>
  );
}

export function CompanyPage() {
  const { t } = useTranslation('student');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.companies.get, { params: { id: id! } });
  const apps = useApi(api.applications.list);
  return (
    <Page title={t('companies.profile')} back="/companies">
      <MajorAlert />
      <Query q={q}>{(c) => <Query q={apps}>{(list) => <Profile c={c} apps={list.filter((a) => a.company.id === c.id)} />}</Query>}</Query>
    </Page>
  );
}

const lines = (v: string) => v.split(/\r?\n/).map((x) => x.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
function Profile({ c, apps }: { c: CompanyProfile; apps: ApplicationRow[] }) {
  const { t } = useTranslation('student');
  const local = useLocal();
  const pending = useMajorPending();
  const topics = local(c.trainingTopics, c.trainingTopicsAr), outcomes = local(c.learningOutcomes, c.learningOutcomesAr), about = local(c.description, c.descriptionAr);
  const topicList = topics ? (lines(topics).length > 1 ? lines(topics) : topics.split(/[,،]/).map((x) => x.trim()).filter(Boolean)) : [];
  const site = c.website && (/^https?:\/\//i.test(c.website) ? c.website : `https://${c.website}`);
  const contact: [string, ReactNode][] = [];
  const link = 'break-all text-calypso underline underline-offset-4';
  if (site) contact.push([t('companies.website'), <a href={site} target="_blank" rel="noreferrer" className={link}><bdi dir="ltr">{c.website!.replace(/^https?:\/\//i, '')}</bdi></a>]);
  if (c.publicEmail) contact.push([t('companies.email'), <a href={`mailto:${c.publicEmail}`} className={link}><bdi dir="ltr">{c.publicEmail}</bdi></a>]);
  if (c.publicPhone) contact.push([t('companies.phone'), <bdi dir="ltr">{c.publicPhone}</bdi>]);
  const open = c.opportunities.filter((o) => o.status === 'published' && (!o.applyBy || new Date(o.applyBy).getTime() > Date.now()));
  const app = apps.filter((a) => a.status !== 'withdrawn' && a.status !== 'rejected').sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0];
  const first = open.find((o) => !apps.some((a) => a.opportunity.id === o.id)) ?? open[0];
  const accepted = app?.status === 'accepted' || app?.status === 'committed';
  return (
    <Columns
      main={<>
        <Card>
          <OrgHead large name={localName(c)} detail={c.city}><Accepting on={c.acceptingInterns} /></OrgHead>
          {about && <p dir="auto" className="whitespace-pre-wrap">{about}</p>}
          {contact.length > 0 && <Details rows={contact} />}
        </Card>
        {(topicList.length > 0 || outcomes) && (
          <Card><div className="grid gap-5 lg:grid-cols-2">
            {topicList.length > 0 && <div className="flex flex-col gap-3"><h2 className="text-lg">{t('companies.topics')}</h2><ul className="flex flex-wrap gap-2 lg:flex-col lg:items-start">{topicList.map((x) => <li key={x} dir="auto" className="rounded-[10px] bg-info-bg px-3 py-1.5 font-medium text-calypso">{x}</li>)}</ul></div>}
            {outcomes && <div className="flex flex-col gap-3"><h2 className="text-lg">{t('companies.outcomes')}</h2><ul className="flex flex-col gap-2">{lines(outcomes).map((x) => <li key={x} className="flex gap-2.5"><Icon name="check" size={18} className="mt-1 text-calypso" /><span dir="auto">{x}</span></li>)}</ul></div>}
          </div></Card>
        )}
        {open.length > 0 && (
          <Card title={t('companies.openPlaces')}><div className="divide-y divide-line">
            {open.map((o) => <RowLink key={o.id} href={`/places/${o.id}`} title={<span dir="auto">{o.title}</span>} detail={[o.places !== null && t('place.places', { count: o.places }), o.applyBy && t('place.applyBy', { date: fmtDate(o.applyBy) })].filter(Boolean).join(' ')} />)}
          </div></Card>
        )}
      </>}
      side={<>
        {app ? (
          <Card title={t('companies.yourApplication')} action={<ApplicationStatusLabel status={app.status} />}>
            <p>{app.status === 'committed' ? t('companies.committedText') : accepted ? t('companies.acceptedText') : t('companies.appliedText', { date: fmtDate(app.submittedAt) })}</p>
            <LinkButton block href={accepted ? '/training' : `/applications/${app.id}`}>{t(accepted ? 'seeProgress' : 'companies.viewApplication')}</LinkButton>
          </Card>
        ) : first ? (
          <Card title={t('companies.applyTitle')}><p>{t('companies.applyText')}</p>{!pending && <LinkButton block href={`/places/${first.id}`}>{t('companies.applyNow')}</LinkButton>}</Card>
        ) : <Card title={t('companies.closedTitle')}><p>{t('companies.closedText')}</p></Card>}
        {!app && <Card title={t('companies.agreedTitle')}><p>{t('companies.agreedText')}</p>{!pending && <LinkButton block variant="secondary" href={`/companies/${c.id}/request`}>{t('companies.request')}</LinkButton>}</Card>}
      </>} />
  );
}
