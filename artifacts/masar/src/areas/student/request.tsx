import { useState, type FormEvent } from 'react';
import { useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api } from '@workspace/contracts';
import { Alert, Button, Card, Input, LinkButton, MessagePage, Query, TextArea } from '@/components/m/ui';
import { Columns, Page } from '@/components/m/Page';
import { toast } from '@/components/m/toast';
import { useAction, useApi, type ApiError } from '@/lib/api';
import { localName } from '@/lib/format';
import { MajorAlert, OrgHead, arrange, useErrorText, useMajorPending, usePlacements } from './common';

interface Values { startDate: string; endDate: string; note: string }
function RequestForm({ company, detail, initial, submit, cancel, busy, error, onSend, blocked }: {
  company: string; detail?: string | null; initial: Values; submit: string; cancel: string; busy: boolean; error: ApiError | null; onSend: (v: Values) => void; blocked?: boolean;
}) {
  const { t } = useTranslation('student');
  const errorText = useErrorText();
  const [v, setV] = useState(initial);
  const [tried, setTried] = useState(false);
  const required = (x: string) => (tried && !x ? t('core:required') : undefined);
  const order = !!v.startDate && !!v.endDate && v.endDate <= v.startDate;
  const send = (e: FormEvent) => { e.preventDefault(); setTried(true); if (v.startDate && v.endDate && !order) onSend(v); };
  return (
    <Columns
      main={
        <Card>
          <form noValidate onSubmit={send} className="flex flex-col gap-4">
            <OrgHead name={company} detail={detail} />
            <div className="grid gap-4 md:grid-cols-2">
              <Input type="date" label={t('request.start')} value={v.startDate} onChange={(e) => setV({ ...v, startDate: e.target.value })} error={required(v.startDate)} />
              <Input type="date" label={t('request.end')} min={v.startDate || undefined} value={v.endDate} onChange={(e) => setV({ ...v, endDate: e.target.value })} error={required(v.endDate) ?? (tried && order ? t('request.endBefore') : undefined)} />
            </div>
            <TextArea optional label={t('request.note')} maxLength={1000} value={v.note} onChange={(e) => setV({ ...v, note: e.target.value })} />
            {error && <Alert tone="error">{errorText(error)}</Alert>}
            <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={busy} disabled={blocked}>{submit}</Button><LinkButton variant="secondary" href={cancel}>{t('core:cancel')}</LinkButton></div>
          </form>
        </Card>
      }
      side={<Card title={t('request.next')}><ol className="list-decimal space-y-2 ps-5">{(['s1', 's2', 's3', 's4'] as const).map((k) => <li key={k}>{t(`request.${k}`)}</li>)}</ol></Card>} />
  );
}

function Blocked({ company }: { company?: string }) {
  const { t } = useTranslation('student');
  return <MessagePage icon="lock" tone="warning" title={t('request.blockedTitle')} actions={<LinkButton block href="/training">{t('openTraining')}</LinkButton>}><p>{company ? t('request.blockedText', { company }) : t('request.blockedGeneric')}</p></MessagePage>;
}

export function RequestPage() {
  const { t } = useTranslation('student');
  const { id } = useParams<{ id: string }>();
  const company = useApi(api.companies.get, { params: { id: id! } });
  const placements = usePlacements();
  const request = useAction(api.placements.request);
  const pending = useMajorPending();
  const back = `/companies/${id}`;
  return (
    <Page title={t('companies.request')} back={back}>
      <MajorAlert />
      <Query q={company}>{(c) => <Query q={placements}>{(list) => {
        const name = localName(c);
        if (request.isSuccess) return <MessagePage icon="check" tone="success" title={t('request.sentTitle')} actions={<LinkButton block href={request.data.id ? `/training/${request.data.id}` : '/training'}>{t('seeProgress')}</LinkButton>}><p>{t('request.sentText', { company: name })}</p></MessagePage>;
        const { committed } = arrange(list);
        if (committed || request.error?.code === 'committed') return <Blocked company={committed ? localName(committed.company) : undefined} />;
        return <RequestForm company={name} detail={c.city} initial={{ startDate: '', endDate: '', note: '' }} submit={t('request.send')} cancel={back} busy={request.isPending} error={request.error} blocked={pending}
          onSend={(v) => request.mutate({ body: { companyId: c.id, startDate: v.startDate, endDate: v.endDate, note: v.note.trim() || undefined } }, { onSuccess: () => toast(t('request.sentTitle')) })} />;
      }}</Query>}</Query>
    </Page>
  );
}

/** Edit a request that was returned for changes, then send it again. */
export function ResubmitPage() {
  const { t } = useTranslation('student');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.placements.get, { params: { id: id! } });
  const resubmit = useAction(api.placements.resubmit);
  const back = `/training/${id}`;
  return (
    <Page title={t('request.editTitle')} back={back}>
      <Query q={q}>{(p) => {
        const name = localName(p.company);
        if (resubmit.isSuccess) return <MessagePage icon="check" tone="success" title={t('request.sentTitle')} actions={<LinkButton block href={back}>{t('seeProgress')}</LinkButton>}><p>{t('request.sentText', { company: name })}</p></MessagePage>;
        if (resubmit.error?.code === 'committed') return <Blocked />;
        if (!p.actions.includes('resubmit')) return <MessagePage icon="lock" title={t('request.notEditable')} actions={<LinkButton block href={back}>{t('seeProgress')}</LinkButton>} />;
        return (
          <>
            {p.returnReason && <Alert tone="warning"><span dir="auto">{p.returnReason}</span></Alert>}
            <RequestForm company={name} detail={p.term} initial={{ startDate: p.plannedStart ?? '', endDate: p.plannedEnd ?? '', note: p.note ?? '' }} submit={t('request.again')} cancel={back} busy={resubmit.isPending} error={resubmit.error}
              onSend={(v) => resubmit.mutate({ params: { id: p.id }, body: { startDate: v.startDate, endDate: v.endDate, note: v.note.trim() || undefined } }, { onSuccess: () => toast(t('request.sentTitle')) })} />
          </>
        );
      }}</Query>
    </Page>
  );
}
