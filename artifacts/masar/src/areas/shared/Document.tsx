import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, fileUrl, type DocumentDetail } from '@workspace/contracts';
import { Icon } from '@/components/m/Icon';
import { Columns, Page } from '@/components/m/Page';
import { toast } from '@/components/m/toast';
import { Alert, Avatar, Button, Card, Details, Dialog, EmptyState, FileLink, FileUpload, Query, Quote, Status, TextArea, buttonClass } from '@/components/m/ui';
import { DocumentStateLabel } from '@/features/status';
import { downloadHref, useAction, useApi } from '@/lib/api';
import { fmtDate } from '@/lib/format';
import { useSession } from '@/lib/session';
import { useErrorText } from './common';

type Version = DocumentDetail['versions'][number];
const currentOf = (d: DocumentDetail) => d.versions.find((v) => v.current);

function Submit({ d }: { d: DocumentDetail }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const [file, setFile] = useState<File | null>(null);
  const [tried, setTried] = useState(false);
  const submit = useAction(api.documents.submit);
  const current = currentOf(d);
  const offline = submit.error && (!('code' in submit.error) || submit.error.code === 'server_error');
  const send = () => {
    setTried(true);
    if (file && file.size <= 10 * 1024 * 1024) submit.mutate({ params: { id: d.id }, files: { file } }, { onSuccess: () => { setFile(null); setTried(false); toast(t('doc.sentToast')); } });
  };
  return (
    <Card>
      <h2 dir="auto" className="text-xl lg:hidden">{d.title}</h2>
      {current?.reviews.filter((r) => r.decision !== 'approved').map((r) => (
        <div key={r.at} className="rounded-xl bg-warn-bg px-4 py-3"><p className="text-sm font-medium text-warn">{t('doc.asked', { name: r.reviewer, date: fmtDate(r.at) })}</p><p dir="auto" className="whitespace-pre-wrap">{r.comments}</p></div>
      ))}
      {d.instructions && <p dir="auto" className="whitespace-pre-wrap">{d.instructions}</p>}
      <FileUpload label={t('doc.file')} file={file} onFile={(f) => { setFile(f); submit.reset(); }} error={tried && !file ? t('sharedErrors:file_missing') : undefined} />
      {submit.error && <Alert tone="error">{offline ? t('doc.uploadFailed') : errorText(submit.error)}</Alert>}
      <Button busy={submit.isPending} onClick={send} className="max-lg:w-full lg:self-start">{t(submit.error ? 'doc.again' : current ? 'doc.sendNew' : 'doc.send')}</Button>
      {current && <p className="text-sm">{t('doc.replaces', { n: current.version })}</p>}
    </Card>
  );
}

/** Each configured reviewer with the decision on this version. */
function Reviewers({ d, v }: { d: DocumentDetail; v: Version }) {
  const { t } = useTranslation('shared');
  return (
    <ul className="divide-y divide-line">
      {d.reviewers.map((role) => {
        const r = v.reviews.find((x) => x.as === role);
        return (
          <li key={role} className="flex items-center justify-between gap-3 py-2.5">
            <span className="min-w-0">{r && <bdi className="block font-medium">{r.reviewer}</bdi>}<span className={r ? 'text-sm text-calypso' : 'font-medium'}>{t(`core:role.${role}`)}</span></span>
            <Status tone={!r ? 'neutral' : r.decision === 'approved' ? 'success' : 'warning'}>{t(!r ? 'doc.waiting' : r.decision === 'approved' ? 'doc.approved' : 'doc.askedStatus')}</Status>
          </li>
        );
      })}
    </ul>
  );
}

const VersionFile = ({ v }: { v: Version }) => <div><FileLink href={downloadHref(fileUrl.submissionVersion(v.id))} name={v.file.name} size={v.file.size} /></div>;

function Current({ d }: { d: DocumentDetail }) {
  const { t } = useTranslation('shared');
  const v = currentOf(d);
  if (d.state === 'waived') return <Alert tone="info">{t('doc.waived')}</Alert>;
  if (!v) return <>{d.instructions && <Card title={t('doc.instructions')}><p dir="auto" className="whitespace-pre-wrap">{d.instructions}</p></Card>}<EmptyState title={t('doc.notSent')} text={t('doc.notSentText')} /></>;
  return (
    <Card title={t('doc.current')} action={<DocumentStateLabel state={d.state} overdue={d.overdue} />}>
      {v.downloadable && <VersionFile v={v} />}
      <Reviewers d={d} v={v} />
      {v.reviews.filter((r) => r.decision !== 'approved' && r.comments).map((r) => <Quote key={r.at} label={t('doc.asked', { name: r.reviewer, date: fmtDate(r.at) })}>{r.comments}</Quote>)}
      {d.state !== 'approved' && d.reviewers.length > 1 && <p className="text-sm">{t('doc.allNeeded')}</p>}
    </Card>
  );
}

function ToReview({ d, v }: { d: DocumentDetail; v: Version }) {
  const { t } = useTranslation('shared');
  return (
    <Card>
      <div className="flex flex-wrap items-start gap-3">
        <Avatar name={d.student.name} size={44} />
        <div className="min-w-0 grow basis-40"><h2 dir="auto" className="text-xl">{d.title}</h2><p className="text-sm text-calypso"><bdi>{d.student.name}</bdi> · {t('doc.version', { n: v.version })} · {t('doc.sentOn', { date: fmtDate(v.file.uploadedAt) })}</p></div>
        <Status tone="warning">{t('doc.yourReview')}</Status>
      </div>
      {v.downloadable && <VersionFile v={v} />}
      {d.instructions && <Quote label={t('doc.instructions')}>{d.instructions}</Quote>}
    </Card>
  );
}

function Decision({ d, v }: { d: DocumentDetail; v: Version }) {
  const { t } = useTranslation('shared');
  const errorText = useErrorText();
  const [asking, setAsking] = useState(false);
  const [comments, setComments] = useState('');
  const [tried, setTried] = useState(false);
  const review = useAction(api.documents.review);
  const decide = (decision: 'approved' | 'revision_requested') => review.mutate({ params: { id: d.id }, body: { versionId: v.id, decision, comments: comments.trim() || undefined } }, { onSuccess: () => { setAsking(false); toast(t('doc.saved')); } });
  const error = review.error && <Alert tone="error">{errorText(review.error)}</Alert>;
  const earlier = d.versions.find((x) => !x.current && x.version === v.version - 1)?.reviews.filter((r) => r.decision !== 'approved') ?? [];
  return (
    <Card title={t('doc.decision')}>
      {earlier.length ? earlier.map((r) => <Quote key={r.at} label={t('doc.asked', { name: r.reviewer, date: fmtDate(r.at) })}>{r.comments}</Quote>) : <p>{t('doc.decisionText')}</p>}
      <Reviewers d={d} v={v} />
      {!asking && error}
      <Button block busy={review.isPending && !asking} onClick={() => { setComments(''); review.mutate({ params: { id: d.id }, body: { versionId: v.id, decision: 'approved' } }, { onSuccess: () => toast(t('doc.saved')) }); }}>{t('doc.approve')}</Button>
      <Button block variant="secondary" onClick={() => { review.reset(); setTried(false); setComments(''); setAsking(true); }}>{t('doc.ask')}</Button>
      <Dialog open={asking} onClose={() => setAsking(false)} title={t('doc.ask')} footer={<><Button busy={review.isPending} onClick={() => { setTried(true); if (comments.trim()) decide('revision_requested'); }}>{t('doc.sendFeedback')}</Button><Button variant="secondary" onClick={() => setAsking(false)}>{t('core:cancel')}</Button></>}>
        <TextArea label={t('doc.what')} hint={t('doc.whatHint')} maxLength={4000} error={tried && !comments.trim() ? t('doc.whatMissing') : undefined} value={comments} onChange={(e) => setComments(e.target.value)} />
        <p>{t('doc.whatText')}</p>{error}
      </Dialog>
    </Card>
  );
}

function Versions({ d }: { d: DocumentDetail }) {
  const { t } = useTranslation('shared');
  if (!d.versions.length) return null;
  return (
    <Card title={t('doc.versions')}>
      <ul className="divide-y divide-line">
        {[...d.versions].sort((a, b) => b.version - a.version).map((v) => (
          <li key={v.id} className="flex flex-col gap-2 py-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <span><span className="block font-medium">{t('doc.version', { n: v.version })}</span><span className="text-sm text-calypso">{t('doc.sentOn', { date: fmtDate(v.file.uploadedAt) })} <bdi>{t('doc.by', { name: v.uploadedBy })}</bdi></span></span>
              {v.current ? <DocumentStateLabel state={d.state === 'resubmitted' ? 'under_review' : d.state} /> : <Status tone="neutral">{t('doc.replaced')}</Status>}
            </div>
            {!v.current && <><p className="text-sm">{t('doc.replacedText')}</p>{v.reviews.filter((r) => r.comments).map((r) => <Quote key={`${r.as}${r.at}`} label={r.decision === 'approved' ? `${r.reviewer} · ${t('doc.approved')}` : t('doc.asked', { name: r.reviewer, date: fmtDate(r.at) })}>{r.comments}</Quote>)}</>}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function DocumentView({ d }: { d: DocumentDetail }) {
  const { t, i18n } = useTranslation('shared');
  const v = currentOf(d);
  const reviewers = new Intl.ListFormat(i18n.language, { type: 'conjunction' }).format(d.reviewers.map((r) => t(`core:role.${r}`)));
  const reviewing = d.canReview && v;
  return (
    <Columns
      main={d.canSubmit ? <Submit d={d} /> : reviewing ? <ToReview d={d} v={v} /> : <Current d={d} />}
      side={
        <>
          {reviewing && <Decision d={d} v={v} />}
          <Card title={t('doc.details')}>
            <Details rows={[
              [t('doc.student'), <bdi>{d.student.name}</bdi>], [t('doc.due'), fmtDate(d.dueDate)], [t('doc.sentBy'), t(`core:role.${d.submitter}`)], [t('doc.reviewedBy'), reviewers],
              [t('doc.mandatory'), t(d.mandatory ? 'doc.yes' : 'doc.no')], [t('doc.status'), <DocumentStateLabel state={d.state} overdue={d.overdue} />],
            ]} />
            {d.templateId && <a href={downloadHref(fileUrl.template(d.templateId))} className={buttonClass('secondary')}><Icon name="document" size={18} />{t('doc.template')}</a>}
          </Card>
          <Versions d={d} />
        </>
      } />
  );
}

export function DocumentPage({ id }: { id: string }) {
  const { t } = useTranslation('shared');
  const { context } = useSession();
  const q = useApi(api.documents.get, { params: { id } });
  const d = q.data;
  // Coordinators have no Documents page of their own: they come from a training.
  const back = d && context?.role === 'university_coordinator' ? `/placements/${d.placementId}` : d && context?.role === 'company_coordinator' ? `/trainees/${d.placementId}` : context?.role.endsWith('coordinator') ? '/home' : '/documents';
  return <Page title={d ? (d.canReview ? t('doc.review') : d.title) : t('core:nav.documents')} back={back}><Query q={q}>{(x) => <DocumentView key={x.id} d={x} />}</Query></Page>;
}
