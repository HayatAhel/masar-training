import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { api } from '@workspace/contracts';
import type { IconName } from '@/components/m/Icon';
import { Icon } from '@/components/m/Icon';
import { Page } from '@/components/m/Page';
import { toast } from '@/components/m/toast';
import { Alert, Avatar, Button, Card, Details, Dialog, Input, Status, Tabs } from '@/components/m/ui';
import { useAction } from '@/lib/api';
import { localName } from '@/lib/format';
import { useSession } from '@/lib/session';
import { IconTile, useErrorText } from './common';

const Row = ({ icon, title, text, children }: { icon: IconName; title: string; text: string; children: ReactNode }) => (
  <div className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0"><IconTile icon={icon} /><div className="min-w-40 grow basis-0"><h3>{title}</h3><p className="text-sm lg:text-base">{text}</p></div>{children}</div>
);

function PasswordDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const [v, setV] = useState({ current: '', next: '', repeat: '' });
  const [tried, setTried] = useState(false);
  const change = useAction(api.auth.changePassword);
  const close = () => { setV({ current: '', next: '', repeat: '' }); setTried(false); change.reset(); onClose(); };
  const short = v.next.length < 15 || v.next.length > 128;
  const code = change.error?.code;
  const save = () => {
    setTried(true);
    if (v.current && !short && v.next === v.repeat) change.mutate({ body: { current: v.current, next: v.next } }, { onSuccess: () => { toast(t('core:saved')); close(); } });
  };
  const field = (k: keyof typeof v) => ({ type: 'password', maxLength: 128, value: v[k], autoComplete: k === 'current' ? 'current-password' : 'new-password', onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }), onKeyDown: (e: { key: string }) => { if (e.key === 'Enter') save(); } });
  return (
    <Dialog open={open} onClose={close} title={t('account.change')} footer={<><Button busy={change.isPending} onClick={save}>{t('account.savePassword')}</Button><Button variant="secondary" onClick={close}>{t('core:cancel')}</Button></>}>
      {code && code !== 'wrong_password' && code !== 'weak_password' && <Alert tone="error">{errorText(change.error)}</Alert>}
      <Input label={t('account.current')} error={tried && !v.current ? t('core:required') : code === 'wrong_password' ? errorText(change.error) : undefined} {...field('current')} />
      <Input label={t('account.next')} hint={t('account.hint')} error={tried && short ? t('account.short') : code === 'weak_password' ? errorText(change.error) : undefined} {...field('next')} />
      <Input label={t('account.repeat')} error={tried && !short && v.next !== v.repeat ? t('account.mismatch') : undefined} {...field('repeat')} />
    </Dialog>
  );
}

export function Account() {
  const { t, i18n } = useTranslation('shared');
  const errorText = useErrorText();
  const { me, context } = useSession();
  const [name, setName] = useState(me!.user.name);
  const [dialog, setDialog] = useState(false);
  const update = useAction(api.auth.updateMe);
  const language = useAction(api.auth.updateMe);
  const student = context!.role === 'student' ? me!.student : null;
  const save = () => { if (name.trim()) update.mutate({ body: { name: name.trim() } }, { onSuccess: () => toast(t('core:saved')) }); };
  const choose = (lang: 'en' | 'ar') => {
    localStorage.setItem('masar.lang.chosen', '1');
    void i18n.changeLanguage(lang);
    language.mutate({ body: { language: lang } });
  };
  return (
    <Page title={t('core:accountSettings')}>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-4"><Avatar name={me!.user.name} size={72} /><div className="min-w-0"><h2 dir="auto" className="text-xl break-words">{me!.user.name}</h2><p className="text-calypso">{t(`core:role.${context!.role}`)}</p></div></div>
          <form noValidate onSubmit={(e) => { e.preventDefault(); save(); }} className="flex flex-col gap-4">
            <Input label={t('account.nameShown')} maxLength={120} autoComplete="name" error={name.trim() ? undefined : t('core:required')} value={name} onChange={(e) => setName(e.target.value)} />
            <Input type="email" label={t('account.email')} hint={t('account.emailHint')} readOnly value={me!.user.email} />
            {update.error && <Alert tone="error">{errorText(update.error)}</Alert>}
            <Button type="submit" busy={update.isPending} className="max-lg:w-full lg:self-start">{t('core:saveChanges')}</Button>
          </form>
        </Card>
        {student ? (
          <Card title={t('account.record')}>
            <Details rows={[
              [t('account.university'), localName(student.university)], [t('account.major'), localName(student.major)],
              [t('account.number'), student.studentNumber ? <bdi dir="ltr">{student.studentNumber}</bdi> : '—'],
              [t('account.recordStatus'), <Status tone={student.majorConfirmed ? 'success' : 'warning'}>{t(student.majorConfirmed ? 'account.active' : 'account.toConfirm')}</Status>],
            ]} />
            <p className="flex items-start gap-3 rounded-[10px] bg-info-bg px-4 py-3.5 text-info"><Icon name="lock" className="mt-1" />{t('account.recordNote')}</p>
          </Card>
        ) : (
          <Card title={t('account.roles')}>
            <ul className="divide-y divide-line">
              {me!.contexts.map((c) => <li key={c.key} className="flex items-center justify-between gap-3 py-3"><span><span className="block font-medium">{t(`core:role.${c.role}`)}</span><span className="text-sm text-calypso">{c.organization ? localName(c.organization) : c.role === 'student' && me!.student ? localName(me!.student.university) : t('core:platform')}</span></span><Status tone="success">{t('account.active')}</Status></li>)}
            </ul>
            {context!.organization && <p>{t('account.rolesNote')}</p>}
          </Card>
        )}
      </div>
      <Card title={t('account.settings')}>
        <div className="divide-y divide-line">
          <Row icon="messages" title={t('account.language')} text={t('account.languageText')}><Tabs<'en' | 'ar'> value={i18n.language === 'ar' ? 'ar' : 'en'} onChange={choose} items={[{ value: 'en', label: 'English' }, { value: 'ar', label: 'العربية' }]} /></Row>
          <Row icon="lock" title={t('account.password')} text={t('account.passwordText')}><Button variant="secondary" onClick={() => setDialog(true)}>{t('account.change')}</Button></Row>
        </div>
        {language.error && <Alert tone="error">{errorText(language.error)}</Alert>}
      </Card>
      <PasswordDialog open={dialog} onClose={() => setDialog(false)} />
    </Page>
  );
}
