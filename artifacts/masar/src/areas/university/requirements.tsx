import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, fileUrl, type Major, type RequirementSetRow, type Term } from '@workspace/contracts';
import { Alert, Button, Card, Checkbox, Details, Dialog, EmptyState, FileUpload, Input, MessagePage, Query, Select, Status, Table, Tabs, TextLink, type Tone } from '@/components/m/ui';
import { Columns, Page } from '@/components/m/Page';
import { downloadHref, useApi } from '@/lib/api';
import { fmtDate, localName, today } from '@/lib/format';
import { ErrorNote, useAct, useParam } from './shared';

export const V_TONE: Record<string, Tone> = { published: 'success', draft: 'warning', retired: 'neutral' };
export const VersionStatus = ({ s }: { s: string }) => { const { t } = useTranslation('uniRequirements'); return <Status tone={V_TONE[s] ?? 'neutral'}>{t(s)}</Status>; };
const setStatus = (r: RequirementSetRow) => (r.published ? 'published' : r.draft ? 'draft' : 'retired');
const setHref = (r: RequirementSetRow) => `/requirements/sets/${r.major.id}/${r.term.id}`;

export function RequirementsPage() {
  const { t } = useTranslation('uniRequirements');
  const [tab, setTab] = useParam('tab', ['requirements', 'templates', 'majors', 'terms'] as const, 'requirements');
  return (
    <Page title={t('requirements')} tabs={<Tabs value={tab} onChange={setTab} items={(['requirements', 'templates', 'majors', 'terms'] as const).map((value) => ({ value, label: t(value) }))} />}>
      {tab === 'requirements' ? <Sets /> : tab === 'templates' ? <Templates /> : tab === 'majors' ? <Majors /> : <Terms />}
    </Page>
  );
}
function Intro({ text, button, onClick }: { text: string; button: string; onClick: () => void }) {
  return <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"><p>{text}</p><Button icon="plus" onClick={onClick}>{button}</Button></div>;
}

// ── requirements by major and term ──────────────────────
function Sets() {
  const { t } = useTranslation('uniRequirements');
  const q = useApi(api.university.requirements);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Intro text={t('intro')} button={t('newRequirements')} onClick={() => setOpen(true)} />
      <Query q={q}>{(all) => (
        <Table rows={all.filter((r) => r.setId)} rowKey={(r) => r.setId!} empty={<EmptyState title={t('empty')} text={t('emptyText')} />}
          columns={[{ head: t('major'), cell: (r) => localName(r.major) }, { head: t('term'), cell: (r) => <span dir="auto">{r.term.name}</span> }, { head: t('hours'), cell: (r) => r.published?.requiredHours ?? '—' }, { head: t('documents'), cell: (r) => r.published?.documents ?? '—' }]}
          status={{ head: t('status'), cell: (r) => <span className="inline-flex flex-wrap gap-1.5"><VersionStatus s={setStatus(r)} />{r.published && r.draft && <VersionStatus s="draft" />}</span> }}
          action={(r) => <TextLink href={!r.published && r.draft && r.versions.length <= 1 ? `/requirements/versions/${r.draft.id}` : setHref(r)} label={`${t('open')}: ${localName(r.major)}, ${r.term.name}`}>{t('open')}</TextLink>} />
      )}</Query>
      {open && <NewSet onClose={() => setOpen(false)} />}
    </>
  );
}
function NewSet({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('uniRequirements');
  const [, navigate] = useLocation();
  const majors = useApi(api.university.majors);
  const terms = useApi(api.university.terms);
  const [major, setMajor] = useState('');
  const [term, setTerm] = useState('');
  const [tried, setTried] = useState(false);
  const draft = useAct(api.university.draft);
  const m = majors.data?.filter((x) => x.active) ?? [];
  const tt = terms.data?.filter((x) => x.endsOn >= today()) ?? [];
  return (
    <Dialog open onClose={onClose} title={t('newRequirements')}
      footer={<><Button busy={draft.busy} onClick={() => (major && term ? draft.run({ body: { majorId: major, termId: term } }, null, (r) => navigate(r.id ? `/requirements/versions/${r.id}` : `/requirements/sets/${major}/${term}`)) : setTried(true))}>{t('create')}</Button><Button variant="secondary" onClick={onClose}>{t('core:cancel')}</Button></>}>
      {majors.data && terms.data && (!m.length || !tt.length) && <Alert tone="warning">{t('needBoth')}</Alert>}
      <Select label={t('major')} value={major} onChange={(e) => setMajor(e.target.value)} error={tried && !major ? t('core:required') : undefined}><option value="" />{m.map((x) => <option key={x.id} value={x.id}>{localName(x)}</option>)}</Select>
      <Select label={t('term')} value={term} onChange={(e) => setTerm(e.target.value)} error={tried && !term ? t('core:required') : undefined}><option value="" />{tt.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select>
      <ErrorNote error={draft.error ?? (majors.error || terms.error ? t('core:failedTitle') : undefined)} />
    </Dialog>
  );
}

export function VersionsPage() {
  const { t } = useTranslation('uniRequirements');
  const { major, term } = useParams<{ major: string; term: string }>();
  const [, navigate] = useLocation();
  const q = useApi(api.university.requirements);
  const draft = useAct(api.university.draft);
  const row = q.data?.find((r) => r.major.id === major && r.term.id === term);
  return (
    <Page title={t('versions')} back="/requirements" actions={row && !row.draft && <Button icon="plus" busy={draft.busy} onClick={() => draft.run({ body: { majorId: major, termId: term } }, null, (r) => r.id && navigate(`/requirements/versions/${r.id}`))}>{t('newVersion')}</Button>}>
      <Query q={q}>{() => row ? (
        <>
          <p>{t('versionsText', { major: localName(row.major), term: row.term.name })}</p>
          <ErrorNote error={draft.error} />
          <Table rows={[...row.versions].sort((a, b) => b.version - a.version)} rowKey={(v) => v.id} empty={<EmptyState title={t('empty')} />}
            columns={[{ head: t('version'), cell: (v) => t('versionN', { n: v.version }) }, { head: t('publishedOn'), cell: (v) => (v.publishedAt ? fmtDate(v.publishedAt, true) : t('notPublished')) }]}
            status={{ head: t('status'), cell: (v) => <VersionStatus s={v.status} /> }}
            action={(v) => <TextLink href={`/requirements/versions/${v.id}`} label={`${t(v.status === 'draft' ? 'edit' : 'open')}: ${t('versionN', { n: v.version })}`}>{t(v.status === 'draft' ? 'edit' : 'open')}</TextLink>} />
        </>
      ) : <NotFound />}</Query>
    </Page>
  );
}
const NotFound = () => { const { t } = useTranslation(); return <MessagePage icon="search" title={t('notFoundTitle')}><p>{t('notFoundText')}</p></MessagePage>; };

// ── templates ───────────────────────────────────────────
function Templates() {
  const { t } = useTranslation('uniRequirements');
  const q = useApi(api.university.templates);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Intro text={t('templatesText')} button={t('uploadTitle')} onClick={() => setOpen(true)} />
      <Query q={q}>{(rows) => (
        <Table rows={rows} rowKey={(r) => r.id} empty={<EmptyState title={t('noTemplates')} text={t('noTemplatesText')} />}
          columns={[{ head: t('template'), cell: (r) => <span dir="auto">{r.title}</span> }, { head: t('file'), cell: (r) => <bdi dir="ltr" className="break-all">{r.file.name}</bdi> }, { head: t('added'), cell: (r) => fmtDate(r.file.uploadedAt, true) }]}
          status={{ head: t('status'), cell: (r) => <Status tone={r.inUse ? 'info' : 'neutral'}>{t(r.inUse ? 'inUse' : 'notUsed')}</Status> }}
          action={(r) => <a href={downloadHref(fileUrl.template(r.id))} aria-label={`${t('download')}: ${r.title}`} className="font-medium text-calypso underline underline-offset-4 hover:text-ink">{t('download')}</a>} />
      )}</Query>
      {open && <UploadTemplate onClose={() => setOpen(false)} />}
    </>
  );
}
function UploadTemplate({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('uniRequirements');
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [tried, setTried] = useState(false);
  const up = useAct(api.university.uploadTemplate);
  const save = () => {
    setTried(true);
    if (!title.trim() || !file || file.size > 10 * 1024 * 1024) return;
    up.run({ body: { title: title.trim() }, files: { file } }, t('saved'), onClose);
  };
  return (
    <Dialog open onClose={onClose} title={t('uploadTitle')} footer={<><Button busy={up.busy} onClick={save}>{t('uploadTemplate')}</Button><Button variant="secondary" onClick={onClose}>{t('core:cancel')}</Button></>}>
      <Input label={t('templateName')} maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} error={tried && !title.trim() ? t('core:required') : undefined} />
      <FileUpload label={t('templateFile')} file={file} onFile={setFile} error={tried && !file ? t('fileRequired') : undefined} />
      <p className="text-sm text-calypso">{t('uploadText')}</p>
      <ErrorNote error={up.error} />
    </Dialog>
  );
}

// ── majors ──────────────────────────────────────────────
function Majors() {
  const { t } = useTranslation('uniRequirements');
  const q = useApi(api.university.majors);
  const [edit, setEdit] = useState<Major | 'new' | null>(null);
  return (
    <>
      <Intro text={t('majorsText')} button={t('addMajor')} onClick={() => setEdit('new')} />
      <Query q={q}>{(rows) => (
        <Table rows={rows} rowKey={(r) => r.id} empty={<EmptyState title={t('noMajors')} text={t('noMajorsText')} />}
          columns={[{ head: t('major'), cell: (r) => localName(r) }, { head: t('code'), cell: (r) => <bdi dir="ltr">{r.code}</bdi> }]}
          status={{ head: t('status'), cell: (r) => <Status tone={r.active ? 'success' : 'neutral'}>{t(r.active ? 'active' : 'notActive')}</Status> }}
          action={(r) => <Button variant="text" compact className="px-0 underline underline-offset-4" aria-label={`${t('edit')}: ${localName(r)}`} onClick={() => setEdit(r)}>{t('edit')}</Button>} />
      )}</Query>
      {edit && <MajorDialog major={edit === 'new' ? null : edit} onClose={() => setEdit(null)} />}
    </>
  );
}
function MajorDialog({ major, onClose }: { major: Major | null; onClose: () => void }) {
  const { t } = useTranslation('uniRequirements');
  const [name, setName] = useState(major?.name ?? '');
  const [nameAr, setNameAr] = useState(major?.nameAr ?? '');
  const [code, setCode] = useState(major?.code ?? '');
  const [active, setActive] = useState(major?.active ?? true);
  const [tried, setTried] = useState(false);
  const create = useAct(api.university.createMajor);
  const update = useAct(api.university.updateMajor);
  const locked = !!major?.inUse;
  const need = (v: string) => (tried && !v.trim() ? t('core:required') : undefined);
  const save = () => {
    setTried(true);
    if (!locked && (!name.trim() || !nameAr.trim() || !code.trim())) return;
    const names = { name: name.trim(), nameAr: nameAr.trim(), code: code.trim() };
    if (major) update.run({ params: { id: major.id }, body: locked ? { active } : { ...names, active } }, t('saved'), onClose);
    else create.run({ body: names }, t('saved'), onClose);
  };
  return (
    <Dialog open onClose={onClose} title={t(major ? 'editMajor' : 'addMajorTitle')} footer={<><Button busy={create.busy || update.busy} onClick={save}>{t(major ? 'core:saveChanges' : 'addMajor')}</Button><Button variant="secondary" onClick={onClose}>{t('core:cancel')}</Button></>}>
      {locked && <Alert tone="info">{t('majorLocked')}</Alert>}
      <Input label={t('nameEn')} dir="ltr" maxLength={200} readOnly={locked} value={name} onChange={(e) => setName(e.target.value)} error={need(name)} />
      <Input label={t('nameAr')} dir="rtl" maxLength={200} readOnly={locked} value={nameAr} onChange={(e) => setNameAr(e.target.value)} error={locked ? undefined : need(nameAr)} />
      <Input label={t('code')} dir="ltr" maxLength={20} className="rtl:text-right" readOnly={locked} value={code} onChange={(e) => setCode(e.target.value)} error={need(code)} />
      {major && <Checkbox checked={active} onChange={(e) => setActive(e.target.checked)} label={t('activeLabel')} />}
      <ErrorNote error={create.error ?? update.error} />
    </Dialog>
  );
}

// ── terms ───────────────────────────────────────────────
const termState = (x: Term) => (x.endsOn < today() ? 'ended' : x.startsOn > today() ? 'next' : 'current');
const TermStatus = ({ x }: { x: Term }) => { const { t } = useTranslation('uniRequirements'); const s = termState(x); return <Status tone={s === 'current' ? 'success' : s === 'next' ? 'info' : 'neutral'}>{t(s)}</Status>; };
function Terms() {
  const { t } = useTranslation('uniRequirements');
  const q = useApi(api.university.terms);
  const [edit, setEdit] = useState<Term | 'new' | null>(null);
  return (
    <>
      <Intro text={t('termsText')} button={t('addTerm')} onClick={() => setEdit('new')} />
      <Query q={q}>{(rows) => (
        <Table rows={[...rows].sort((a, b) => b.startsOn.localeCompare(a.startsOn))} rowKey={(r) => r.id} empty={<EmptyState title={t('noTerms')} text={t('noTermsText')} />}
          columns={[{ head: t('term'), cell: (r) => <span dir="auto">{r.name}</span> }, { head: t('code'), cell: (r) => <bdi dir="ltr">{r.code}</bdi> }, { head: t('dates'), cell: (r) => t('range', { from: fmtDate(r.startsOn), to: fmtDate(r.endsOn, true) }) }]}
          status={{ head: t('status'), cell: (r) => <TermStatus x={r} /> }}
          action={(r) => r.inUse ? <TextLink href={`/requirements/terms/${r.id}`} label={`${t('open')}: ${r.name}`}>{t('open')}</TextLink>
            : <Button variant="text" compact className="px-0 underline underline-offset-4" aria-label={`${t('edit')}: ${r.name}`} onClick={() => setEdit(r)}>{t('edit')}</Button>} />
      )}</Query>
      {edit && <TermDialog term={edit === 'new' ? null : edit} all={q.data ?? []} onClose={() => setEdit(null)} />}
    </>
  );
}
function TermDialog({ term, all, onClose }: { term: Term | null; all: Term[]; onClose: () => void }) {
  const { t } = useTranslation('uniRequirements');
  const [name, setName] = useState(term?.name ?? '');
  const [code, setCode] = useState(term?.code ?? '');
  const [startsOn, setStart] = useState(term?.startsOn ?? '');
  const [endsOn, setEnd] = useState(term?.endsOn ?? '');
  const [tried, setTried] = useState(false);
  const create = useAct(api.university.createTerm);
  const update = useAct(api.university.updateTerm);
  const need = (v: string) => (tried && !v.trim() ? t('core:required') : undefined);
  const wrong = !!startsOn && !!endsOn && endsOn <= startsOn;
  const overlap = startsOn && endsOn && !wrong ? all.find((x) => x.id !== term?.id && x.startsOn <= endsOn && x.endsOn >= startsOn) : undefined;
  const save = () => {
    setTried(true);
    if (!name.trim() || !code.trim() || !startsOn || !endsOn || wrong || overlap) return;
    const body = { name: name.trim(), code: code.trim(), startsOn, endsOn };
    if (term) update.run({ params: { id: term.id }, body }, t('saved'), onClose); else create.run({ body }, t('saved'), onClose);
  };
  return (
    <Dialog open onClose={onClose} title={t(term ? 'editTerm' : 'addTermTitle')} footer={<><Button busy={create.busy || update.busy} onClick={save}>{t(term ? 'core:saveChanges' : 'addTerm')}</Button><Button variant="secondary" onClick={onClose}>{t('core:cancel')}</Button></>}>
      <Input label={t('termName')} maxLength={200} value={name} onChange={(e) => setName(e.target.value)} error={need(name)} />
      <Input label={t('code')} dir="ltr" maxLength={20} className="rtl:text-right" value={code} onChange={(e) => setCode(e.target.value)} error={need(code)} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Input label={t('startDate')} type="date" value={startsOn} onChange={(e) => setStart(e.target.value)} error={need(startsOn)} />
        <Input label={t('endDate')} type="date" min={startsOn || undefined} value={endsOn} onChange={(e) => setEnd(e.target.value)} error={need(endsOn) ?? (wrong ? t('endError') : undefined)} />
      </div>
      {overlap && <Alert tone="warning">{t('overlap', { name: overlap.name })}</Alert>}
      <ErrorNote error={create.error ?? update.error} />
    </Dialog>
  );
}
export function TermPage() {
  const { t } = useTranslation('uniRequirements');
  const { id } = useParams<{ id: string }>();
  const terms = useApi(api.university.terms);
  const sets = useApi(api.university.requirements);
  return (
    <Page title={t('termTitle')} back="/requirements?tab=terms">
      <Query q={terms}>{(all) => <Query q={sets}>{(rows) => {
        const x = all.find((y) => y.id === id);
        if (!x) return <NotFound />;
        return (
          <Columns
            main={
              <>
                <h2 className="text-lg">{t('inThisTerm')}</h2>
                <Table rows={rows.filter((r) => r.term.id === id && r.setId)} rowKey={(r) => r.setId!} empty={<EmptyState title={t('empty')} />}
                  columns={[{ head: t('major'), cell: (r) => localName(r.major) }, { head: t('hours'), cell: (r) => r.published?.requiredHours ?? '—' }, { head: t('documents'), cell: (r) => r.published?.documents ?? '—' }]}
                  status={{ head: t('status'), cell: (r) => <VersionStatus s={setStatus(r)} /> }}
                  action={(r) => <TextLink href={setHref(r)} label={`${t('open')}: ${localName(r.major)}`}>{t('open')}</TextLink>} />
              </>
            }
            side={
              <Card title={<span dir="auto">{x.name}</span>} action={<TermStatus x={x} />}>
                <Details rows={[[t('code'), <bdi dir="ltr">{x.code}</bdi>], [t('startDate'), fmtDate(x.startsOn, true)], [t('endDate'), fmtDate(x.endsOn, true)]]} />
                {x.inUse && <Alert tone="info">{t('locked')}</Alert>}
              </Card>
            } />
        );
      }}</Query>}</Query>
    </Page>
  );
}
