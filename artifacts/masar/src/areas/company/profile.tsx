import { useState } from 'react';
import { useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type CompanyProfile } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Icon } from '@/components/m/Icon';
import { Alert, Button, Card, Details, Input, LinkButton, Query, Status, TextArea, TextLink } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { useAction, useApi } from '@/lib/api';
import { localName } from '@/lib/format';
import { Email, Head, useErrorText, useTried } from './shared';

export function Profile() {
  const { t, i18n } = useTranslation('company');
  const q = useApi(api.companies.profile);
  const pick = (en: string | null, ar: string | null) => (i18n.language === 'ar' ? ar || en : en || ar) ?? '';
  return (
    <Page title={t('core:nav.companyProfile')} actions={<LinkButton href="/profile/edit">{t('profile.edit')}</LinkButton>}>
      <Query q={q}>{(c) => {
        const topics = pick(c.trainingTopics, c.trainingTopicsAr).split(/[,،\n]/).map((x) => x.trim()).filter(Boolean);
        const learn = pick(c.learningOutcomes, c.learningOutcomesAr).split('\n').map((x) => x.trim()).filter(Boolean);
        return (
          <Columns
            main={<>
              <Card>
                <Head name={localName(c)} detail={<span dir="auto">{c.city ?? '—'}</span>} />
                <div className="flex flex-wrap gap-2"><Status tone="success">{t('profile.verified')}</Status>{c.acceptingInterns && <Status tone="info">{t('profile.accepting')}</Status>}</div>
                <p dir="auto" className="whitespace-pre-wrap">{pick(c.description, c.descriptionAr) || t('profile.noDescription')}</p>
                <Details rows={[[t('website'), c.website ? <Email>{c.website}</Email> : '—'], [t('email'), c.publicEmail ? <Email>{c.publicEmail}</Email> : '—'], [t('phone'), c.publicPhone ? <bdi dir="ltr">{c.publicPhone}</bdi> : '—']]} />
              </Card>
              <Card>
                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="flex flex-col gap-2"><h2 className="text-lg">{t('profile.topics')}</h2>{topics.length ? <ul className="flex flex-wrap gap-2">{topics.map((x) => <li key={x} dir="auto" className="rounded-lg bg-info-bg px-3 py-1">{x}</li>)}</ul> : <p className="text-calypso">{t('notAdded')}</p>}</div>
                  <div className="flex flex-col gap-2"><h2 className="text-lg">{t('profile.learn')}</h2>{learn.length ? <ul className="flex flex-col gap-1.5">{learn.map((x) => <li key={x} className="flex gap-2"><Icon name="check" size={18} className="mt-1 text-calypso" /><span dir="auto">{x}</span></li>)}</ul> : <p className="text-calypso">{t('notAdded')}</p>}</div>
                </div>
              </Card>
            </>}
            side={<Card title={t('profile.see')}><p>{t('profile.seeText')}</p><p>{t('profile.tagText')}</p><LinkButton href="/requests?tab=places" variant="secondary">{t('profile.places')}</LinkButton></Card>} />
        );
      }}</Query>
    </Page>
  );
}

const KEYS = ['description', 'descriptionAr', 'city', 'website', 'trainingTopics', 'trainingTopicsAr', 'learningOutcomes', 'learningOutcomesAr', 'publicEmail', 'publicPhone'] as const;
type Key = (typeof KEYS)[number];
function ProfileForm({ c }: { c: CompanyProfile }) {
  const { t } = useTranslation('company');
  const [, navigate] = useLocation();
  const a = useAction(api.companies.updateProfile);
  const error = useErrorText();
  const { tried, fail } = useTried();
  const [f, setF] = useState(() => Object.fromEntries(KEYS.map((k) => [k, c[k] ?? ''])) as Record<Key, string>);
  const bind = (k: Key) => ({ value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }) });
  const need = (k: Key) => (tried && !f[k].trim() ? t('core:required') : undefined);
  const badEmail = !!f.publicEmail.trim() && !/^\S+@\S+\.\S+$/.test(f.publicEmail.trim());
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.description.trim() || !f.city.trim() || badEmail) return fail();
    a.mutate({ body: f }, { onSuccess: () => { toast(t('core:saved')); navigate('/profile'); } });
  };
  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Card>
          <Input label={t('profile.nameEn')} value={c.name} readOnly /><Input label={t('profile.nameAr')} value={c.nameAr ?? ''} readOnly />
          <p className="text-sm text-calypso">{t('profile.nameNote')} <TextLink href="/support">{t('core:nav.support')}</TextLink></p>
          <TextArea label={t('profile.aboutEn')} maxLength={4000} error={need('description')} {...bind('description')} />
          <TextArea label={t('profile.aboutAr')} optional maxLength={4000} {...bind('descriptionAr')} />
          <Input label={t('profile.city')} maxLength={80} error={need('city')} {...bind('city')} />
          <Input type="email" label={t('profile.publicEmail')} optional error={tried && badEmail ? t('emailError') : undefined} {...bind('publicEmail')} />
          <Input type="tel" label={t('phone')} optional maxLength={40} {...bind('publicPhone')} />
          <Input type="url" label={t('website')} optional maxLength={200} {...bind('website')} />
        </Card>
        <Card title={t('training')}>
          <TextArea label={t('profile.topicsEn')} optional hint={t('profile.commas')} maxLength={2000} {...bind('trainingTopics')} />
          <TextArea label={t('profile.topicsAr')} optional hint={t('profile.commas')} maxLength={2000} {...bind('trainingTopicsAr')} />
          <TextArea label={t('profile.learnEn')} optional hint={t('profile.lines')} maxLength={2000} {...bind('learningOutcomes')} />
          <TextArea label={t('profile.learnAr')} optional hint={t('profile.lines')} maxLength={2000} {...bind('learningOutcomesAr')} />
        </Card>
      </div>
      {a.error && <Alert tone="error">{error(a.error)}</Alert>}
      <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={a.isPending}>{t('core:saveChanges')}</Button><LinkButton href="/profile" variant="secondary">{t('core:cancel')}</LinkButton></div>
    </form>
  );
}
export function EditProfile() {
  const { t } = useTranslation('company');
  const q = useApi(api.companies.profile);
  return <Page title={t('profile.edit')} back="/profile"><Query q={q}>{(c) => <ProfileForm key={c.id} c={c} />}</Query></Page>;
}
