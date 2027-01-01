import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, fileUrl, type ExtensionPolicy, type Recurrence, type RequiredDocument, type RequirementVersion, type ReviewerType, type SubmitterType } from '@workspace/contracts';
import { Alert, Button, Card, Checkbox, ConfirmDialog, Details, Input, LinkButton, MessagePage, Query, Select, Table, TextArea, TextLink } from '@/components/m/ui';
import { Page } from '@/components/m/Page';
import { downloadHref, useApi } from '@/lib/api';
import { fmtDate, localName } from '@/lib/format';
import { ErrorNote, useAct } from './shared';
import { VersionStatus } from './requirements';

const POLICIES: ExtensionPolicy[] = ['prohibited', 'within_term', 'beyond_term'];
const REVIEWERS: ReviewerType[] = ['university_supervisor', 'company_supervisor', 'university_coordinator', 'company_coordinator'];
const SUBMITTERS: SubmitterType[] = ['student', ...REVIEWERS];
/** ISO week days, 1 = Monday; shown from Sunday, the first day of the local week. */
const WEEK = [7, 1, 2, 3, 4, 5, 6];
function useDayName() {
  const { i18n } = useTranslation();
  const f = new Intl.DateTimeFormat(i18n.language === 'ar' ? 'ar-JO' : 'en-GB', { weekday: 'long', timeZone: 'UTC' });
  return (iso: number) => f.format(new Date(Date.UTC(2024, 0, iso))); // 1 January 2024 was a Monday
}
function useWhen() {
  const { t } = useTranslation('uniRequirements');
  const dayName = useDayName();
  return (d: RequiredDocument) =>
    d.recurrence === 'once' ? (d.dueDate ? t('onceOn', { date: fmtDate(d.dueDate) }) : t('rec.once'))
      : d.recurrence === 'daily' ? t('everyDays', { count: d.interval })
        : d.recurrence === 'weekly' ? (d.dueDayOfWeek ? t('everyWeeks', { count: d.interval, day: dayName(d.dueDayOfWeek) }) : t('rec.weekly'))
          : d.dueDayOfMonth ? t('everyMonths', { count: d.interval, day: d.dueDayOfMonth }) : t('rec.monthly');
}

export function VersionPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation('uniRequirements');
  const q = useApi(api.university.version, { params: { id } });
  const v = q.data;
  if (v?.status === 'draft' && !q.error) return <Editor key={v.id} v={v} />;
  return (
    <Page title={t('viewTitle')} back={v ? `/requirements/sets/${v.major.id}/${v.term.id}` : '/requirements'}>
      <Query q={q}>{(x) => (
        <>
          <Card>
            <VersionHead v={x} />
            <Details rows={[[t('trainingHours'), x.requiredHours], [t('dailyMax'), x.dailyMaxHours], [t('policy'), t(`policies.${x.extensionPolicy}`)], [t('publishedOn'), fmtDate(x.publishedAt, true)]]} />
          </Card>
          <h2 className="text-lg">{t('documents')}</h2>
          <DocumentsTable v={x} />
        </>
      )}</Query>
    </Page>
  );
}
function VersionHead({ v }: { v: RequirementVersion }) {
  const { t } = useTranslation('uniRequirements');
  const sets = useApi(api.university.requirements);
  const old = sets.data?.find((s) => s.setId === v.setId)?.published?.version;
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h2 className="text-lg">{t('subtitle', { major: localName(v.major), term: v.term.name })}</h2><p className="text-sm text-calypso">{v.status !== 'draft' ? t('lockedText', { n: v.version }) : old ? t('draftOver', { n: v.version, old }) : t('draftOnly', { n: v.version })}</p></div>
      <VersionStatus s={v.status} />
    </div>
  );
}
function DocumentsTable({ v, onEdit }: { v: RequirementVersion; onEdit?: (d: RequiredDocument) => void }) {
  const { t, i18n } = useTranslation('uniRequirements');
  const when = useWhen();
  const reviewers = (r: ReviewerType[]) => r.length === 2 && r.every((x) => x.endsWith('supervisor')) ? t('bothSupervisors') : r.map((x) => t(`people.${x}`)).join(i18n.language === 'ar' ? '، ' : ', ');
  return (
    <Table rows={v.documents} rowKey={(d) => d.id} empty={<Card><p>{t('noDocuments')}</p></Card>}
      columns={[
        { head: t('document'), cell: (d) => <span dir="auto">{d.title}{!d.mandatory && <span className="block text-sm font-normal text-calypso">{t('optionalDoc')}</span>}</span> },
        { head: t('when'), cell: when }, { head: t('sentBy'), cell: (d) => t(`people.${d.submitter}`) }, { head: t('reviewedBy'), cell: (d) => reviewers(d.reviewers) },
        { head: t('template'), cell: (d) => d.templateId ? <a href={downloadHref(fileUrl.template(d.templateId))} dir="auto" className="text-calypso underline underline-offset-4">{d.templateName ?? t('download')}</a> : '—' },
      ]}
      action={onEdit && ((d) => <Button variant="text" compact className="px-0 underline underline-offset-4" aria-label={`${t('edit')}: ${d.title}`} onClick={() => onEdit(d)}>{t('edit')}</Button>)} />
  );
}

function Editor({ v }: { v: RequirementVersion }) {
  const { t } = useTranslation('uniRequirements');
  const [, navigate] = useLocation();
  const [hours, setHours] = useState(String(v.requiredHours));
  const [daily, setDaily] = useState(String(v.dailyMaxHours));
  const [policy, setPolicy] = useState(v.extensionPolicy);
  const [publishing, setPublishing] = useState(false);
  const save = useAct(api.university.updateVersion);
  const publish = useAct(api.university.publish);
  const h = Number(hours), d = Number(daily);
  const badHours = !hours.trim() || !(h >= 1 && h <= 5000), badDaily = !daily.trim() || !(d >= 0.5 && d <= 24);
  const dirty = h !== v.requiredHours || d !== v.dailyMaxHours || policy !== v.extensionPolicy;
  const versions = `/requirements/sets/${v.major.id}/${v.term.id}`;
  /** Unsaved numbers are stored before leaving the page or publishing. */
  const saved = (then: () => void, message: string | null = null) => {
    if (badHours || badDaily) return;
    if (!dirty) { if (message) save.run({ params: { id: v.id }, body: { requiredHours: h, dailyMaxHours: d, extensionPolicy: policy } }, message, then); else then(); return; }
    save.run({ params: { id: v.id }, body: { requiredHours: h, dailyMaxHours: d, extensionPolicy: policy } }, message, then);
  };
  return (
    <Page title={t('editTitle')} back={versions}
      actions={<><Button disabled={badHours || badDaily} onClick={() => setPublishing(true)}>{t('publish')}</Button><Button variant="secondary" busy={save.busy} disabled={badHours || badDaily} onClick={() => saved(() => navigate(versions), t('saved'))}>{t('saveDraft')}</Button></>}>
      <Card>
        <VersionHead v={v} />
        <div className="grid gap-4 lg:grid-cols-3">
          <Input label={t('trainingHours')} type="number" inputMode="decimal" min={1} max={5000} step="any" value={hours} onChange={(e) => setHours(e.target.value)} error={badHours ? t('hoursError') : undefined} />
          <Input label={t('dailyMax')} type="number" inputMode="decimal" min={0.5} max={24} step="any" value={daily} onChange={(e) => setDaily(e.target.value)} error={badDaily ? t('dailyError') : undefined} />
          <Select label={t('policy')} hint={t('policyHint')} value={policy} onChange={(e) => setPolicy(e.target.value as ExtensionPolicy)}>{POLICIES.map((p) => <option key={p} value={p}>{t(`policies.${p}`)}</option>)}</Select>
        </div>
        {!publishing && <ErrorNote error={save.error} />}
      </Card>
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg">{t('documents')}</h2><Button variant="secondary" compact icon="plus" disabled={badHours || badDaily} busy={save.busy} onClick={() => saved(() => navigate(`/requirements/versions/${v.id}/documents/new`))}>{t('addDocument')}</Button></div>
      <DocumentsTable v={v} onEdit={(x) => saved(() => navigate(`/requirements/versions/${v.id}/documents/${x.id}`))} />
      <ConfirmDialog open={publishing} onClose={() => { setPublishing(false); publish.reset(); }} title={t('publishTitle', { n: v.version })} text={t('publishText')} confirm={t('publish')} busy={save.busy || publish.busy} error={save.error ?? publish.error}
        onConfirm={() => saved(() => publish.run({ params: { id: v.id } }, t('publishedToast'), () => navigate(versions)))}>
        <Alert tone="info">{t('publishInfo', { n: v.version })}</Alert>
      </ConfirmDialog>
    </Page>
  );
}

export function RequiredDocumentPage() {
  const { t } = useTranslation('uniRequirements');
  const { id, doc } = useParams<{ id: string; doc: string }>();
  const q = useApi(api.university.version, { params: { id } });
  const back = `/requirements/versions/${id}`;
  return (
    <Page title={t(doc === 'new' ? 'addTitle' : 'editDocTitle')} back={back}>
      <Query q={q}>{(v) => {
        const d = v.documents.find((x) => x.id === doc);
        if (v.status !== 'draft') return <Alert tone="info">{t('lockedText', { n: v.version })} <TextLink href={back}>{t('open')}</TextLink></Alert>;
        if (!d && doc !== 'new') return <MessagePage icon="search" title={t('core:notFoundTitle')}><p>{t('core:notFoundText')}</p></MessagePage>;
        return <DocumentForm key={doc} versionId={v.id} term={v.term} d={d} back={back} />;
      }}</Query>
    </Page>
  );
}
function DocumentForm({ versionId, term, d, back }: { versionId: string; term: RequirementVersion['term']; d?: RequiredDocument; back: string }) {
  const { t } = useTranslation('uniRequirements');
  const [, navigate] = useLocation();
  const dayName = useDayName();
  const templates = useApi(api.university.templates);
  const [f, setF] = useState({
    title: d?.title ?? '', instructions: d?.instructions ?? '', mandatory: d?.mandatory ?? true, recurrence: (d?.recurrence ?? 'once') as Recurrence, interval: String(d?.interval ?? 1),
    dueDate: d?.dueDate ?? '', dow: d?.dueDayOfWeek ?? 4, dom: d?.dueDayOfMonth ?? 1, submitter: (d?.submitter ?? 'student') as SubmitterType,
    reviewers: d?.reviewers ?? (['university_supervisor', 'company_supervisor'] as ReviewerType[]), templateId: d?.templateId ?? '',
  });
  const set = (x: Partial<typeof f>) => setF((old) => ({ ...old, ...x }));
  const [tried, setTried] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const add = useAct(api.university.addDocument);
  const update = useAct(api.university.updateDocument);
  const remove = useAct(api.university.deleteDocument);
  const interval = Number(f.interval);
  const badInterval = f.recurrence !== 'once' && !(Number.isInteger(interval) && interval >= 1 && interval <= 12);
  const done = () => navigate(back);
  const submit = () => {
    setTried(true);
    if (!f.title.trim() || badInterval || !f.reviewers.length) return;
    const body = {
      title: f.title.trim(), instructions: f.instructions.trim(), mandatory: f.mandatory, recurrence: f.recurrence, interval: f.recurrence === 'once' ? 1 : interval,
      dueDate: f.recurrence === 'once' ? f.dueDate || null : null, dueDayOfWeek: f.recurrence === 'weekly' ? f.dow : null, dueDayOfMonth: f.recurrence === 'monthly' ? f.dom : null,
      submitter: f.submitter, reviewers: f.reviewers, templateId: f.templateId || null,
    };
    if (d) update.run({ params: { id: d.id }, body }, t('saved'), done); else add.run({ params: { id: versionId }, body }, t('saved'), done);
  };
  return (
    <Card className="max-w-[860px]">
      <form noValidate className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <div className="grid gap-4 lg:grid-cols-2">
          <Input label={t('docName')} maxLength={200} value={f.title} onChange={(e) => set({ title: e.target.value })} error={tried && !f.title.trim() ? t('core:required') : undefined} />
          <Select label={t('template')} optional value={f.templateId} onChange={(e) => set({ templateId: e.target.value })}>
            <option value="">{t('noTemplate')}</option>
            {d?.templateId && !templates.data?.some((x) => x.id === d.templateId) && <option value={d.templateId}>{d.templateName}</option>}
            {templates.data?.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
          </Select>
          <Select label={t('howOften')} value={f.recurrence} onChange={(e) => set({ recurrence: e.target.value as Recurrence })}>{(['once', 'daily', 'weekly', 'monthly'] as const).map((r) => <option key={r} value={r}>{t(`rec.${r}`)}</option>)}</Select>
          {f.recurrence === 'once' && <Input label={t('dueDate')} optional type="date" min={term.startsOn} hint={t('dueDateHint')} value={f.dueDate} onChange={(e) => set({ dueDate: e.target.value })} />}
          {f.recurrence === 'weekly' && <Select label={t('dueDay')} value={f.dow} onChange={(e) => set({ dow: Number(e.target.value) })}>{WEEK.map((n) => <option key={n} value={n}>{dayName(n)}</option>)}</Select>}
          {f.recurrence === 'monthly' && <Select label={t('dueDay')} hint={t('monthDayHint')} value={f.dom} onChange={(e) => set({ dom: Number(e.target.value) })}>{Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{t('monthDay', { n: i + 1 })}</option>)}</Select>}
          {f.recurrence !== 'once' && <Input label={t('interval')} type="number" min={1} max={12} step={1} hint={t(`intervalHint.${f.recurrence}`)} value={f.interval} onChange={(e) => set({ interval: e.target.value })} error={badInterval ? t('intervalError') : undefined} />}
          <Select label={t('sentBy')} value={f.submitter} onChange={(e) => { const submitter = e.target.value as SubmitterType; set({ submitter, reviewers: f.reviewers.filter((r) => r !== submitter) }); }}>{SUBMITTERS.map((s) => <option key={s} value={s}>{t(`people.${s}`)}</option>)}</Select>
          <fieldset><legend className="font-medium">{t('reviewedBy')}</legend>
            {REVIEWERS.filter((r) => r !== f.submitter).map((r) => <Checkbox key={r} checked={f.reviewers.includes(r)} onChange={(e) => set({ reviewers: e.target.checked ? [...f.reviewers, r] : f.reviewers.filter((x) => x !== r) })} label={t(`people.${r}`)} />)}
            {tried && !f.reviewers.length && <p role="alert" className="text-sm text-danger">{t('reviewerError')}</p>}
          </fieldset>
        </div>
        <TextArea label={t('instructions')} optional maxLength={4000} value={f.instructions} onChange={(e) => set({ instructions: e.target.value })} />
        <Checkbox checked={f.mandatory} onChange={(e) => set({ mandatory: e.target.checked })} label={t('mandatory')} />
        <ErrorNote error={add.error ?? update.error} />
        <div className="flex flex-col gap-3 lg:flex-row">
          <Button type="submit" busy={add.busy || update.busy}>{t(d ? 'core:saveChanges' : 'addDocument')}</Button><LinkButton variant="secondary" href={back}>{t('core:cancel')}</LinkButton>
          {d && <Button variant="text" className="lg:ms-auto" onClick={() => setDeleting(true)}>{t('deleteDoc')}</Button>}
        </div>
      </form>
      {d && <ConfirmDialog open={deleting} onClose={() => { setDeleting(false); remove.reset(); }} title={t('deleteTitle')} text={t('deleteText')} confirm={t('deleteDoc')} busy={remove.busy} error={remove.error} onConfirm={() => remove.run({ params: { id: d.id } }, t('deleted'), done)} />}
    </Card>
  );
}
