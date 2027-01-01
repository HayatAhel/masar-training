import { useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type Endpoint, type Ok, type PlacementDetail } from '@workspace/contracts';
import type { z } from 'zod';
import { ConfirmDialog } from '@/components/m/ui';
import { fmtDate } from '@/lib/format';
import { useAct } from './shared';

export type ActionKey = 'return' | 'reject' | 'withdraw' | 'suspend' | 'resume' | 'cancel' | 'complete' | 'fail' | 'recommend' | 'extApprove' | 'extReject';
interface Config { endpoint: Endpoint<Ok, z.ZodTypeAny | null>; body: (reason: string) => object; hint?: 'seen' | 'told'; to?: string; extension?: boolean }
const withReason = (reason: string) => ({ reason });
const a = api.placements;
const ACTIONS: Record<ActionKey, Config> = {
  return: { endpoint: a.universityDecision, body: (reason) => ({ decision: 'returned_for_changes', reason }), to: '/placements' },
  reject: { endpoint: a.universityDecision, body: (reason) => ({ decision: 'rejected', reason }), hint: 'seen', to: '/placements' },
  withdraw: { endpoint: a.withdrawApproval, body: withReason, hint: 'seen', to: '/placements' },
  suspend: { endpoint: a.suspend, body: withReason, hint: 'told' },
  resume: { endpoint: a.resume, body: withReason, hint: 'told' },
  cancel: { endpoint: a.cancel, body: withReason, hint: 'told', to: '/placements?tab=active' },
  complete: { endpoint: a.complete, body: () => ({}), to: '/archive' },
  fail: { endpoint: a.fail, body: withReason, hint: 'told', to: '/archive' },
  recommend: { endpoint: a.recommendFailure, body: withReason },
  extApprove: { endpoint: a.decideExtension, body: (reason) => ({ approve: true, reason }), hint: 'told', extension: true },
  extReject: { endpoint: a.decideExtension, body: (reason) => ({ approve: false, reason }), hint: 'told', extension: true },
};

/** Confirmation dialog of every training decision. */
export function PlacementAction({ p, action, onClose }: { p: PlacementDetail; action: ActionKey | null; onClose: () => void }) {
  return action ? <ActionDialog key={action} p={p} action={action} onClose={onClose} /> : null;
}
function ActionDialog({ p, action, onClose }: { p: PlacementDetail; action: ActionKey; onClose: () => void }) {
  const { t } = useTranslation('uniPlacement');
  const [, navigate] = useLocation();
  const c = ACTIONS[action];
  const k = `d.${action === 'cancel' ? 'cancel_' : action}`;
  const run = useAct(c.endpoint);
  return (
    <ConfirmDialog open onClose={onClose} title={t(`${k}.title`)} confirm={t(`${k}.confirm`)} cancel={action === 'cancel' ? t('d.cancel_.keep') : undefined} busy={run.busy} error={run.error}
      text={action === 'return' ? undefined : t(`${k}.text`, { date: fmtDate(p.extension?.newEndDate) })}
      reasonLabel={action === 'complete' ? undefined : action === 'return' ? t('d.return.label') : t('d.reason')}
      reasonHint={action === 'return' ? t('d.return.hint') : c.hint && t(`d.${c.hint}`)}
      onConfirm={(reason) => run.run({ params: { id: c.extension ? p.extension!.id : p.id }, body: c.body(reason) }, t(`${k}.done`), () => { onClose(); if (c.to) navigate(c.to); })} />
  );
}
