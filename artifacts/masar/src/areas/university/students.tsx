import { useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type RegistrationRow, type StudentDetail, type StudentRow } from '@workspace/contracts';
import { Alert, Button, Card, Checkbox, ConfirmDialog, Details, Dialog, EmptyState, Input, LinkButton, MessagePage, Query, Select, Status, Table, Tabs, TextArea, TextLink, buttonClass, type Tone } from '@/components/m/ui';
import { Icon } from '@/components/m/Icon';
import { Columns, Page } from '@/components/m/Page';
import { PlacementStatusLabel } from '@/features/status';
import { useSession } from '@/lib/session';
import { useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { ACTIVE, CLOSED, ErrorNote, FilterSelect, Filters, HoursBar, NoMatch, PersonHead, Row, Rows, matches, useAct, useDates, useMessage, useParam, useSearchText } from './shared';

const Email = ({ v }: { v: string }) => <bdi dir="ltr" className="break-all">{v}</bdi>;

type SState = 'training' | 'request' | 'start' | 'none' | 'suspended' | 'confirm';
const S_TONE: Record<SState, Tone> = { training: 'success', request: 'warning', start: 'info', none: 'neutral', suspended: 'warning', confirm: 'warning' };
const studentState = (s: StudentRow): SState => {
  const st = s.placement?.status;
  if (!s.majorConfirmed) return 'confirm';
  if (!st || CLOSED.includes(st)) return 'none';
  return st === 'suspended' ? 'suspended' : ACTIVE.includes(st) ? 'training' : st === 'approved_awaiting_start' ? 'start' : 'request';
};

export function StudentsPage() {
  const { t } = useTranslation('university');
  const [tab, setTab] = useParam('tab', ['students', 'requests', 'invitations'] as const, 'students');
  const regs = useApi(api.university.registrations);
  const waiting = regs.data?.filter((r) => r.status === 'email_verified').length;
  return (
    <Page title={t('students')} actions={<LinkButton href="/students/invite" icon="plus">{t('inviteStudents')}</LinkButton>}
      tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'students', label: t('students') }, { value: 'requests', label: t('requests'), count: waiting }, { value: 'invitations', label: t('invitations') }]} />}>
      {tab === 'students' ? <StudentList /> : tab === 'requests' ? <Query q={regs}>{(rows) => <Registrations rows={rows} />}</Query> : <Invitations />}
    </Page>
  );
}

function StudentList() {
  const { t } = useTranslation('university');
  const q = useApi(api.university.students);
  const [text, setText] = useSearchText();
  const [major, setMajor] = useState('');
  const [state, setState] = useState('');
  return (
    <Query q={q}>{(rows) => {
      if (!rows.length) return <EmptyState title={t('noStudents')} text={t('noStudentsInvite')} />;
      const majors = [...new Map(rows.map((r) => [r.major.id, localName(r.major)])).entries()];
      const shown = rows.filter((r) => matches(text, r.name, r.email, r.studentNumber) && (!major || r.major.id === major) && (!state || studentState(r) === state));
      return (
        <>
          <Filters q={text} onQ={setText} label={t('searchStudents')}>
            <FilterSelect label={t('major')} value={major} onChange={setMajor} options={majors} />
            <FilterSelect label={t('status')} value={state} onChange={setState} options={(Object.keys(S_TONE) as SState[]).map((s) => [s, t(`studentState.${s}`)])} />
          </Filters>
          <Table rows={shown} rowKey={(r) => r.profileId} empty={<NoMatch />}
            columns={[{ head: t('student'), cell: (r) => <span dir="auto">{r.name}</span> }, { head: t('major'), cell: (r) => localName(r.major) }, { head: t('company'), cell: (r) => (r.placement && !CLOSED.includes(r.placement.status) ? localName(r.placement.company) : '—') }]}
            status={{ head: t('status'), cell: (r) => <Status tone={S_TONE[studentState(r)]}>{t(`studentState.${studentState(r)}`)}</Status> }}
            action={(r) => <TextLink href={r.majorConfirmed ? `/students/${r.profileId}` : `/students/${r.profileId}/confirm`} label={`${t('core:open')}: ${r.name}`}>{t('core:open')}</TextLink>} />
          <p className="text-sm text-calypso">{t('showing', { shown: shown.length, count: rows.length })}</p>
        </>
      );
    }}</Query>
  );
}

function Registrations({ rows }: { rows: RegistrationRow[] }) {
  const { t } = useTranslation('university');
  const open = rows.filter((r) => r.status === 'email_verified' || r.status === 'requested').sort((a, b) => Number(b.status === 'email_verified') - Number(a.status === 'email_verified') || a.createdAt.localeCompare(b.createdAt));
  if (!open.length) return <EmptyState title={t('noRegistrations')} text={t('noRegistrationsText')} />;
  return (
    <>
      <p>{t('regIntro')}</p>
      <Table rows={open} rowKey={(r) => r.id} empty={null}
        columns={[{ head: t('student'), cell: (r) => <span dir="auto">{r.name}</span> }, { head: t('major'), cell: (r) => localName(r.major) }, { head: t('email'), cell: (r) => <Email v={r.email} /> }, { head: t('sent'), cell: (r) => fmtDate(r.createdAt) }]}
        status={{ head: t('emailCheck'), cell: (r) => <Status tone={r.status === 'email_verified' ? 'success' : 'warning'}>{t(r.status === 'email_verified' ? 'verified' : 'emailWaiting')}</Status> }}
        action={(r) => <TextLink href={`/students/requests/${r.id}`} label={`${t('core:review')}: ${r.name}`}>{t('core:review')}</TextLink>} />
    </>
  );
}

function MajorAndNumber({ major, setMajor, number, setNumber, missing, hint }: { major: string; setMajor: (v: string) => void; number: string; setNumber: (v: string) => void; missing: boolean; hint: string }) {
  const { t } = useTranslation('university');
  const majors = useApi(api.university.majors);
  return (
    <>
      <Select label={t('major')} hint={hint} value={major} onChange={(e) => setMajor(e.target.value)} error={missing && !major ? t('core:required') : undefined}>
        <option value="" />
        {majors.data?.filter((m) => m.active || m.id === major).map((m) => <option key={m.id} value={m.id}>{localName(m)}</option>)}
      </Select>
      <Input label={t('studentNumber')} hint={t('numberHint')} dir="ltr" maxLength={40} className="rtl:text-right" value={number} onChange={(e) => setNumber(e.target.value)} error={missing && !number.trim() ? t('core:required') : undefined} />
    </>
  );
}

export function RegistrationPage() {
  const { t } = useTranslation('university');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.university.registrations);
  return (
    <Page title={t('registration')} back="/students?tab=requests">
      <Query q={q}>{(rows) => {
        const r = rows.find((x) => x.id === id);
        return r ? <Registration key={r.id} r={r} /> : <MessagePage icon="search" title={t('core:notFoundTitle')}><p>{t('core:notFoundText')}</p></MessagePage>;
      }}</Query>
    </Page>
  );
}
function Registration({ r }: { r: RegistrationRow }) {
  const { t } = useTranslation('university');
  const { context } = useSession();
  const [, navigate] = useLocation();
  const [major, setMajor] = useState(r.major.id);
  const [number, setNumber] = useState('');
  const [sure, setSure] = useState(false);
  const [missing, setMissing] = useState(false);
  const [rejecting, setRejecting] = useState(false);
  const approve = useAct(api.university.decideRegistration);
  const reject = useAct(api.university.decideRegistration);
  const verified = r.status === 'email_verified';
  const open = verified || r.status === 'requested';
  const back = () => navigate('/students?tab=requests');
  return (
    <Columns
      main={
        <Card>
          <PersonHead name={r.name} sub={t('sentOn', { date: fmtDate(r.createdAt) })} status={open && <Status tone="warning">{t('waiting')}</Status>} />
          <Details rows={[[t('universityEmail'), <Email v={r.email} />], [t('emailCheck'), <Status tone={r.status === 'requested' ? 'warning' : 'success'}>{t(r.status === 'requested' ? 'emailWaiting' : 'verified')}</Status>]]} />
        </Card>
      }
      side={open ? (
        <Card title={t('confirmStudent')}>
          <form noValidate className="flex flex-col gap-3" onSubmit={(e) => {
            e.preventDefault();
            if (!major || !number.trim() || !sure) return setMissing(true);
            approve.run({ params: { id: r.id }, body: { approve: true, majorId: major, studentNumber: number.trim() } }, t('accountApproved'), back);
          }}>
            <MajorAndNumber {...{ major, setMajor, number, setNumber, missing }} hint={t('majorHint')} />
            <Checkbox checked={sure} onChange={(e) => setSure(e.target.checked)} label={t('isStudent', { university: localName(context?.organization) })} />
            {missing && !sure && <p className="text-sm text-danger">{t('core:required')}</p>}
            {!verified && <Alert tone="warning">{t('notVerifiedText')}</Alert>}
            <ErrorNote error={approve.error} />
            <Button type="submit" block busy={approve.busy} disabled={!verified}>{t('approveAccount')}</Button>
            <Button variant="secondary" block onClick={() => setRejecting(true)}>{t('reject')}</Button>
          </form>
          <ConfirmDialog open={rejecting} onClose={() => { setRejecting(false); reject.reset(); }} title={t('rejectRequest')} confirm={t('rejectConfirm')} reasonLabel={t('reason')} reasonHint={t('studentSeesReason')} busy={reject.busy} error={reject.error}
            onConfirm={(reason) => reject.run({ params: { id: r.id }, body: { approve: false, reason } }, t('rejected'), back)} />
        </Card>
      ) : <Alert tone="info">{t('alreadyDecided')}</Alert>} />
  );
}

const I_TONE = { waiting: 'warning', accepted: 'success', expired: 'neutral', revoked: 'neutral' } as const;
function Invitations() {
  const { t } = useTranslation('university');
  const q = useApi(api.university.invitations);
  const revoke = useAct(api.university.revokeInvitation, true);
  const invite = useAct(api.university.invite, true);
  return (
    <Query q={q}>{(rows) => (
      <Table rows={rows} rowKey={(r) => r.id} empty={<EmptyState title={t('noInvitations')} text={t('noInvitationsText')} action={<LinkButton href="/students/invite">{t('inviteStudents')}</LinkButton>} />}
        columns={[{ head: t('email'), cell: (r) => <Email v={r.email} /> }, { head: t('name'), cell: (r) => <span dir="auto">{r.name ?? '—'}</span> }, { head: t('sent'), cell: (r) => fmtDate(r.createdAt) }]}
        status={{ head: t('status'), cell: (r) => <Status tone={I_TONE[r.status]}>{t(`invStatus.${r.status}`)}</Status> }}
        action={(r) => r.majorToConfirm && r.profileId ? <TextLink href={`/students/${r.profileId}/confirm`} label={`${t('confirmMajor')}: ${r.email}`}>{t('confirmMajor')}</TextLink>
          : r.status === 'waiting' ? <Button variant="text" compact className="px-0" busy={revoke.busy} aria-label={`${t('cancelInvitation')}: ${r.email}`} onClick={() => revoke.run({ params: { id: r.id } }, t('cancelled'))}>{t('cancelInvitation')}</Button>
            : r.status === 'expired' ? <Button variant="text" compact className="px-0" busy={invite.busy} aria-label={`${t('sendAgain')}: ${r.email}`}
                onClick={() => invite.run({ body: { invites: [{ email: r.email, name: r.name ?? undefined }] } }, t('sentDone'))}>{t('sendAgain')}</Button> : null} />
    )}</Query>
  );
}

const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
interface Invite { email: string; name?: string }
/** One person per line: `email, name` in either order; commas, semicolons and tabs separate (also a CSV export). */
export function parseInvites(text: string): { invites: Invite[]; bad: string[] } {
  const found = new Map<string, Invite>();
  const bad: string[] = [];
  text.replace(/^\uFEFF/, '').split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const cells = (line.match(/"(?:[^"]|"")*"|[^,،;\t]+/g) ?? []).map((c) => c.trim().replace(/^"|"$/g, '').replace(/""/g, '"').trim()).filter(Boolean);
    const email = cells.find((c) => EMAIL.test(c));
    if (email) { if (!found.has(email.toLowerCase())) found.set(email.toLowerCase(), { email, name: cells.filter((c) => c !== email).slice(0, 1)[0]?.slice(0, 120) || undefined }); }
    else if (i > 0 || !/e-?mail|بريد/i.test(line) || line.includes('@')) bad.push(line.trim());
  });
  return { invites: [...found.values()], bad };
}

export function InvitePage() {
  const { t, i18n } = useTranslation('university');
  const [text, setText] = useState('');
  const [major, setMajor] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ invited: number; skipped: { email: string; reason: string }[] } | null>(null);
  const majors = useApi(api.university.majors);
  const invite = useAct(api.university.invite);
  const { invites, bad } = useMemo(() => parseInvites(text), [text]);
  const [, navigate] = useLocation();
  const back = '/students?tab=invitations';
  const readFile = async (f: File | undefined) => {
    if (!f) return;
    const content = f.size > 1024 * 1024 ? null : await f.text().catch(() => null);
    if (content === null || content.includes('\0') || content.includes('\uFFFD')) return setError(t('csvFailed'));
    setError('');
    setText((old) => (old.trim() ? `${old.trimEnd()}\n` : '') + content.replace(/^\uFEFF/, '').trim());
  };
  if (result) {
    return (
      <Page title={t('inviteStudents')} back={back}>
        <Card className="max-w-[680px]">
          <Alert tone={result.invited ? 'success' : 'warning'}>{t('invited', { count: result.invited })}</Alert>
          {result.skipped.length > 0 && <><p>{t('skipped', { count: result.skipped.length })}</p><Rows>{result.skipped.map((s) => <Row key={s.email} title={<Email v={s.email} />} sub={t(i18n.exists(`university:errors.${s.reason}`) ? `errors.${s.reason}` : 'skippedGeneric')} />)}</Rows></>}
          <LinkButton href={back} className="self-start">{t('backToInvitations')}</LinkButton>
        </Card>
      </Page>
    );
  }
  return (
    <Page title={t('inviteStudents')} back={back}>
      <Card className="max-w-[680px]">
        <form noValidate className="flex flex-col gap-4" onSubmit={(e) => {
          e.preventDefault();
          if (!invites.length) return setError(t('noEmails'));
          if (invites.length > 200) return setError(t('tooMany'));
          if (bad.length) return;
          invite.run({ body: { invites, majorId: major || undefined } }, null, (r) => (r.skipped.length ? setResult(r) : navigate(back)));
        }}>
          <TextArea label={t('emails')} hint={t('emailsHint')} error={error || undefined} dir="ltr" rows={7} value={text} onChange={(e) => { setText(e.target.value); setError(''); }} />
          {bad.length > 0 && <Alert tone="warning"><p>{t('badLines', { count: bad.length })}</p><ul>{bad.slice(0, 5).map((b, i) => <li key={i}><bdi className="break-all">{b.slice(0, 120)}</bdi></li>)}{bad.length > 5 && <li>…</li>}</ul></Alert>}
          <div className="flex flex-wrap items-center gap-3">
            <label className={`${buttonClass('secondary', true)} focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-danube`}><Icon name="upload" size={18} />{t('csv')}
              <input type="file" accept=".csv,text/csv,text/plain" className="sr-only" onChange={(e) => { void readFile(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
            <p className="min-w-0 flex-1 basis-60 text-sm text-calypso">{t('csvHint')}</p>
          </div>
          <Select label={t('majorForAll')} optional hint={t('majorForAllHint')} value={major} onChange={(e) => setMajor(e.target.value)}>
            <option value="">{t('chooseLater')}</option>
            {majors.data?.filter((m) => m.active).map((m) => <option key={m.id} value={m.id}>{localName(m)}</option>)}
          </Select>
          <Alert tone="info">{t('inviteInfo')}</Alert>
          <ErrorNote error={invite.error} />
          <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={invite.busy}>{t('sendInvitations', { count: invites.length })}</Button><LinkButton href={back} variant="secondary">{t('core:cancel')}</LinkButton></div>
        </form>
      </Card>
    </Page>
  );
}

export function ConfirmMajorPage() {
  const { t } = useTranslation('university');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.university.student, { params: { id } });
  return <Page title={t('invitedStudent')} back="/students?tab=invitations"><Query q={q}>{(s) => <ConfirmMajor key={s.profileId} s={s} />}</Query></Page>;
}
function ConfirmMajor({ s }: { s: StudentDetail }) {
  const { t } = useTranslation('university');
  const [, navigate] = useLocation();
  const [major, setMajor] = useState(s.major.id);
  const [number, setNumber] = useState(s.studentNumber ?? '');
  const [missing, setMissing] = useState(false);
  const save = useAct(api.university.confirmMajor);
  return (
    <Columns
      main={<Card><PersonHead name={s.name} status={<Status tone={s.majorConfirmed ? 'success' : 'warning'}>{t(s.majorConfirmed ? 'majorConfirmed' : 'studentState.confirm')}</Status>} /><Details rows={[[t('universityEmail'), <Email v={s.email} />], [t('majorChosen'), localName(s.major)]]} /></Card>}
      side={s.majorConfirmed ? <LinkButton href={`/students/${s.profileId}`} variant="secondary">{t('studentPage')}</LinkButton> : (
        <Card title={t('confirmStudent')}>
          <form noValidate className="flex flex-col gap-3" onSubmit={(e) => {
            e.preventDefault();
            if (!major || !number.trim()) return setMissing(true);
            save.run({ params: { id: s.profileId }, body: { majorId: major, studentNumber: number.trim() } }, t('majorConfirmed'), () => navigate('/students?tab=invitations'));
          }}>
            <MajorAndNumber {...{ major, setMajor, number, setNumber, missing }} hint={t('correctHint')} />
            <ErrorNote error={save.error} />
            <Button type="submit" block busy={save.busy}>{t('confirmMajor')}</Button>
          </form>
        </Card>
      )} />
  );
}

export function StudentPage() {
  const { t } = useTranslation('university');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.university.student, { params: { id } });
  return <Page title={t('studentPage')} back="/students"><Query q={q}>{(s) => <Student s={s} />}</Query></Page>;
}
function Student({ s }: { s: StudentDetail }) {
  const { t } = useTranslation('university');
  const { t: tp } = useTranslation('uniPlacement');
  const dates = useDates();
  const message = useMessage();
  const majors = useApi(api.university.majors);
  const change = useAct(api.university.changeMajor);
  const [open, setOpen] = useState(false);
  const [major, setMajor] = useState('');
  const [missing, setMissing] = useState(false);
  const current = s.placements.find((p) => !CLOSED.includes(p.status) && p.status !== 'draft');
  const earlier = s.placements.filter((p) => CLOSED.includes(p.status));
  const close = () => { setOpen(false); setMissing(false); change.reset(); };
  return (
    <>
      <Columns
        main={
          <>
            <Card>
              <PersonHead name={s.name} sub={localName(s.major)} status={!s.majorConfirmed && <Status tone="warning">{t('studentState.confirm')}</Status>} />
              <Details rows={[[t('studentNumber'), <bdi dir="ltr">{s.studentNumber ?? '—'}</bdi>], [t('email'), <Email v={s.email} />], ...(current?.term ? [[t('term'), current.term] as [string, string]] : [])]} />
              <div className="flex flex-wrap gap-3">
                <Button variant="secondary" compact icon="messages" busy={message.busy} onClick={() => message.open(s.id)}>{t('sendMessage')}</Button>
                {s.majorConfirmed ? <Button variant="secondary" compact disabled={!!current} onClick={() => { setMajor(''); setOpen(true); }}>{t('changeMajor')}</Button> : <LinkButton compact href={`/students/${s.profileId}/confirm`}>{t('confirmMajor')}</LinkButton>}
              </div>
              {current && s.majorConfirmed && <p className="text-sm text-calypso">{t('majorBlocked')}</p>}
            </Card>
            <Card title={t('earlierTrainings')}>
              {earlier.length ? <Rows>{earlier.map((p) => <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5"><Link href={`/archive/${p.id}`} className="font-medium text-calypso underline underline-offset-4">{localName(p.company)}<span className="block text-sm font-normal">{p.term}</span></Link><PlacementStatusLabel status={p.status} /></li>)}</Rows> : <p>{t('noEarlier')}</p>}
            </Card>
          </>
        }
        side={
          <Card title={t('currentTraining')} action={current && <PlacementStatusLabel status={current.status} />}>
            {current ? (
              <>
                <p><span className="block font-medium">{localName(current.company)}</span><span className="text-sm text-calypso">{dates(current)}</span></p>
                {ACTIVE.includes(current.status) && <HoursBar hours={current.hours} />}
                <Details rows={[[tp('universitySupervisor'), <span dir="auto">{current.universitySupervisor ?? tp('notAssigned')}</span>], [tp('companySupervisor'), <span dir="auto">{current.companySupervisor ?? tp('notAssigned')}</span>]]} />
                <TextLink href={`/placements/${current.id}`}>{t('openTraining')}</TextLink>
              </>
            ) : <p>{t('noCurrent')}</p>}
          </Card>
        } />
      <Dialog open={open} onClose={close} title={t('changeMajorOf', { name: s.name })}
        footer={<><Button busy={change.busy} onClick={() => (major ? change.run({ params: { id: s.profileId }, body: { majorId: major } }, t('core:saved'), close) : setMissing(true))}>{t('changeMajor')}</Button><Button variant="secondary" onClick={close}>{t('core:cancel')}</Button></>}>
        <Select label={t('newMajor')} value={major} onChange={(e) => setMajor(e.target.value)} error={missing && !major ? t('core:required') : undefined}>
          <option value="" />
          {majors.data?.filter((m) => m.active && m.id !== s.major.id).map((m) => <option key={m.id} value={m.id}>{localName(m)}</option>)}
        </Select>
        <Alert tone="info">{t('majorNext')}</Alert>
        <ErrorNote error={change.error} />
      </Dialog>
    </>
  );
}
