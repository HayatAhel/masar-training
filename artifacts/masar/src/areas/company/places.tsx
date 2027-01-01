import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type FileFormat, type OpportunityDetail } from '@workspace/contracts';
import { Columns, Page } from '@/components/m/Page';
import { Alert, Button, Card, Checkbox, ConfirmDialog, Input, Query, Select, Status, TextArea, cx } from '@/components/m/ui';
import { toast } from '@/components/m/toast';
import { useAction, useApi } from '@/lib/api';
import { today } from '@/lib/format';
import { dayOf, useErrorText, useTried } from './shared';

const FORMATS: FileFormat[] = ['pdf', 'doc', 'docx', 'png', 'jpg'];
/** Stored as readable text because students see the same field. */
const TYPES = { 'In the office': 'office', Remote: 'remote', 'Office and remote': 'hybrid' } as const;
interface Doc { key: number; name: string; instructions: string; mandatory: boolean; formats: FileFormat[] }
let nextKey = 1;

function Documents({ docs, onChange, tried, disabled }: { docs: Doc[]; onChange: (d: Doc[]) => void; tried: boolean; disabled: boolean }) {
  const { t } = useTranslation('company');
  const set = (key: number, patch: Partial<Doc>) => onChange(docs.map((d) => (d.key === key ? { ...d, ...patch } : d)));
  return (
    <Card title={t('place.send')}>
      <p className="text-sm text-calypso">{t('place.sendText')}</p>
      {!docs.length && <p>{t('place.noDocuments')}</p>}
      {docs.map((d, i) => (
        <fieldset key={d.key} disabled={disabled} className="flex min-w-0 flex-col gap-3 rounded-xl border border-line p-3.5">
          <legend className="px-1 text-sm font-medium text-calypso">{t('place.documentN', { n: i + 1 })}</legend>
          <Input label={t('place.documentName')} maxLength={120} value={d.name} onChange={(e) => set(d.key, { name: e.target.value })} error={tried && !d.name.trim() ? t('core:required') : undefined} />
          <TextArea label={t('place.instructions')} optional rows={2} maxLength={1000} value={d.instructions} onChange={(e) => set(d.key, { instructions: e.target.value })} />
          <Checkbox label={t('place.mandatory')} checked={d.mandatory} onChange={(e) => set(d.key, { mandatory: e.target.checked })} />
          <div role="group" aria-label={t('place.formats')}>
            <p className="font-medium">{t('place.formats')}</p>
            <div className="flex flex-wrap gap-x-4">{FORMATS.map((f) => <Checkbox key={f} label={<bdi dir="ltr">{f.toUpperCase()}</bdi>} checked={d.formats.includes(f)} onChange={(e) => set(d.key, { formats: e.target.checked ? [...d.formats, f] : d.formats.filter((x) => x !== f) })} />)}</div>
            {tried && !d.formats.length && <p className="text-sm text-danger">{t('place.chooseFormat')}</p>}
          </div>
          {!disabled && <Button variant="text" compact icon="close" className="self-start" aria-label={`${t('core:remove')}: ${d.name || t('place.documentN', { n: i + 1 })}`} onClick={() => onChange(docs.filter((x) => x.key !== d.key))}>{t('core:remove')}</Button>}
        </fieldset>
      ))}
      {!disabled && docs.length < 10 && <Button variant="secondary" icon="plus" onClick={() => onChange([...docs, { key: nextKey++, name: '', instructions: '', mandatory: true, formats: ['pdf'] }])}>{t('place.addDocument')}</Button>}
    </Card>
  );
}

function PlaceForm({ place }: { place?: OpportunityDetail }) {
  const { t } = useTranslation('company');
  const [, navigate] = useLocation();
  const create = useAction(api.opportunities.create);
  const update = useAction(api.opportunities.update);
  const status = useAction(api.opportunities.setStatus);
  const error = useErrorText();
  const { tried, fail } = useTried();
  const [closing, setClosing] = useState(false);
  const [f, setF] = useState({
    title: place?.title ?? '', description: place?.description ?? '', places: String(place?.places ?? ''), applyBy: place?.applyBy ? dayOf(place.applyBy) : '',
    location: place?.location ?? '', type: place?.type ?? 'In the office',
  });
  const [docs, setDocs] = useState<Doc[]>(() => place?.requirements.map((r) => ({ key: nextKey++, name: r.name, instructions: r.instructions ?? '', mandatory: r.mandatory, formats: r.formats })) ?? []);
  const state = place?.status ?? 'draft';
  const locked = state === 'archived';
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const need = (v: string) => (tried && !v.trim() ? t('core:required') : undefined);
  const count = Number(f.places);
  const badCount = !Number.isInteger(count) || count < 1 || count > 500;
  const done = (message: string) => () => { toast(t(message)); navigate('/requests?tab=places'); };

  const save = (publish: boolean) => {
    const past = publish && f.applyBy < today() && state !== 'published';
    if (Object.values(f).some((v) => !v.trim()) || badCount || past || docs.some((d) => !d.name.trim() || !d.formats.length)) return fail();
    const body = { ...f, places: count, publish, requirements: docs.map(({ key: _key, instructions, ...d }) => ({ ...d, instructions: instructions.trim() || undefined })) };
    if (!place) return create.mutate({ body }, { onSuccess: done(publish ? 'place.published' : 'core:saved') });
    const reopen = publish && (state === 'paused' || state === 'closed');
    update.mutate({ params: { id: place.id }, body }, {
      onSuccess: () => (reopen ? status.mutate({ params: { id: place.id }, body: { status: 'published' } }, { onSuccess: done('place.published') }) : done(publish && state === 'draft' ? 'place.published' : 'core:saved')()),
    });
  };
  const move = (next: 'paused' | 'closed', message: string) => status.mutate({ params: { id: place!.id }, body: { status: next } }, { onSuccess: done(message) });
  const busy = create.isPending || update.isPending || status.isPending;
  const failure = create.error ?? update.error ?? status.error;
  const open = state === 'published';
  return (
    <>
      <Columns
        main={<Card>
          {place && <Status tone={open ? 'success' : state === 'draft' || state === 'paused' ? 'warning' : 'neutral'}>{t(`placeStatus.${state}`)}</Status>}
          <form noValidate onSubmit={(e) => { e.preventDefault(); save(open || state === 'draft'); }}>
            <fieldset disabled={locked} className="flex min-w-0 flex-col gap-4">
              <Input label={t('place.title')} maxLength={200} value={f.title} onChange={set('title')} error={need(f.title)} />
              <TextArea label={t('place.work')} maxLength={5000} value={f.description} onChange={set('description')} error={need(f.description)} />
              <div className="grid gap-4 lg:grid-cols-2">
                <Input type="number" inputMode="numeric" min={1} max={500} label={t('place.count')} value={f.places} onChange={set('places')} error={need(f.places) ?? (tried && badCount ? t('place.countError') : undefined)} />
                <Input type="date" label={t('place.applyBy')} min={open ? undefined : today()} value={f.applyBy} onChange={set('applyBy')} error={need(f.applyBy) ?? (tried && !open && f.applyBy < today() ? t('place.pastDate') : undefined)} />
                <Input label={t('place.location')} maxLength={200} value={f.location} onChange={set('location')} error={need(f.location)} />
                <Select label={t('place.type')} value={f.type} onChange={set('type')}>
                  {Object.entries(TYPES).map(([v, k]) => <option key={v} value={v}>{t(`place.types.${k}`)}</option>)}
                  {!(f.type in TYPES) && <option value={f.type}>{f.type}</option>}
                </Select>
              </div>
              {tried && <p role="alert" className="text-danger">{t('fixFields')}</p>}
              {failure && <Alert tone="error">{error(failure)}</Alert>}
              {!locked && (
                <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap">
                  <Button type="submit" busy={busy}>{t(state === 'draft' ? 'place.open' : 'core:saveChanges')}</Button>
                  {state === 'draft' && <Button variant="secondary" busy={busy} onClick={() => save(false)}>{t('place.saveDraft')}</Button>}
                  {(state === 'paused' || state === 'closed') && <Button variant="secondary" busy={busy} onClick={() => save(true)}>{t('place.open')}</Button>}
                  {open && <Button variant="secondary" busy={busy} onClick={() => move('paused', 'place.pausedToast')}>{t('place.pause')}</Button>}
                  {(open || state === 'paused') && <Button variant="text" onClick={() => setClosing(true)}>{t('place.close')}</Button>}
                </div>
              )}
            </fieldset>
          </form>
        </Card>}
        side={<Documents docs={docs} onChange={setDocs} tried={tried} disabled={locked} />} />
      {place && <ConfirmDialog open={closing} onClose={() => setClosing(false)} title={t('place.closeTitle')} text={cx(t('place.closeText', { title: place.title }), place.applications > 0 && t('place.closeAnswer'))} confirm={t('place.close')} busy={status.isPending} error={error(status.error)} onConfirm={() => move('closed', 'place.closedToast')} />}
    </>
  );
}
export function PlacePage() {
  const { t } = useTranslation('company');
  const { id } = useParams<{ id?: string }>();
  const q = useApi(api.opportunities.get, { params: { id: id ?? '' } }, { enabled: !!id });
  return (
    <Page title={t(id ? 'place.heading' : 'places.add')} back="/requests?tab=places">
      {id ? <Query q={q}>{(p) => <PlaceForm key={p.id} place={p} />}</Query> : <PlaceForm />}
    </Page>
  );
}
