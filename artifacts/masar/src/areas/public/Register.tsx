import { useEffect, useState } from 'react';
import { Link, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api } from '@workspace/contracts';
import { Icon, type IconName } from '@/components/m/Icon';
import { Alert, Button, Checkbox, EmptyState, Input, LinkButton, Loading, MessagePage, Query, Select, Tabs, TextLink } from '@/components/m/ui';
import { ApiError, call, useAction, useApi } from '@/lib/api';
import { localName } from '@/lib/format';
import { clearKept, IconTile, isEmail, useErrorText, useKept } from '@/areas/shared/common';
import { Form, Frame, Heading, type Steps } from './Frame';

const TYPES: [string, IconName, string][] = [['student', 'graduation-cap', '/register/student'], ['university', 'university', '/register/organization?type=university'], ['company', 'organization', '/register/organization?type=company']];

export function Start() {
  const { t } = useTranslation('public');
  useEffect(clearKept, []);
  return (
    <Frame title={t('start.title')} wide>
      <div className="flex flex-col gap-5">
        <Heading title={t('start.title')} />
        <div className="flex flex-col gap-3">
          {TYPES.map(([k, icon, href]) => (
            <Link key={k} href={href} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-calypso">
              <IconTile icon={icon} size={52} /><span className="grow"><strong className="block font-heading text-lg font-semibold">{t(`start.${k}`)}</strong>{t(`start.${k}Text`)}</span><Icon name="chevron-next" className="text-calypso" />
            </Link>
          ))}
        </div>
        <p className="flex items-start gap-3 rounded-[10px] bg-info-bg px-4 py-3.5 text-info"><Icon name="mail" className="mt-1" />{t('start.staff')}</p>
        <p>{t('start.have')} <TextLink href="/sign-in">{t('signIn')}</TextLink></p>
      </div>
    </Frame>
  );
}

function ConfirmEmail({ email, steps, onChange }: { email: string; steps: Steps; onChange: () => void }) {
  const { t } = useTranslation('public');
  return (
    <Frame title={t('confirm.title')} steps={steps}>
      <MessagePage icon="mail" title={t('confirm.title')} actions={<p>{t('confirm.wrong')} <Button variant="text" compact className="px-1! underline underline-offset-4" onClick={onChange}>{t('confirm.change')}</Button></p>}>
        <p>{t('confirm.sent')} <bdi dir="ltr" className="font-medium break-all">{email}</bdi></p>
        <p>{t(`confirm.${steps.flow}`)}</p>
        <p className="text-sm text-calypso">{t('confirm.spam')}</p>
      </MessagePage>
    </Frame>
  );
}

const CITIES = ['Amman', 'Irbid', 'Zarqa', 'Balqa', 'Madaba', 'Mafraq', 'Jerash', 'Ajloun', 'Karak', 'Tafilah', "Ma'an", 'Aqaba'];
const ORG_ONE = ['name', 'nameAr', 'website', 'officialEmail', 'registrationRef', 'city'] as const;
const ORG_TWO = ['representativeName', 'representativePosition', 'contactEmail'] as const;
type OrgField = (typeof ORG_ONE)[number] | (typeof ORG_TWO)[number];

export function RegisterOrganization() {
  const { t, i18n } = useTranslation('public');
  const errorText = useErrorText();
  const asked = new URLSearchParams(useSearch()).get('type');
  const [type, setType] = useKept<'university' | 'company'>('org.type', asked === 'university' ? 'university' : 'company');
  const [v, setV] = useKept<Record<OrgField, string>>('org.values', { name: '', nameAr: '', website: '', officialEmail: '', registrationRef: '', city: '', representativeName: '', representativePosition: '', contactEmail: '' });
  const [step, setStep] = useKept<1 | 2 | 3>('org.step', 1);
  const [sure, setSure] = useKept('org.sure', false);
  const [tried, setTried] = useState(false);
  const register = useAction(api.public.registerOrganization);
  const problem = (k: OrgField) => (!v[k].trim() ? t('core:required') : /Email$/.test(k) && !isEmail(v[k]) ? t('emailInvalid') : undefined);
  const field = (k: OrgField) => ({ value: v[k], error: tried ? problem(k) : undefined, maxLength: k === 'registrationRef' ? 100 : k.startsWith('representative') ? 120 : 200, onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });
  const go = (n: 1 | 2 | 3) => { setTried(false); setStep(n); window.scrollTo(0, 0); };
  const submit = () => {
    setTried(true);
    if (step === 1) { if (!ORG_ONE.some(problem)) go(2); return; }
    if (!ORG_TWO.some(problem) && sure) register.mutate({ body: { type, ...v } }, { onSuccess: () => go(3) });
  };
  if (step === 3) return <ConfirmEmail email={v.contactEmail} steps={{ flow: 'org', now: 3 }} onChange={() => go(2)} />;
  const names = [<Input key="en" label={t('org.nameEn')} dir="ltr" {...field('name')} />, <Input key="ar" label={t('org.nameAr')} dir="rtl" {...field('nameAr')} />];
  return (
    <Frame title={t(step === 1 ? 'org.title' : 'org.repTitle')} steps={{ flow: 'org', now: step }} wide>
      <div className="flex flex-col gap-6">
        <Heading title={t(step === 1 ? 'org.title' : 'org.repTitle')} text={t(step === 1 ? 'org.text' : 'org.repText')} />
        {register.error && <Alert tone="error">{errorText(register.error)}</Alert>}
        <Form onSubmit={submit}>
          {step === 1 ? (
            <>
              <div className="flex flex-col gap-1.5"><span className="font-medium">{t('org.type')}</span><Tabs<"university" | "company"> value={type} onChange={setType} items={[{ value: "university", label: t('org.university') }, { value: "company", label: t("org.company") }]} /></div>
              <div className="grid items-start gap-[18px] lg:grid-cols-2 lg:gap-x-5">
                {i18n.language === 'ar' ? names.reverse() : names}
                <Input label={t('org.website')} type="url" autoComplete="url" {...field('website')} />
                <Input label={t('org.officialEmail')} type="email" hint={t('org.officialEmailHint')} {...field('officialEmail')} />
                <Input label={t('org.ref')} dir="ltr" className="rtl:text-right" {...field('registrationRef')} />
                <Select label={t('org.city')} {...field('city')}><option value="">{t('org.chooseCity')}</option>{CITIES.map((c) => <option key={c} value={c}>{t(`cities.${c}`)}</option>)}</Select>
              </div>
              <Button type="submit" className="max-lg:w-full lg:self-start">{t('core:continue')}</Button>
            </>
          ) : (
            <>
              <div className="grid items-start gap-[18px] lg:grid-cols-2 lg:gap-x-5"><Input label={t('fullName')} autoComplete="name" {...field('representativeName')} /><Input label={t('org.position')} autoComplete="organization-title" {...field('representativePosition')} /></div>
              <Input label={t('org.workEmail')} type="email" autoComplete="email" hint={t('org.workEmailHint')} {...field('contactEmail')} />
              <div><Checkbox label={t('org.authorized')} checked={sure} onChange={(e) => setSure(e.target.checked)} />{tried && !sure && <p role="alert" className="text-sm text-danger">{t('org.authorizedMissing')}</p>}</div>
              <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={register.isPending}>{t('org.send')}</Button><Button variant="text" onClick={() => go(1)}>{t('core:back')}</Button></div>
            </>
          )}
        </Form>
      </div>
    </Frame>
  );
}

export function RegisterStudent() {
  const { t } = useTranslation('public');
  const errorText = useErrorText();
  const universities = useApi(api.public.universities);
  const [v, setV] = useKept('student.values', { name: '', email: '', universityId: '', majorId: '' });
  const [sent, setSent] = useKept('student.sent', false);
  const [tried, setTried] = useState(false);
  const register = useAction(api.public.registerStudent);
  const wrongDomain = register.error?.code === 'wrong_domain';
  const missing = (k: keyof typeof v) => (tried && !v[k].trim() ? t('core:required') : undefined);
  const submit = () => { setTried(true); if (v.name.trim() && isEmail(v.email) && v.universityId && v.majorId) register.mutate({ body: v }, { onSuccess: () => setSent(true) }); };
  if (sent) return <ConfirmEmail email={v.email} steps={{ flow: 'student', now: 2 }} onChange={() => setSent(false)} />;
  return (
    <Frame title={t('student.title')} steps={{ flow: 'student', now: 1 }} wide>
      <div className="flex flex-col gap-6">
        <Heading title={t('student.title')} text={t('student.text')} />
        <Query q={universities}>
          {(list) => !list.length ? <EmptyState title={t('student.none')} text={t('student.noneText')} action={<LinkButton href="/">{t('goHome')}</LinkButton>} /> : (
            <>
              {register.error && !wrongDomain && <Alert tone="error">{errorText(register.error)}</Alert>}
              <Form onSubmit={submit}>
                <div className="grid items-start gap-[18px] lg:grid-cols-2 lg:gap-x-5">
                  <Input label={t('fullName')} autoComplete="name" maxLength={120} error={missing('name')} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} />
                  <Input label={t('student.email')} type="email" autoComplete="email" hint={t('student.emailHint')} error={tried && !isEmail(v.email) ? t('emailInvalid') : wrongDomain ? errorText(register.error) : undefined} value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} />
                  <Select label={t('student.university')} hint={t('student.universityHint')} error={missing('universityId')} value={v.universityId} onChange={(e) => setV({ ...v, universityId: e.target.value, majorId: '' })}>
                    <option value="">{t('student.chooseUniversity')}</option>{list.map((u) => <option key={u.id} value={u.id}>{localName(u)}</option>)}
                  </Select>
                  <Select label={t('student.major')} disabled={!v.universityId} error={missing('majorId')} value={v.majorId} onChange={(e) => setV({ ...v, majorId: e.target.value })}>
                    <option value="">{t('student.chooseMajor')}</option>{list.find((u) => u.id === v.universityId)?.majors.map((m) => <option key={m.id} value={m.id}>{localName(m)}</option>)}
                  </Select>
                </div>
                <Button type="submit" busy={register.isPending} className="max-lg:w-full lg:self-start">{t('student.send')}</Button>
              </Form>
            </>
          )}
        </Query>
      </div>
    </Frame>
  );
}

// A link works once, so one page visit sends one request even if the page is drawn again.
const confirmations = new Map<string, Promise<{ kind: 'student' | 'organization' }>>();
export function VerifyEmail() {
  const { t } = useTranslation('public');
  const errorText = useErrorText();
  const token = new URLSearchParams(useSearch()).get('token') ?? '';
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{ kind?: 'student' | 'organization'; error?: unknown }>({});
  useEffect(() => {
    if (!token) return;
    let active = true;
    setState({});
    if (!confirmations.has(token)) confirmations.set(token, call(api.auth.verifyEmail, { body: { token } }));
    confirmations.get(token)!.then((r) => { if (active) setState({ kind: r.kind }); }, (error: unknown) => { if (active) setState({ error }); });
    return () => { active = false; };
  }, [token, attempt]);
  if (state.kind) {
    const org = state.kind === 'organization';
    return <Frame title={t('confirmed.title')} steps={org ? { flow: 'org', now: 4 } : { flow: 'student', now: 3 }}><MessagePage icon="check" tone="success" title={t('confirmed.title')} actions={<LinkButton href="/" variant="secondary">{t('home')}</LinkButton>}><p>{t(org ? 'confirmed.org' : 'confirmed.student')}</p></MessagePage></Frame>;
  }
  if (!token || (state.error instanceof ApiError && state.error.status < 429)) return <Frame title={t('expired.title')}><MessagePage icon="clock" tone="warning" title={t('expired.title')} actions={<LinkButton href="/register">{t('getStarted')}</LinkButton>}><p>{t('expired.verifyText')}</p></MessagePage></Frame>;
  if (state.error) return <Frame title={t('core:failedTitle')}><MessagePage icon="warning" tone="error" title={t('core:failedTitle')} actions={<Button onClick={() => { confirmations.delete(token); setAttempt(attempt + 1); }}>{t('core:retry')}</Button>}><p>{errorText(state.error)}</p></MessagePage></Frame>;
  return <Frame title={t('confirm.title')}><Loading /></Frame>;
}
