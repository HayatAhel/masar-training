import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type OrgRole, type StaffRow } from '@workspace/contracts';
import { Alert, Button, Card, Checkbox, ConfirmDialog, Dialog, EmptyState, Input, LinkButton, MessagePage, Query, Status, Table, TextArea, TextLink, type Tone } from '@/components/m/ui';
import { Columns, Page } from '@/components/m/Page';
import { useSession } from '@/lib/session';
import { useApi } from '@/lib/api';
import { localName } from '@/lib/format';
import { COMMITTED, ErrorNote, PersonHead, Row, Rows, useAct } from './shared';

const ROLES: OrgRole[] = ['university_supervisor', 'university_coordinator'];
const TONE: Record<StaffRow['status'], Tone> = { active: 'success', invited: 'warning', revoked: 'neutral', suspended: 'error' };
const StaffStatus = ({ s }: { s: StaffRow['status'] }) => { const { t } = useTranslation('university'); return <Status tone={TONE[s]}>{t(`staffStatus.${s}`)}</Status>; };

export function StaffPage() {
  const { t, i18n } = useTranslation('university');
  const q = useApi(api.staff.list);
  const revoke = useAct(api.staff.revokeInvitation, true);
  const roles = (r: StaffRow) => r.roles.map((x) => t(`core:role.${x}`)).join(i18n.language === 'ar' ? '، ' : ', ');
  return (
    <Page title={t('staff')} actions={<LinkButton href="/staff/invite" icon="plus">{t('inviteStaff')}</LinkButton>}>
      <Query q={q}>{(rows) => (
        <Table rows={rows} rowKey={(r) => r.membershipId ?? r.invitationId ?? r.person.email} empty={<EmptyState title={t('noStaff')} text={t('noStaffText')} />}
          columns={[{ head: t('name'), cell: (r) => <><span dir="auto">{r.person.name || r.person.email}</span>{r.status === 'invited' && r.person.name && <bdi dir="ltr" className="block text-sm font-normal break-all text-calypso">{r.person.email}</bdi>}</> }, { head: t('role'), cell: roles }, { head: t('students'), cell: (r) => (r.roles.includes('university_supervisor') && r.status !== 'invited' ? r.studentsNow : '—') }]}
          status={{ head: t('status'), cell: (r) => <StaffStatus s={r.status} /> }}
          action={(r) => r.membershipId ? <TextLink href={`/staff/${r.membershipId}`} label={`${t('core:open')}: ${r.person.name}`}>{t('core:open')}</TextLink>
            : r.invitationId ? <Button variant="text" compact className="px-0" busy={revoke.busy} aria-label={`${t('cancelInvitation')}: ${r.person.email}`} onClick={() => revoke.run({ params: { id: r.invitationId! } }, t('cancelled'))}>{t('cancelInvitation')}</Button> : null} />
      )}</Query>
    </Page>
  );
}

export function InviteStaffPage() {
  const { t } = useTranslation('university');
  const [, navigate] = useLocation();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<OrgRole>('university_supervisor');
  const [tried, setTried] = useState(false);
  const invite = useAct(api.staff.invite);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  return (
    <Page title={t('inviteStaff')} back="/staff">
      <Card className="max-w-[680px]">
        <form noValidate className="flex flex-col gap-4" onSubmit={(e) => {
          e.preventDefault(); setTried(true);
          if (valid && name.trim()) invite.run({ body: { email: email.trim(), name: name.trim(), roles: [role] } }, t('sentDone'), () => navigate('/staff'));
        }}>
          <Input label={t('name')} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} error={tried && !name.trim() ? t('core:required') : undefined} />
          <Input label={t('universityEmail')} type="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} error={tried && !valid ? t('noEmails') : undefined} />
          <fieldset><legend className="mb-1 font-medium">{t('role')}</legend>
            {ROLES.map((r) => <Checkbox key={r} type="radio" name="role" checked={role === r} onChange={() => setRole(r)} label={<><span className="block">{t(`core:role.${r}`)}</span><span className="block text-sm text-calypso">{t(r === 'university_supervisor' ? 'supervisorText' : 'coordinatorText')}</span></>} />)}
            <p className="mt-1 text-sm text-calypso">{t('bothRoles')}</p>
          </fieldset>
          <ErrorNote error={invite.error} />
          <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={invite.busy}>{t('sendInvitation')}</Button><LinkButton variant="secondary" href="/staff">{t('core:cancel')}</LinkButton></div>
        </form>
      </Card>
    </Page>
  );
}

export function StaffMemberPage() {
  const { t } = useTranslation('university');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.staff.list);
  return (
    <Page title={t('staffMember')} back="/staff">
      <Query q={q}>{(rows) => {
        const r = rows.find((x) => x.membershipId === id);
        return r ? <Member key={`${id}-${r.roles.join()}`} r={r} id={id} /> : <MessagePage icon="search" title={t('core:notFoundTitle')}><p>{t('core:notFoundText')}</p></MessagePage>;
      }}</Query>
    </Page>
  );
}
function Member({ r, id }: { r: StaffRow; id: string }) {
  const { t } = useTranslation('university');
  const own = useSession().context?.membershipId === id;
  const placements = useApi(api.placements.list);
  const [roles, setRoles] = useState<OrgRole[]>(r.roles);
  const [stopping, setStopping] = useState(false);
  const add = useAct(api.staff.addRole);
  const remove = useAct(api.staff.removeRole);
  const added = roles.filter((x) => !r.roles.includes(x)), removed = r.roles.filter((x) => !roles.includes(x));
  const locked = own || r.status !== 'active';
  const save = () => {
    const params = { id };
    const drop = () => { if (removed[0]) remove.run({ params, body: { role: removed[0] } }, t('core:saved')); };
    if (added[0]) add.run({ params, body: { role: added[0] } }, removed.length ? null : t('core:saved'), drop); else drop();
  };
  // The list of trainings has names only, so it is shown when it matches the exact number.
  const mine = placements.data?.filter((p) => p.universitySupervisor === r.person.name && COMMITTED.includes(p.status)) ?? [];
  const exact = mine.length === r.studentsNow;
  const all = `/placements?tab=active&q=${encodeURIComponent(r.person.name)}`;
  return (
    <>
      <Columns
        main={
          <Card>
            <PersonHead name={r.person.name} sub={<bdi dir="ltr">{r.person.email}</bdi>} status={<StaffStatus s={r.status} />} />
            <fieldset disabled={locked}><legend className="font-medium">{t('roles')}</legend>
              {ROLES.map((x) => <Checkbox key={x} disabled={locked} checked={roles.includes(x)} onChange={(e) => setRoles(e.target.checked ? [...roles, x] : roles.filter((y) => y !== x))} label={t(`core:role.${x}`)} />)}
            </fieldset>
            {!roles.length && <p role="alert" className="text-sm text-danger">{t('oneRole')}</p>}
            {own && <Alert tone="info">{t('ownAccess')}</Alert>}
            <ErrorNote error={add.error ?? remove.error} />
            {!locked && <div className="flex flex-wrap gap-3"><Button busy={add.busy || remove.busy} disabled={!roles.length || (!added.length && !removed.length)} onClick={save}>{t('saveRoles')}</Button><Button variant="text" onClick={() => setStopping(true)}>{t('stopAccess')}</Button></div>}
          </Card>
        }
        side={r.roles.includes('university_supervisor') && (
          <Card title={t('studentsN', { count: r.studentsNow })}>
            {r.studentsNow === 0 ? <p>{t('noStudentsNow')}</p> : <>{exact && <Rows>{mine.slice(0, 3).map((p) => <Row key={p.id} title={p.student.name} sub={localName(p.company)} end={<TextLink href={`/placements/${p.id}`} label={`${t('core:open')}: ${p.student.name}`}>{t('core:open')}</TextLink>} />)}</Rows>}<TextLink href={all}>{t('seeAll')}</TextLink></>}
          </Card>
        )} />
      {stopping && <StopAccess r={r} id={id} href={all} onClose={() => setStopping(false)} />}
    </>
  );
}
function StopAccess({ r, id, href, onClose }: { r: StaffRow; id: string; href: string; onClose: () => void }) {
  const { t } = useTranslation('university');
  const [, navigate] = useLocation();
  const [emergency, setEmergency] = useState(false);
  const [reason, setReason] = useState('');
  const [tried, setTried] = useState(false);
  const stop = useAct(api.staff.revoke);
  const run = (why: string, urgent: boolean) => stop.run({ params: { id }, body: { reason: why, emergency: urgent } }, t('accessStopped'), () => navigate('/staff'));
  if (!r.studentsNow) return <ConfirmDialog open onClose={onClose} title={t('stopTitle', { name: r.person.name })} text={t('stopText')} confirm={t('stopAccess')} reasonLabel={t('reason')} busy={stop.busy} error={stop.error} onConfirm={(why) => run(why, false)} />;
  return (
    <Dialog open onClose={onClose} title={t('stillHas', { name: r.person.name, count: r.studentsNow })}
      footer={emergency ? <><Button busy={stop.busy} onClick={() => (reason.trim() ? run(reason.trim(), true) : setTried(true))}>{t('stopAccess')}</Button><Button variant="secondary" onClick={onClose}>{t('core:cancel')}</Button></> : <><LinkButton href={href}>{t('changeSupervisors')}</LinkButton><Button variant="secondary" onClick={onClose}>{t('core:close')}</Button></>}>
      <p>{t('stillHasText')}</p>
      <Checkbox checked={emergency} onChange={(e) => setEmergency(e.target.checked)} label={t('emergency')} />
      {emergency && <><Alert tone="warning">{t('emergencyText')}</Alert><TextArea label={t('reason')} maxLength={1000} value={reason} onChange={(e) => setReason(e.target.value)} error={tried && !reason.trim() ? t('core:required') : undefined} /></>}
      <ErrorNote error={stop.error} />
    </Dialog>
  );
}
