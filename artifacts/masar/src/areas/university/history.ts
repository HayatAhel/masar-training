import { useTranslation } from 'react-i18next';
import type { PlacementDetail } from '@workspace/contracts';

/** Event types differ only in detail; the first matching rule names the event. */
const EVENTS: [RegExp, string][] = [
  [/recommend/, 'recommendation'], [/extension.*(approv|accept)/, 'extension_approved'], [/extension.*(reject|declin)/, 'extension_rejected'], [/extension.*confirm/, 'extension_confirmed'], [/extension/, 'extension_requested'],
  [/company_supervisor/, 'company_supervisor'], [/university_supervisor/, 'university_supervisor'], [/supervisor/, 'supervisor'], [/grade/, 'grade'],
  [/resubmit/, 'resubmitted'], [/cancel/, 'cancelled'], [/complet/, 'completed'], [/fail/, 'failed'], [/ready/, 'ready'], [/requirement/, 'requirements'], [/start|activat/, 'started'], [/withdraw/, 'withdrawn'], [/request|submit|creat/, 'requested'],
];
/** These are already listed from `approvals` and `suspensions`. */
const listed = /suspen|resum|lift|approval|decision|(company|university)_(approv|reject|return|withdr)|^(approved|rejected|returned|returned_for_changes)$/;

/** Every decision on a training, newest first. */
export function useHistory(p: PlacementDetail) {
  const { t, i18n } = useTranslation('uniPlacement');
  const rows = [
    ...p.approvals.map((a) => ({ label: t(i18n.exists(`uniPlacement:h.${a.side}_${a.decision}`) ? `h.${a.side}_${a.decision}` : 'h.other'), by: a.by, at: a.at, reason: a.reason })),
    ...p.suspensions.flatMap((s) => [
      { label: t('h.suspended'), by: s.by, at: s.at, reason: s.reason as string | null },
      ...(s.liftedAt ? [{ label: t('h.resumed'), by: t(s.side), at: s.liftedAt, reason: null }] : []),
    ]),
    ...p.events.filter((e) => /extension|recommend/.test(e.type) || !listed.test(e.type)).map((e) => ({ label: t(`h.${EVENTS.find(([r]) => r.test(e.type))?.[1] ?? 'other'}`), by: e.by ?? t('auto'), at: e.at, reason: e.reason })),
  ];
  return rows.sort((a, b) => b.at.localeCompare(a.at)).map((r, i) => ({ ...r, key: `${r.at}-${i}` }));
}
