import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type OrgRole, type StaffRow } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Alert, Button, Card, Checkbox, Dialog, EmptyState, Input, LinkButton, MessagePage, Query, Status, Table, TextArea, TextLink, type Tone } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { ApiError, useAction, useApi } from '@/lib/api';
import { useSession } from '@/lib/session';
import { localName } from '@/lib/format';
import { BEFORE, Email, Head, Row, Rows, TRAINING, useErrorText, useTried } from './shared';

const TONE: Record<StaffRow['status'], Tone> = { active: 'success', invited: 'warning', suspended: 'warning', revoked: 'neutral' };
const ROLES: OrgRole[] = ['company_supervisor', 'company_coordinator'];
export const StaffStatus = ({ s }: { s: StaffRow['status'] }) => { const { t } = useTranslation('company'); return <Status tone={TONE[s]}>{t(`staffStatus.${s}`)}</Status>; };

function InvitationActions({ s }: { s: StaffRow }) {
  const { t } = useTranslation('company');
  const revoke = useAction(api.staff.revokeInvitation);
  const invite = useAction(api.staff.invite);
  const error = useErrorText();
  const busy = revoke.isPending || invite.isPending;
  const params = { id: s.invitationId! };
  const fail = (e: ApiError) => toast(error(e)!);
  // An open invitation is replaced, so only the newest link works.
  const again = () => revoke.mutate({ params }, { onError: fail, onSuccess: () => invite.mutate({ body: { email: s.person.email, name: s.person.name || s.person.email, roles: s.roles.slice(0, 1) } }, { onError: fail, onSuccess: () => toast(t('sentToast')) }) });
  return <span className="inline-flex flex-wrap justify-end gap-1"><Button variant="text" compact busy={busy} onClick={() => revoke.mutate({ params }, { onError: fail, onSuccess: () => toast(t('staff.invitationCancelled')) })}>{t('staff.cancelInvitation')}</Button><Button variant="secondary" compact busy={busy} onClick={again}>{t('staff.again')}</Button></span>;
}
export function Staff() {
  const { t } = useTranslation('company');
  const q = useApi(api.staff.list);
  return (
    <Page title={t('core:nav.staff')} actions={<LinkButton href="/staff/invite" icon="plus">{t('staff.invite')}</LinkButton>}>
      <Query q={q}>{(rows) => (
        <Table rows={rows.filter((s) => s.status !== 'revoked')} rowKey={(s) => s.membershipId ?? s.invitationId ?? s.person.id} empty={<EmptyState title={t('staff.empty')} text={t('staff.emptyText')} />}
          columns={[
            { head: t('name'), cell: (s) => (s.status === 'invited' ? <Email>{s.person.email}</Email> : <span dir="auto">{s.person.name}</span>) },
            { head: t('role'), cell: (s) => s.roles.map((r) => t(`core:role.${r}`)).join(t('comma')) || '—' },
            { head: t('core:nav.trainees'), cell: (s) => (s.roles.includes('company_supervisor') ? s.studentsNow : t('none')) },
          ]}
          status={{ head: t('status'), cell: (s) => <StaffStatus s={s.status} /> }}
          action={(s) => (s.membershipId ? <TextLink href={`/staff/${s.membershipId}`} label={`${t('core:open')}: ${s.person.name}`}>{t('core:open')}</TextLink> : s.invitationId ? <InvitationActions s={s} /> : null)} />
      )}</Query>
    </Page>
  );
}

export function InviteStaff() {
  const { t } = useTranslation('company');
  const [, navigate] = useLocation();
  const a = useAction(api.staff.invite);
  const error = useErrorText();
  const { tried, fail } = useTried();
  const [f, setF] = useState({ email: '', name: '', role: 'company_supervisor' as OrgRole });
  const validEmail = /^\S+@\S+\.\S+$/.test(f.email.trim());
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validEmail || !f.name.trim()) return fail();
    a.mutate({ body: { email: f.email.trim(), name: f.name.trim(), roles: [f.role] } }, { onSuccess: () => { toast(t('sentToast')); navigate('/staff'); } });
  };
  return (
    <Page title={t('staff.invite')} back="/staff">
      <Card className="w-full max-w-[640px]">
        <form noValidate onSubmit={submit} className="flex flex-col gap-4">
          <Input label={t('name')} maxLength={120} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} error={tried && !f.name.trim() ? t('core:required') : undefined} />
          <Input type="email" label={t('staff.workEmail')} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} error={tried && !validEmail ? t('emailError') : undefined} />
          <fieldset className="flex flex-col gap-1"><legend className="font-medium">{t('role')}</legend>
            {ROLES.map((r) => <Checkbox key={r} type="radio" name="role" checked={f.role === r} onChange={() => setF({ ...f, role: r })} label={<><span className="block font-medium">{t(`core:role.${r}`)}</span><span className="block text-sm text-calypso">{t(`staff.about.${r}`)}</span></>} />)}
          </fieldset>
          <p className="text-sm text-calypso">{t('staff.both')}</p>
          {a.error && <Alert tone="error">{error(a.error)}</Alert>}
          <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={a.isPending}>{t('staff.send')}</Button><LinkButton href="/staff" variant="secondary">{t('core:cancel')}</LinkButton></div>
        </form>
      </Card>
    </Page>
  );
}

function StopAccess({ s, open, onClose }: { s: StaffRow; open: boolean; onClose: () => void }) {
  const { t } = useTranslation('company');
  const [, navigate] = useLocation();
  const a = useAction(api.staff.revoke);
  const error = useErrorText();
  const { tried, fail } = useTried();
  const [emergency, setEmergency] = useState(false);
  const [reason, setReason] = useState('');
  const blocked = s.studentsNow > 0 || a.error?.code === 'has_students';
  const canStop = !blocked || emergency;
  const stop = () => (reason.trim() ? a.mutate({ params: { id: s.membershipId! }, body: { reason: reason.trim(), emergency: blocked } }, { onSuccess: () => { toast(t('staff.stopped')); navigate('/staff'); } }) : fail());
  return (
    <Dialog open={open} onClose={onClose} title={s.studentsNow ? t('staff.still', { name: s.person.name, count: s.studentsNow }) : t('staff.stopTitle')}
      footer={<>{canStop ? <Button busy={a.isPending} onClick={stop}>{t('staff.stop')}</Button> : <LinkButton href="/trainees">{t('staff.change')}</LinkButton>}<Button variant="secondary" onClick={onClose}>{t(canStop ? 'core:cancel' : 'core:close')}</Button></>}>
      <p>{t(blocked ? 'staff.stillText' : 'staff.stopText')}</p>
      {blocked && <Checkbox label={t('staff.emergency')} checked={emergency} onChange={(e) => setEmergency(e.target.checked)} />}
      {canStop && <TextArea label={t('reason')} maxLength={1000} value={reason} onChange={(e) => setReason(e.target.value)} error={tried && !reason.trim() ? t('core:required') : undefined} />}
      {a.error && <Alert tone="error">{error(a.error)}</Alert>}
    </Dialog>
  );
}
function Member({ s }: { s: StaffRow }) {
  const { t } = useTranslation('company');
  const { me } = useSession();
  const placements = useApi(api.placements.list);
  const add = useAction(api.staff.addRole);
  const remove = useAction(api.staff.removeRole);
  const error = useErrorText();
  const [roles, setRoles] = useState(s.roles);
  const [stop, setStop] = useState(false);
  const [failure, setFailure] = useState<ApiError | null>(null);
  const self = me!.user.id === s.person.id;
  const params = { id: s.membershipId! };
  const save = async () => {
    setFailure(null);
    try {
      for (const role of roles.filter((r) => !s.roles.includes(r))) await add.mutateAsync({ params, body: { role } });
      for (const role of s.roles.filter((r) => !roles.includes(r))) await remove.mutateAsync({ params, body: { role } });
      toast(t('core:saved'));
    } catch (e) { setFailure(e as ApiError); }
  };
  const trainees = placements.data?.filter((p) => p.companySupervisor === s.person.name && [...BEFORE, ...TRAINING].includes(p.status)) ?? [];
  return (
    <>
      <Columns
        main={<Card>
          <Head name={s.person.name} detail={<Email>{s.person.email}</Email>} status={<StaffStatus s={s.status} />} />
          <fieldset><legend className="font-medium">{t('staff.roles')}</legend>
            {ROLES.map((r) => <Checkbox key={r} label={t(`core:role.${r}`)} checked={roles.includes(r)} disabled={self && r === 'company_coordinator'} onChange={(e) => setRoles(e.target.checked ? [...roles, r] : roles.filter((x) => x !== r))} />)}
          </fieldset>
          {!roles.length && <p className="text-sm text-danger">{t('staff.oneRole')}</p>}
          {failure && <Alert tone="error">{error(failure)}</Alert>}
          <div className="flex flex-col gap-3 lg:flex-row"><Button disabled={!roles.length} busy={add.isPending || remove.isPending} onClick={() => void save()}>{t('staff.saveRoles')}</Button>{!self && <Button variant="text" onClick={() => setStop(true)}>{t('staff.stop')}</Button>}</div>
        </Card>}
        side={<Card title={`${t('core:nav.trainees')} (${s.studentsNow})`}>
          <Query q={placements}>{() => (trainees.length ? <Rows>{trainees.map((p) => <Row key={p.id} title={p.student.name} detail={localName(p.university)}><TextLink href={`/trainees/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink></Row>)}</Rows> : <p className="text-calypso">{t('staff.noTrainees')}</p>)}</Query>
        </Card>} />
      <StopAccess s={s} open={stop} onClose={() => setStop(false)} />
    </>
  );
}
export function StaffMember() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.staff.list);
  return (
    <Page title={t('staff.member')} back="/staff">
      <Query q={q}>{(rows) => {
        const s = rows.find((x) => x.membershipId === id);
        return s ? <Member key={s.membershipId} s={s} /> : <MessagePage icon="search" title={t('core:notFoundTitle')}><p>{t('core:notFoundText')}</p></MessagePage>;
      }}</Query>
    </Page>
  );
}
