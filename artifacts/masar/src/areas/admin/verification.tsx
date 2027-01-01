import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type VerificationDetail, type VerificationRow } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Alert, Button, Card, Checkbox, ConfirmDialog, Details, EmptyState, Input, LinkButton, MessagePage, Query, Quote, Status, Table, Tabs, TextLink, type Tone } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { useAction, useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { Email, Head, ReasonDialog, useErrorText, useTab } from '../company/shared';

const TONE: Record<VerificationRow['status'], Tone> = { submitted: 'info', under_review: 'info', more_information_required: 'warning', approved: 'success', rejected: 'error', withdrawn: 'neutral' };
const VerificationStatus = ({ s }: { s: VerificationRow['status'] }) => { const { t } = useTranslation('admin'); return <Status tone={TONE[s]}>{t(`verification.status.${s}`)}</Status>; };
const pending = (s: VerificationRow['status']) => s === 'submitted' || s === 'under_review';
/** Only web addresses become links; anything else written by the organization stays text. */
export function Website({ url }: { url: string | null }) {
  if (!url) return <>—</>;
  const href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  return <a href={href} target="_blank" rel="noopener noreferrer" className="break-all text-calypso underline underline-offset-4"><bdi dir="ltr">{url}</bdi></a>;
}

export function Verifications() {
  const { t } = useTranslation('admin');
  const [tab, setTab] = useTab(['review', 'correction', 'decided'] as const);
  const q = useApi(api.admin.verifications);
  const old = (a: VerificationRow, b: VerificationRow) => a.submittedAt.localeCompare(b.submittedAt);
  const review = q.data?.filter((v) => pending(v.status)).sort(old);
  const correction = q.data?.filter((v) => v.status === 'more_information_required').sort(old);
  const decided = q.data?.filter((v) => !pending(v.status) && v.status !== 'more_information_required').sort((a, b) => old(b, a));
  const rows = { review, correction, decided }[tab];
  return (
    <Page title={t('core:nav.verification')} tabs={<Tabs value={tab} onChange={setTab} items={[{ value: 'review', label: t('verification.toReview'), count: review?.length }, { value: 'correction', label: t('verification.correction'), count: correction?.length }, { value: 'decided', label: t('verification.decided') }]} />}>
      <Query q={q}>{() => <>
        {!!rows!.length && tab !== 'decided' && <p>{t(tab === 'review' ? 'verification.oldest' : 'verification.waiting')}</p>}
        <Table rows={rows!} rowKey={(v) => v.id} empty={<EmptyState title={t(`verification.empty.${tab}`)} text={tab === 'review' ? t('verification.emptyText') : undefined} />}
          columns={[
            { head: t('organization'), cell: (v) => localName(v.organization) }, { head: t('typeLabel'), cell: (v) => t(`type.${v.organization.type}`) },
            { head: t('verification.representative'), cell: (v) => <span dir="auto">{v.representativeName}</span> }, { head: t('sent'), cell: (v) => fmtDate(v.submittedAt) },
          ]}
          status={{ head: t('status'), cell: (v) => <VerificationStatus s={v.status} /> }}
          action={(v) => tab === 'review' ? <LinkButton compact variant="secondary" href={`/verifications/${v.id}`}>{t('core:review')}</LinkButton> : <TextLink href={`/verifications/${v.id}`} label={`${t('core:open')}: ${localName(v.organization)}`}>{t('core:open')}</TextLink>} />
      </>}</Query>
    </Page>
  );
}

const CHECKS = ['found', 'match', 'representative'] as const;
function Decide({ v, onApproved }: { v: VerificationDetail; onApproved: () => void }) {
  const { t } = useTranslation('admin');
  const [, navigate] = useLocation();
  const a = useAction(api.admin.decideVerification);
  const error = useErrorText();
  const [checks, setChecks] = useState<string[]>([]);
  const [source, setSource] = useState('');
  const [tried, setTried] = useState(false);
  const [dialog, setDialog] = useState<null | 'approve' | 'ask' | 'reject'>(null);
  const ready = checks.length === CHECKS.length && !!source.trim();
  const close = () => setDialog(null);
  const common = { e: api.admin.decideVerification, params: { id: v.id }, onClose: close, onDone: () => navigate('/verifications') };
  return (
    <Card title={t('verification.checks')}>
      {CHECKS.map((c) => <Checkbox key={c} label={t(`verification.check.${c}`)} checked={checks.includes(c)} onChange={(e) => setChecks(e.target.checked ? [...checks, c] : checks.filter((x) => x !== c))} />)}
      <Input label={t('verification.source')} maxLength={2000} value={source} onChange={(e) => setSource(e.target.value)} />
      {tried && !ready && <Alert tone="error">{t('verification.finish')}</Alert>}
      <Button onClick={() => (ready ? setDialog('approve') : setTried(true))}>{t('verification.verify')}</Button>
      <Button variant="secondary" onClick={() => setDialog('ask')}>{t('verification.ask')}</Button>
      <Button variant="text" onClick={() => setDialog('reject')}>{t('verification.reject')}</Button>
      <ConfirmDialog open={dialog === 'approve'} onClose={close} title={t('verification.verifyTitle', { name: localName(v.organization) })} text={t(`verification.verifyText.${v.organization.type}`, { name: v.representativeName })}
        confirm={t(`verification.verifyConfirm.${v.organization.type}`)} busy={a.isPending} error={error(a.error)}
        onConfirm={() => a.mutate({ params: { id: v.id }, body: { decision: 'approved', notes: source.trim() } }, { onSuccess: () => { toast(t('verification.verifiedToast')); onApproved(); } })} />
      <ReasonDialog {...common} open={dialog === 'ask'} body={(notes) => ({ decision: 'more_information_required', notes })} title={t('verification.ask')} label={t('verification.askLabel')} hint={t('verification.askHint')} confirm={t('verification.askConfirm')} success={t('sentToast')} />
      <ReasonDialog {...common} open={dialog === 'reject'} body={(notes) => ({ decision: 'rejected', notes })} title={t('verification.rejectTitle')} text={t('verification.rejectText')} hint={t('verification.rejectHint')} confirm={t('verification.rejectConfirm')} success={t('verification.rejectedToast')} />
    </Card>
  );
}
export function Verification() {
  const { t } = useTranslation('admin');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.admin.verification, { params: { id: id! } });
  const [approved, setApproved] = useState(false);
  return (
    <Page title={t('verification.title')} back="/verifications">
      <Query q={q}>{(v) => approved ? (
        <MessagePage icon="check" tone="success" title={t('verification.isVerified', { name: localName(v.organization) })} actions={<><LinkButton href="/verifications" block>{t('verification.next')}</LinkButton><LinkButton href={`/organizations/${v.organization.id}`} variant="secondary" block>{t('verification.openOrganization')}</LinkButton></>}>
          <p>{t('verification.linkSent', { name: v.representativeName })}</p>
        </MessagePage>
      ) : (
        <Columns
          main={<>
            <Card>
              <Head name={localName(v.organization)} detail={[t(`type.${v.organization.type}`), v.city].filter(Boolean).join(t('company:comma'))} status={<VerificationStatus s={v.status} />} />
              <p className="text-sm text-calypso">{t('verification.sentOn', { date: fmtDate(v.submittedAt) })}</p>
              <Details rows={[
                [t('website'), <Website url={v.website} />], [t('officialEmail'), v.officialEmail ? <Email>{v.officialEmail}</Email> : '—'], [t('registration'), v.registrationRef ? <bdi dir="ltr">{v.registrationRef}</bdi> : '—'],
                [t('verification.representative'), <span dir="auto">{v.representativeName}{t('company:comma')}{v.representativePosition}</span>],
                [t('workEmail'), <span className="inline-flex flex-wrap items-center justify-end gap-2"><Email>{v.contactEmail}</Email><Status tone={v.emailConfirmed ? 'success' : 'warning'}>{t(v.emailConfirmed ? 'confirmed' : 'notConfirmed')}</Status></span>],
              ]} />
            </Card>
            {v.decisions.length > 0 && <Card title={t('verification.history')}>{[...v.decisions].sort((a, b) => b.at.localeCompare(a.at)).map((d) => (
              <div key={d.at} className="flex flex-col gap-2"><p><span className="font-medium">{t(`verification.status.${d.decision}`, { defaultValue: t('verification.decision') })}</span><span className="block text-sm text-calypso">{d.by}{t('company:comma')}{fmtDate(d.at, true)}</span></p>{d.notes && <Quote label={t(d.decision === 'approved' ? 'verification.source' : d.decision === 'rejected' ? 'company:reason' : 'verification.askLabel')}>{d.notes}</Quote>}</div>
            ))}</Card>}
          </>}
          side={pending(v.status) ? <Decide v={v} onApproved={() => setApproved(true)} /> : (
            <Card>
              <p>{t(v.status === 'more_information_required' ? 'verification.waiting' : 'verification.readOnly')}</p>
              {v.status === 'approved' && <LinkButton href={`/organizations/${v.organization.id}`} variant="secondary">{t('verification.openOrganization')}</LinkButton>}
            </Card>
          )} />
      )}</Query>
    </Page>
  );
}
