import { useTranslation } from 'react-i18next';
import type { DocumentState, PlacementStatus, StartCondition } from '@workspace/contracts';
import { Status, cx, type Tone } from '@/components/m/ui';
import { Icon } from '@/components/m/Icon';
import { fmtDate } from '@/lib/format';

const P: Record<PlacementStatus, Tone> = {
  draft: 'neutral', pending_company_approval: 'warning', pending_university_approval: 'warning', approved_awaiting_start: 'info', in_progress: 'success',
  pending_final_requirements: 'info', ready_for_university_approval: 'info', completed: 'success', failed: 'error', rejected: 'error', cancelled: 'error', suspended: 'warning', withdrawn: 'neutral',
};
export function PlacementStatusLabel({ status }: { status: PlacementStatus }) {
  const { t } = useTranslation();
  return <Status tone={P[status]}>{t(`placementStatus.${status}`)}</Status>;
}
const D: Record<DocumentState, Tone> = { not_submitted: 'neutral', under_review: 'info', resubmitted: 'info', revision_requested: 'warning', approved: 'success', waived: 'neutral' };
export function DocumentStateLabel({ state, overdue }: { state: DocumentState; overdue?: boolean }) {
  const { t } = useTranslation();
  return <span className="inline-flex flex-wrap gap-1.5"><Status tone={D[state]}>{t(`documentState.${state}`)}</Status>{overdue && <Status tone="error">{t('documentState.overdue')}</Status>}</span>;
}

/** The five start conditions; the order never changes. */
export function StartConditions({ conditions }: { conditions: StartCondition[] }) {
  const { t } = useTranslation('conditions');
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-calypso">{t('ready', { done: conditions.filter((c) => c.done).length })}</p>
      <ol className="divide-y divide-line">
        {conditions.map((c) => (
          <li key={c.key} className="flex items-center gap-3 py-2.5">
            <span aria-hidden="true" className={cx('grid size-[30px] shrink-0 place-items-center rounded-full', c.done ? 'bg-calypso text-white' : 'border-[3px] border-danube')}>{c.done && <Icon name="check" size={16} />}</span>
            <span className="grow"><span className="block font-medium">{t(c.key)}</span>{c.detail && <span className="block text-sm text-calypso">{c.key === 'start_date' ? fmtDate(c.detail) : c.detail}</span>}</span>
            <Status tone={c.done ? 'success' : 'warning'}>{t(c.done ? 'done' : 'waiting')}</Status>
          </li>
        ))}
      </ol>
    </div>
  );
}
