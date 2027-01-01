import { useState } from 'react';
import { Redirect, useSearch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api } from '@workspace/contracts';
import { toast } from '@/components/m/toast';
import { Alert, Button, Input, LinkButton, MessagePage, Status, TextLink } from '@/components/m/ui';
import { useAction } from '@/lib/api';
import { useSession } from '@/lib/session';
import { isEmail, useErrorText, useKept } from '@/areas/shared/common';
import { Form, Frame, Heading, PasswordFields, passwordProblem, SupportEmail, supportEmail } from './Frame';

/** Full page load after sign in, so that no data of an earlier session stays. Only paths inside Masar are followed. */
export const enter = (next?: string | null) => window.location.assign(import.meta.env.BASE_URL + ((next ?? '').replace(/^[/\\]+/, '') || 'home'));

export function SignIn() {
  const { t } = useTranslation('public');
  const errorText = useErrorText();
  const next = new URLSearchParams(useSearch()).get('next');
  const { me } = useSession();
  const [email, setEmail] = useKept('signin.email', '');
  const [password, setPassword] = useState('');
  const [tried, setTried] = useState(false);
  const login = useAction(api.auth.login);
  const submit = () => {
    setTried(true);
    if (isEmail(email) && password) login.mutate({ body: { email, password } }, { onSuccess: () => enter(next) });
  };
  if (me && login.isIdle) return <Redirect to={next?.startsWith('/') ? next : '/home'} />;
  if (login.error?.code === 'account_disabled') {
    return (
      <Frame title={t('off.title')}>
        <MessagePage icon="lock" tone="warning" title={t('off.title')} actions={<Button variant="secondary" onClick={() => { login.reset(); setPassword(''); setTried(false); }}>{t('backToSignIn')}</Button>}>
          <p>{t('off.text')}</p>{supportEmail && <p>{t('off.write')} <SupportEmail /></p>}
        </MessagePage>
      </Frame>
    );
  }
  return (
    <Frame title={t('signIn')}>
      <div className="flex flex-col gap-6">
        <Heading title={t('signIn')} text={t('signin.text')} />
        {login.error && <Alert tone="error">{errorText(login.error)}</Alert>}
        <Form onSubmit={submit}>
          <Input type="email" autoComplete="username" placeholder="name@university.example" label={t('email')} error={tried && !isEmail(email) ? t('emailInvalid') : undefined} value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input type="password" autoComplete="current-password" maxLength={128} label={t('password')} error={tried && !password ? t('core:required') : undefined} value={password} onChange={(e) => setPassword(e.target.value)} />
          <p><TextLink href="/forgot">{t('signin.forgot')}</TextLink></p>
          <Button type="submit" block busy={login.isPending || login.isSuccess}>{t('signIn')}</Button>
        </Form>
        <p>{t('signin.new')} <TextLink href="/register">{t('getStarted')}</TextLink></p>
      </div>
    </Frame>
  );
}

export function Forgot() {
  const { t } = useTranslation('public');
  const errorText = useErrorText();
  const [email, setEmail] = useKept('forgot.email', '');
  const [sent, setSent] = useKept('forgot.sent', false);
  const [tried, setTried] = useState(false);
  const forgot = useAction(api.auth.forgot);
  const send = (again: boolean) => {
    setTried(true);
    if (isEmail(email)) forgot.mutate({ body: { email } }, { onSuccess: () => { setSent(true); if (again) toast(t('forgot.againDone')); } });
  };
  const error = forgot.error && <Alert tone="error">{errorText(forgot.error)}</Alert>;
  if (sent) {
    return (
      <Frame title={t('forgot.sentTitle')}>
        <MessagePage icon="mail" title={t('forgot.sentTitle')} actions={<><Button variant="secondary" busy={forgot.isPending} onClick={() => send(true)}>{t('forgot.again')}</Button><TextLink href="/sign-in">{t('backToSignIn')}</TextLink></>}>
          <p className="font-medium break-all"><bdi dir="ltr">{email}</bdi></p><p>{t('forgot.sentText')}</p>{error}
        </MessagePage>
      </Frame>
    );
  }
  return (
    <Frame title={t('forgot.title')}>
      <div className="flex flex-col gap-6">
        <p><TextLink href="/sign-in">{t('backToSignIn')}</TextLink></p>
        <Heading title={t('forgot.title')} text={t('forgot.text')} />
        {error}
        <Form onSubmit={() => send(false)}>
          <Input type="email" autoComplete="username" placeholder="name@university.example" label={t('email')} error={tried && !isEmail(email) ? t('emailInvalid') : undefined} value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit" block busy={forgot.isPending}>{t('forgot.send')}</Button>
        </Form>
      </div>
    </Frame>
  );
}

/** One form for a forgotten password (reset) and for the first password after an approval (activate). */
export function SetPassword({ kind }: { kind: 'reset' | 'activate' }) {
  const { t } = useTranslation('public');
  const errorText = useErrorText();
  const token = new URLSearchParams(useSearch()).get('token') ?? '';
  const [value, setValue] = useState({ password: '', repeat: '' });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useKept(`password.done.${token}`, false);
  const save = useAction(kind === 'reset' ? api.auth.reset : api.public.activate);
  if (done) return <Frame title={t(`${kind}.doneTitle`)}><MessagePage icon="check" tone="success" title={t(`${kind}.doneTitle`)} actions={<LinkButton href="/sign-in">{t('signIn')}</LinkButton>}><p>{t(`${kind}.doneText`)}</p></MessagePage></Frame>;
  if (!token || save.error?.code === 'link_expired') return <Frame title={t('expired.title')}><MessagePage icon="clock" tone="warning" title={t('expired.title')} actions={<LinkButton href="/forgot">{t('expired.again')}</LinkButton>}><p>{t('expired.text')}</p></MessagePage></Frame>;
  const weak = save.error?.code === 'weak_password';
  const submit = () => { setTried(true); if (!passwordProblem(value)) save.mutate({ body: { token, password: value.password } }, { onSuccess: () => setDone(true) }); };
  return (
    <Frame title={t(`${kind}.title`)}>
      <div className="flex flex-col gap-6">
        {kind === 'activate' && <Status tone="success">{t('activate.approved')}</Status>}
        <Heading title={t(`${kind}.title`)} text={kind === 'activate' ? t('activate.text') : undefined} />
        {save.error && !weak && <Alert tone="error">{errorText(save.error)}</Alert>}
        <Form onSubmit={submit}>
          <PasswordFields value={value} onChange={setValue} tried={tried} serverError={weak ? errorText(save.error) : undefined} />
          <Button type="submit" block busy={save.isPending}>{t(kind === 'reset' ? 'reset.save' : 'activate.button')}</Button>
        </Form>
      </div>
    </Frame>
  );
}
