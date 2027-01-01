import { useState, type FormEvent, type ReactNode } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type DocumentRequirement, type OpportunityDetail } from '@workspace/contracts';
import { Alert, Button, Card, Details, FileUpload, LinkButton, MessagePage, Query, Select, Status, TextArea } from '@/components/m/ui';
import { Columns, Page } from '@/components/m/Page';
import { toast } from '@/components/m/toast';
import { useAction, useApi } from '@/lib/api';
import { useSession } from '@/lib/session';
import { fmtDate, localName } from '@/lib/format';
import { MajorAlert, OrgHead, useErrorText, useMajorPending } from './common';

const MAX = 10 * 1024 * 1024;
const extensions = (r: DocumentRequirement) => r.formats.flatMap((f) => (f === 'jpg' ? ['.jpg', '.jpeg'] : [`.${f}`]));

/** One training place and its application form. */
export function PlacePage() {
  const { t } = useTranslation('student');
  const { id } = useParams<{ id: string }>();
  const q = useApi(api.opportunities.get, { params: { id: id! } });
  return (
    <Page title={t('place.title')} back={q.data ? `/companies/${q.data.company.id}` : '/companies'}>
      <Query q={q}>{(o) => <Place key={o.id} o={o} />}</Query>
    </Page>
  );
}

function Place({ o }: { o: OpportunityDetail }) {
  const { t } = useTranslation('student');
  const { me } = useSession();
  const [, navigate] = useLocation();
  const errorText = useErrorText();
  const pending = useMajorPending();
  const list = useApi(api.opportunities.list);
  const apply = useAction(api.opportunities.apply);
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [note, setNote] = useState('');
  const [tried, setTried] = useState(false);
  const company = localName(o.company);
  const open = o.status === 'published' && (!o.applyBy || new Date(o.applyBy).getTime() > Date.now());
  const siblings = (list.data ?? []).filter((x) => x.company.id === o.company.id && x.id !== o.id);

  const fileError = (r: DocumentRequirement) => {
    const f = files[r.id];
    if (!f) return tried && r.mandatory ? t('place.missing') : undefined;
    return extensions(r).some((x) => f.name.toLowerCase().endsWith(x)) ? undefined : t('place.badFormat');
  };
  const valid = o.requirements.every((r) => { const f = files[r.id]; return f ? f.size <= MAX && !fileError(r) : !r.mandatory; });
  const send = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!valid) return;
    apply.mutate({ params: { id: o.id }, body: { coverNote: note.trim() || undefined }, files: Object.fromEntries(Object.entries(files).map(([k, f]) => [k, f ?? undefined])) }, { onSuccess: () => toast(t('place.sentTitle')) });
  };

  if (apply.isSuccess) return <MessagePage icon="check" tone="success" title={t('place.sentTitle')} actions={<LinkButton block href="/companies?tab=applications">{t('home.seeApplications')}</LinkButton>}><p>{t('place.sentText', { company })}</p></MessagePage>;

  const facts = [o.location && [t('place.location'), <span dir="auto">{o.location}</span>], o.type && [t('place.type'), <span dir="auto">{o.type}</span>]].filter(Boolean) as [string, ReactNode][];
  return (
    <>
      <MajorAlert />
      <Columns
        main={<>
          <Card>
            <div className="grid gap-4 lg:grid-cols-2">
              <OrgHead name={company}><Status tone={open ? 'info' : 'neutral'}>{t(open ? 'companies.accepting' : 'companies.notAccepting')}</Status></OrgHead>
              <Select label={t('place.place')} value={o.id} onChange={(e) => navigate(`/places/${e.target.value}`)} hint={[o.places !== null && t('place.places', { count: o.places }), o.applyBy && t('place.applyBy', { date: fmtDate(o.applyBy) })].filter(Boolean).join(' ')}>
                {[o, ...siblings].map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
              </Select>
            </div>
            <h2 className="text-lg">{t('place.about')}</h2>
            <p dir="auto" className="break-words whitespace-pre-wrap">{o.description}</p>
            {facts.length > 0 && <Details rows={facts} />}
          </Card>
          {o.myApplicationId ? (
            <Card><p>{t('place.already')}</p><LinkButton block href={`/applications/${o.myApplicationId}`}>{t('companies.viewApplication')}</LinkButton></Card>
          ) : !open ? <Alert tone="warning">{t('place.closed')}</Alert> : (
            <Card title={t('place.documents')}>
              <form noValidate onSubmit={send} className="flex flex-col gap-4">
                {o.requirements.length ? (
                  <div className="grid items-start gap-4 md:grid-cols-2">
                    {o.requirements.map((r) => (
                      <div key={r.id} className="flex min-w-0 flex-col gap-1.5">
                        <FileUpload label={r.name} optional={!r.mandatory} accept={extensions(r).join(',')} file={files[r.id] ?? null} onFile={(f) => setFiles({ ...files, [r.id]: f })} error={fileError(r)} />
                        <p className="text-sm text-calypso">{t('place.formats', { formats: '' })}<bdi dir="ltr">{r.formats.map((f) => f.toUpperCase()).join(', ')}</bdi></p>
                        {r.instructions && <p dir="auto" className="text-sm whitespace-pre-wrap">{r.instructions}</p>}
                      </div>
                    ))}
                  </div>
                ) : <p>{t('place.noDocuments')}</p>}
                <TextArea optional label={t('place.message')} hint={t('place.messageHint')} maxLength={2000} value={note} onChange={(e) => setNote(e.target.value)} />
                {apply.error && <Alert tone="error">{errorText(apply.error)}</Alert>}
                <div className="flex flex-col gap-3 lg:flex-row"><Button type="submit" busy={apply.isPending} disabled={pending}>{t('place.send')}</Button><LinkButton variant="secondary" href={`/companies/${o.company.id}`}>{t('core:cancel')}</LinkButton></div>
              </form>
            </Card>
          )}
        </>}
        side={<>
          <Card title={t('place.willSee')}>
            <Details rows={[[t('place.name'), me!.user.name], [t('place.university'), localName(me!.student?.university)], [t('place.major'), localName(me!.student?.major)], [t('place.email'), <bdi dir="ltr" className="break-all">{me!.user.email}</bdi>]]} />
            <p className="text-sm text-calypso">{t('place.readsDocs')}</p>
          </Card>
          <Alert tone="info">{t('place.once')}</Alert>
        </>} />
    </>
  );
}
