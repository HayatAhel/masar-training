import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api, type PlacementDetail } from '@workspace/contracts';
import { Button, Card, Details, Dialog, Input, Status } from '@/components/m/ui';
import { ErrorNote, useAct } from './shared';

/** Final grade. Only coordinators edit it; students see it after it is published. */
export function GradeCard({ p, editable }: { p: PlacementDetail; editable: boolean }) {
  const { t } = useTranslation('uniPlacement');
  const [open, setOpen] = useState(false);
  const g = p.grade;
  return (
    <Card title={t('grade')} action={g && <Status tone={g.status === 'published' ? 'success' : 'warning'}>{t(`gradeStatus.${g.status}`)}</Status>}>
      {g ? <Details rows={[[t('gradeValue'), <bdi>{g.value}</bdi>], ...(g.numeric !== null ? [[t('gradeNumeric'), g.numeric] as [string, number]] : [])]} /> : <p>{t('noGrade')}</p>}
      {editable && <><p className="text-sm text-calypso">{t('gradeText')}</p><Button variant="secondary" compact className="self-start" onClick={() => setOpen(true)}>{t(g ? 'editGrade' : 'addGrade')}</Button></>}
      {open && <GradeDialog p={p} onClose={() => setOpen(false)} />}
    </Card>
  );
}
function GradeDialog({ p, onClose }: { p: PlacementDetail; onClose: () => void }) {
  const { t } = useTranslation('uniPlacement');
  const [value, setValue] = useState(p.grade?.value ?? '');
  const [numeric, setNumeric] = useState(p.grade?.numeric?.toString() ?? '');
  const [tried, setTried] = useState(false);
  const save = useAct(api.placements.grade);
  const n = numeric.trim() === '' ? null : Number(numeric);
  const badNumber = n !== null && !(n >= 0 && n <= 100);
  const submit = (publish: boolean) => {
    setTried(true);
    if (!value.trim() || badNumber) return;
    save.run({ params: { id: p.id }, body: { value: value.trim(), numeric: n, publish } }, t(publish ? 'gradePublished' : 'saved'), onClose);
  };
  return (
    <Dialog open onClose={onClose} title={t('grade')}
      footer={<><Button busy={save.busy} onClick={() => submit(true)}>{t('publish')}</Button>{p.grade?.status !== 'published' && <Button variant="secondary" busy={save.busy} onClick={() => submit(false)}>{t('saveDraft')}</Button>}</>}>
      <Input label={t('gradeValue')} hint={t('gradeHint')} maxLength={20} value={value} onChange={(e) => setValue(e.target.value)} error={tried && !value.trim() ? t('core:required') : undefined} />
      <Input label={t('gradeNumeric')} optional type="number" min={0} max={100} step="any" value={numeric} onChange={(e) => setNumeric(e.target.value)} error={tried && badNumber ? t('gradeRange') : undefined} />
      <p className="text-sm text-calypso">{t('gradeText')}</p>
      <ErrorNote error={save.error} />
    </Dialog>
  );
}
