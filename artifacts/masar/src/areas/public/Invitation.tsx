import { useState } from 'react';
import { useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type InvitationInfo } from '@workspace/contracts';
import { Alert, Button, Input, LinkButton, MessagePage, Query, Select } from '@/components/m/ui';
import { useAction, useApi } from '@/lib/api';
import { localName } from '@/lib/format';
import { IconTile, useErrorText, useKept } from '@/areas/shared/common';
import { Form, Frame, Heading, PasswordFields, passwordProblem } from './Frame';
import { enter } from './SignIn';

function Closed({ used }: { used?: boolean }) {
  const { t } = useTranslation('public');
  const title = t(used ? 'invite.usedTitle' : 'invite.closedTitle');
  return <MessagePage icon={used ? 'check' : 'clock'} tone={used ? 'info' : 'warning'} title={title} actions={<LinkButton href="/sign-in">{t('invite.goSignIn')}</LinkButton>}><p>{t(used ? 'invite.usedText' : 'invite.closedText')}</p></MessagePage>;
}

function Accept({ token, info }: { token: string; info: InvitationInfo }) {
  const { t } = useTranslation('public');
  const errorText = useErrorText();
  const student = info.type === 'student';
  const existing = info.existingAccount;
  const [name, setName] = useKept(`invite.name.${token}`, info.name ?? '');
  const [majorId, setMajorId] = useKept(`invite.major.${token}`, info.majorId ?? '');
  const [value, setValue] = useState({ password: '', repeat: '' });
  const [tried, setTried] = useState(false);
  const accept = useAction(api.public.acceptInvitation);
  const login = useAction(api.auth.login);
  const signIn = () => login.mutate({ body: { email: info.email, password: value.password } }, { onSuccess: () => enter(), onError: () => enter('sign-in') });
  const submit = () => {
    setTried(true);
    if (student && !majorId) return;
    if (existing ? !value.password : !name.trim() || passwordProblem(value)) return;
    accept.mutate({ params: { token }, body: { name: name.trim() || undefined, password: value.password, majorId: majorId || undefined } }, { onSuccess: signIn });
  };
  const code = accept.error?.code;
  if (code === 'link_expired') return <Closed />;
  const inField = code === 'weak_password' || code === 'wrong_password';
  const role = student ? t('invite.studentAccount') : info.role ? t(existing ? 'invite.newRole' : 'invite.role', { role: t(`core:role.${info.role}`) }) : null;
  return (
    <div className="flex flex-col gap-6">
      <Heading title={t(existing ? 'invite.existing' : student ? 'invite.student' : 'invite.staff')} text={existing ? t('invite.existingText') : undefined} />
      <div className="flex items-center gap-4 rounded-2xl border border-line p-4"><IconTile icon={student || info.role?.startsWith('university') ? 'university' : 'organization'} /><span><strong className="block font-medium">{info.organization ? localName(info.organization) : t('core:platform')}</strong>{role && <span className="text-calypso">{role}</span>}</span></div>
      {accept.error && !inField && <Alert tone="error">{errorText(accept.error)}</Alert>}
      <Form onSubmit={submit}>
        <Input type="email" autoComplete="username" readOnly label={t(student ? 'student.email' : 'email')} hint={t('invite.emailHint')} value={info.email} />
        {!existing && <Input label={t('fullName')} autoComplete="name" maxLength={120} error={tried && !name.trim() ? t('core:required') : undefined} value={name} onChange={(e) => setName(e.target.value)} />}
        {student && <Select label={t('student.major')} hint={t('invite.majorHint')} error={tried && !majorId ? t('core:required') : undefined} value={majorId} onChange={(e) => setMajorId(e.target.value)}><option value="">{t('student.chooseMajor')}</option>{info.majors.map((m) => <option key={m.id} value={m.id}>{localName(m)}</option>)}</Select>}
        {existing
          ? <Input type="password" autoComplete="current-password" maxLength={128} label={t('password')} error={tried && !value.password ? t('core:required') : inField ? errorText(accept.error) : undefined} value={value.password} onChange={(e) => setValue({ password: e.target.value, repeat: '' })} />
          : <PasswordFields value={value} onChange={setValue} tried={tried} serverError={inField ? errorText(accept.error) : undefined} />}
        <Button type="submit" block busy={accept.isPending || accept.isSuccess}>{t(existing ? 'invite.acceptExisting' : 'invite.accept')}</Button>
      </Form>
    </div>
  );
}

export function Invitation() {
  const { t } = useTranslation('public');
  const { token = '' } = useParams<{ token: string }>();
  // Read once: accepting changes the status, and the form must stay until the person is signed in.
  const q = useApi(api.public.invitation, { params: { token } }, { staleTime: Infinity, retry: false });
  const [first, setFirst] = useState<InvitationInfo | null>(null);
  if (q.data && !first) setFirst(q.data);
  const title = first?.existingAccount ? 'invite.existing' : first?.type === 'student' ? 'invite.student' : 'invite.staff';
  return (
    <Frame title={t(title)}>
      {first ? (first.status === 'open' ? <Accept token={token} info={first} /> : <Closed used={first.status === 'used'} />)
        : q.error?.status === 404 ? <Closed /> : <Query q={q}>{() => null}</Query>}
    </Frame>
  );
}
