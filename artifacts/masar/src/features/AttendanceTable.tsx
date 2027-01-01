import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { AttendanceRecord, AttendanceSheet } from '@workspace/contracts';
import { Card, EmptyState, Progress, Status, Table } from '@/components/m/ui';
import { fmtDate } from '@/lib/format';

/** Read view of one placement's attendance, with correction history. Pass `action` to offer corrections. */
export function AttendanceTable({ sheet, action }: { sheet: AttendanceSheet; action?: (r: AttendanceRecord) => ReactNode }) {
  const { t } = useTranslation('attendanceTable');
  const { completed, required } = sheet.hours;
  return (
    <div className="flex flex-col gap-4">
      <Card><Progress value={completed} max={required ?? 0} text={t('progress', { completed, required: required ?? '—' })} /></Card>
      <Table rows={sheet.records} rowKey={(r) => r.id} empty={<EmptyState title={t('emptyTitle')} text={t('emptyText')} />}
        columns={[
          { head: t('day'), cell: (r) => fmtDate(r.date) },
          { head: t('hours'), cell: (r) => r.hours },
          { head: t('note'), cell: (r) => <span dir="auto">{r.notes || '—'}{r.corrections.map((c) => <span key={c.at} className="block text-sm text-calypso">{t('corrected', { from: c.oldHours, to: c.newHours, by: c.by, reason: c.reason })}</span>)}</span> },
        ]}
        status={{ head: t('status'), cell: (r) => <Status tone={r.status === 'present' ? 'success' : r.status === 'absent' ? 'error' : 'warning'}>{t(`core:attendanceStatus.${r.status}`)}</Status> }}
        action={action} />
    </div>
  );
}
