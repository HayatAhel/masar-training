/** Approved Masar components (see docs/design/02-components/components.md). Use these everywhere. */
import { forwardRef, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Icon, type IconName } from './Icon';
import { Mark } from './Brand';
import { fmtSize } from '@/lib/format';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

// ── buttons ─────────────────────────────────────────────
export type Variant = 'primary' | 'secondary' | 'text' | 'onBlue' | 'outlineOnBlue';
const VARIANT: Record<Variant, string> = {
  primary: 'bg-calypso text-white border-calypso hover:bg-ink hover:border-ink',
  secondary: 'bg-white text-calypso border-calypso hover:bg-mist',
  text: 'bg-transparent text-calypso border-transparent hover:text-ink',
  onBlue: 'bg-citrine text-ink border-citrine',
  outlineOnBlue: 'bg-transparent text-white border-spindle',
};
export const buttonClass = (variant: Variant = 'primary', compact = false) =>
  cx('inline-flex items-center justify-center gap-2 rounded-[10px] border font-medium whitespace-nowrap cursor-pointer disabled:bg-line disabled:border-line disabled:text-waikawa disabled:cursor-default',
    compact ? 'min-h-11 px-4' : 'min-h-12 px-[22px]', VARIANT[variant]);

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; compact?: boolean; icon?: IconName; busy?: boolean; block?: boolean };
export function Button({ variant, compact, icon, busy, block, className, children, type = 'button', disabled, ...p }: BtnProps) {
  return (
    <button type={type} {...p} disabled={disabled || busy} aria-busy={busy} className={cx(buttonClass(variant, compact), block && 'w-full', className)}>
      {icon && <Icon name={icon} size={18} />}{children}
    </button>
  );
}
export function LinkButton({ href, variant, compact, icon, block, children, className }: { href: string; variant?: Variant; compact?: boolean; icon?: IconName; block?: boolean; children: ReactNode; className?: string }) {
  return <Link href={href} className={cx(buttonClass(variant, compact), block && 'w-full', className)}>{icon && <Icon name={icon} size={18} />}{children}</Link>;
}
export function TextLink({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return <Link href={href} aria-label={label} className="font-medium text-calypso underline underline-offset-4 hover:text-ink">{children}</Link>;
}

// ── fields ──────────────────────────────────────────────
const box = 'w-full rounded-[10px] border bg-white px-3.5 text-ink min-h-12 read-only:bg-mist read-only:border-line disabled:bg-mist disabled:border-line';
const border = (error?: string) => (error ? 'border-2 border-danger' : 'border-waikawa');
export function Field({ label, hint, error, optional, children }: { label: string; hint?: ReactNode; error?: string; optional?: boolean; children: (id: string, describedBy: string | undefined) => ReactNode }) {
  const id = useId();
  const { t } = useTranslation();
  const note = error || hint;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-medium">{label}{optional && <span className="font-normal text-calypso"> ({t('optional')})</span>}</label>
      {children(id, note ? `${id}-n` : undefined)}
      {note && <p id={`${id}-n`} className={cx('text-sm', error ? 'text-danger' : 'text-calypso')}>{note}</p>}
    </div>
  );
}
type FieldMeta = { label: string; hint?: ReactNode; error?: string; optional?: boolean };
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & FieldMeta>(function Input({ label, hint, error, optional, className, type, ...p }, ref) {
  const [show, setShow] = useState(false);
  const { t } = useTranslation();
  const ltr = type === 'email' || type === 'url' || type === 'tel' || type === 'password';
  return (
    <Field label={label} hint={hint} error={error} optional={optional}>
      {(id, d) => (
        <div className="relative">
          <input ref={ref} id={id} aria-describedby={d} aria-invalid={!!error} dir={ltr ? 'ltr' : p.dir ?? 'auto'} required={!optional} type={type === 'password' && show ? 'text' : type}
            {...p} className={cx(box, border(error), ltr && 'rtl:text-right', type === 'password' && 'pr-12', className)} />
          {type === 'password' && (
            <button type="button" onClick={() => setShow(!show)} aria-label={t(show ? 'hidePassword' : 'showPassword')} aria-pressed={show}
              className="absolute right-0.5 top-0.5 grid size-11 place-items-center text-waikawa"><Icon name="eye" /></button>
          )}
        </div>
      )}
    </Field>
  );
});
export function Select({ label, hint, error, optional, children, className, bare, ...p }: SelectHTMLAttributes<HTMLSelectElement> & FieldMeta & { bare?: boolean }) {
  const el = (id?: string, d?: string) => (
    <div className="relative">
      <select id={id} aria-describedby={d} aria-label={bare ? label : undefined} required={!optional} {...p} className={cx(box, border(error), 'appearance-none pe-11', className)}>{children}</select>
      <Icon name="chevron-down" className="pointer-events-none absolute end-3.5 top-3.5 text-waikawa" />
    </div>
  );
  return bare ? el() : <Field label={label} hint={hint} error={error} optional={optional}>{el}</Field>;
}
export function TextArea({ label, hint, error, optional, className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement> & FieldMeta) {
  return (
    <Field label={label} hint={hint} error={error} optional={optional}>
      {(id, d) => <textarea id={id} aria-describedby={d} dir="auto" rows={4} required={!optional} {...p} className={cx(box, border(error), 'resize-none py-2.5 leading-relaxed', className)} />}
    </Field>
  );
}
export function Checkbox({ label, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
  return <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type={p.type ?? 'checkbox'} {...p} className="size-[22px] shrink-0 accent-calypso" /><span>{label}</span></label>;
}
export function ChoiceCard({ selected, title, detail, onSelect, name }: { selected: boolean; title: string; detail?: string; onSelect: () => void; name: string }) {
  return (
    <label className={cx('flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5', selected ? 'border-2 border-calypso' : 'border-line')}>
      <input type="radio" name={name} checked={selected} onChange={onSelect} className="size-[22px] accent-calypso" />
      <Avatar name={title} />
      <span><span className="block font-medium">{title}</span>{detail && <span className="block text-sm text-calypso">{detail}</span>}</span>
    </label>
  );
}
export function SearchInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div className="relative grow">
      <Icon name="search" className="pointer-events-none absolute start-3.5 top-3.5 text-waikawa" />
      <input type="search" dir="auto" aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} className={cx(box, 'border-waikawa ps-11')} />
    </div>
  );
}

// ── surfaces ────────────────────────────────────────────
export function Card({ title, action, children, className, pad = true }: { title?: ReactNode; action?: ReactNode; children?: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={cx('flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-white', pad && 'p-[18px] lg:p-5', className)}>
      {(title || action) && <div className="flex flex-wrap items-center justify-between gap-2">{title && <h2 className="text-lg">{title}</h2>}{action}</div>}
      {children}
    </section>
  );
}
/** "Your next step" card: first item of every Overview. */
export function NextStep({ label, title, text, action }: { label: string; title: string; text?: ReactNode; action?: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-calypso px-5 py-5 text-white lg:px-7">
      <Mark tone="on-calypso" size={200} className="pointer-events-none absolute -bottom-12 end-6 opacity-100 max-lg:w-[110px] max-lg:-bottom-6" />
      <div className="relative flex max-w-[34rem] flex-col items-start gap-2 max-lg:pe-16">
        <p className="text-sm font-medium text-citrine">{label}</p>
        <h2 className="text-[22px] lg:text-[26px]">{title}</h2>
        {text && <p>{text}</p>}
        {action && <div className="mt-2 flex flex-wrap gap-3">{action}</div>}
      </div>
    </section>
  );
}
export function Tiles({ items }: { items: { label: string; value: ReactNode; href?: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((x, i) => {
        const inner = <><span className="block">{x.label}</span><span className="block font-heading text-2xl font-semibold">{x.value}</span></>;
        const cls = cx('rounded-2xl px-[18px] py-3', i === 0 ? 'bg-citrine' : 'bg-info-bg');
        return x.href ? <Link key={x.label} href={x.href} className={cls}>{inner}</Link> : <div key={x.label} className={cls}>{inner}</div>;
      })}
    </div>
  );
}
export function Details({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-line">
      {rows.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-x-4 py-3"><dt className="text-calypso">{k}</dt><dd className="text-end font-medium break-words">{v}</dd></div>)}
    </dl>
  );
}
export function Quote({ label, children }: { label: string; children: ReactNode }) {
  return <figure className="rounded-xl border border-line bg-mist px-4 py-3"><figcaption className="text-sm text-calypso">{label}</figcaption><blockquote dir="auto" className="whitespace-pre-wrap">{children}</blockquote></figure>;
}
export function Progress({ value, max, text }: { value: number; max: number; text: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-valuetext={text} className="h-2.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-calypso" style={{ width: `${max ? Math.min(100, (value / max) * 100) : 0}%` }} />
      </div>
      <p>{text}</p>
    </div>
  );
}

// ── status, alerts, avatars ─────────────────────────────
export type Tone = 'success' | 'info' | 'warning' | 'error' | 'neutral';
const TONE: Record<Tone, string> = {
  success: 'bg-ok-bg text-ok', info: 'bg-info-bg text-info', warning: 'bg-warn-bg text-warn', error: 'bg-danger-bg text-danger', neutral: 'bg-mist text-ink border border-line',
};
export function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={cx('inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap', TONE[tone])}>
      {tone !== 'neutral' && <span aria-hidden="true" className="size-[7px] rounded-full bg-current" />}{children}
    </span>
  );
}
export function Alert({ tone, children }: { tone: Tone; children: ReactNode }) {
  const icon: IconName = tone === 'success' ? 'check' : tone === 'info' || tone === 'neutral' ? 'help' : 'warning';
  return <div role={tone === 'error' ? 'alert' : 'status'} className={cx('flex items-start gap-3 rounded-[10px] px-4 py-3.5', TONE[tone])}><Icon name={icon} className="mt-1" /><div>{children}</div></div>;
}
export function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const { i18n } = useTranslation();
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join(i18n.language === 'ar' ? ' ' : '').toUpperCase();
  return <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full bg-spindle text-sm font-medium text-ink" style={{ width: size, height: size }}>{initials}</span>;
}
export function Badge({ n }: { n: number }) {
  return n > 0 ? <span className="inline-grid h-[22px] min-w-[22px] place-items-center rounded-full bg-citrine px-1.5 text-[13px] font-semibold text-ink">{n}</span> : null;
}

// ── tabs ────────────────────────────────────────────────
export function Tabs<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { value: T; label: string; count?: number }[] }) {
  return (
    <div role="tablist" className="flex max-w-full gap-1 self-start overflow-x-auto rounded-xl border border-line bg-mist p-1 lg:bg-white">
      {items.map((x) => (
        <button key={x.value} role="tab" type="button" aria-selected={x.value === value} onClick={() => onChange(x.value)}
          className={cx('min-h-11 rounded-lg px-3 lg:px-[18px] font-medium whitespace-nowrap', x.value === value ? 'bg-calypso text-white' : 'text-ink')}>
          {x.label}{x.count ? ` (${x.count})` : ''}
        </button>
      ))}
    </div>
  );
}

// ── table (cards on phones) ─────────────────────────────
export interface Column<T> { head: string; cell: (row: T) => ReactNode }
export function Table<T>({ rows, columns, rowKey, action, empty, status }: {
  rows: T[]; columns: Column<T>[]; rowKey: (r: T) => string; empty: ReactNode;
  status?: Column<T>; action?: (r: T) => ReactNode;
}) {
  if (!rows.length) return <>{empty}</>;
  const all = status ? [...columns, status] : columns;
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white lg:block">
        <table className="w-full text-start">
          <thead className="bg-mist text-sm text-calypso"><tr>{all.map((c) => <th key={c.head} className="px-[18px] py-3 text-start font-medium">{c.head}</th>)}{action && <th />}</tr></thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => <tr key={rowKey(r)}>{all.map((c, i) => <td key={c.head} className={cx('px-[18px] py-[9px]', i === 0 && 'font-medium')}>{c.cell(r)}</td>)}{action && <td className="px-[18px] py-[9px] text-end">{action(r)}</td>}</tr>)}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-col gap-3 lg:hidden">
        {rows.map((r) => (
          <li key={rowKey(r)} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-white px-4 py-3.5">
            <div className="font-medium">{columns[0]!.cell(r)}</div>
            {columns.slice(1).map((c) => <div key={c.head} className="flex justify-between gap-3 text-sm"><span className="text-calypso">{c.head}</span><span className="text-end">{c.cell(r)}</span></div>)}
            {(status || action) && <div className="flex items-center justify-between gap-3 pt-1">{status?.cell(r) ?? <span />}{action?.(r)}</div>}
          </li>
        ))}
      </ul>
    </>
  );
}

// ── dialog / phone sheet ────────────────────────────────
export function Dialog({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children?: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useTranslation();
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  if (!open) return null;
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title}
      className="m-0 max-h-[92dvh] w-full max-w-full overflow-y-auto rounded-t-2xl bg-white text-ink shadow-top backdrop:bg-[rgba(27,58,83,0.55)] max-lg:mt-auto lg:m-auto lg:w-[520px] lg:max-w-[calc(100%-48px)] lg:rounded-2xl">
      <div className="flex flex-col gap-[18px] px-5 pt-4 pb-6 lg:px-7 lg:pt-5 lg:pb-7">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl lg:text-[22px]">{title}</h2>
          <button type="button" onClick={onClose} aria-label={t('close')} className="grid size-11 place-items-center rounded-[10px] text-calypso"><Icon name="close" size={22} /></button>
        </div>
        {children}
        {footer && <div className="flex flex-col gap-3 lg:flex-row">{footer}</div>}
      </div>
    </dialog>
  );
}
/** Confirmation with an optional mandatory reason. The confirm button repeats the action of the title. */
export function ConfirmDialog({ open, onClose, title, text, confirm, cancel, onConfirm, busy, reasonLabel, reasonHint, error, children }: {
  open: boolean; onClose: () => void; title: string; text?: ReactNode; confirm: string; cancel?: string;
  onConfirm: (reason: string) => void; busy?: boolean; reasonLabel?: string; reasonHint?: string; error?: string; children?: ReactNode;
}) {
  const [reason, setReason] = useState('');
  const [missing, setMissing] = useState(false);
  const { t } = useTranslation();
  useEffect(() => { if (open) { setReason(''); setMissing(false); } }, [open]);
  return (
    <Dialog open={open} onClose={onClose} title={title}
      footer={<><Button busy={busy} onClick={() => (reasonLabel && !reason.trim() ? setMissing(true) : onConfirm(reason.trim()))}>{confirm}</Button><Button variant="secondary" onClick={onClose}>{cancel ?? t('cancel')}</Button></>}>
      {text && <p>{text}</p>}
      {children}
      {reasonLabel && <TextArea label={reasonLabel} hint={reasonHint} error={missing && !reason.trim() ? t('required') : undefined} value={reason} onChange={(e) => setReason(e.target.value)} />}
      {error && <Alert tone="error">{error}</Alert>}
    </Dialog>
  );
}

// ── page states ─────────────────────────────────────────
export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-citrine px-6 py-10 text-center">
      <Mark size={56} /><h2 className="text-xl">{title}</h2>{text && <p className="max-w-[380px]">{text}</p>}{action}
    </div>
  );
}
export function MessagePage({ icon, tone = 'info', title, children, actions }: { icon: IconName; tone?: Tone; title: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[440px] flex-col items-center gap-3 py-10 text-center">
      <span className={cx('grid size-16 place-items-center rounded-2xl', TONE[tone])}><Icon name={icon} size={32} /></span>
      <h1 className="text-2xl">{title}</h1>
      {children}
      {actions && <div className="mt-2 flex w-full flex-col items-center gap-3">{actions}</div>}
    </div>
  );
}
export function Loading() {
  const { t } = useTranslation();
  return (
    <div role="status" aria-label={t('loading')} className="flex flex-col gap-4">
      {[0, 1].map((i) => <Card key={i}>{[70, 100, 85].map((w) => <div key={w} className="h-3.5 rounded-[7px] bg-line" style={{ width: `${w}%` }} />)}</Card>)}
    </div>
  );
}
export function Failed({ retry }: { retry?: () => void }) {
  const { t } = useTranslation();
  return <MessagePage icon="warning" tone="error" title={t('failedTitle')} actions={retry && <Button onClick={retry}>{t('retry')}</Button>}><p>{t('failedText')}</p></MessagePage>;
}
/** Renders loading / not-found / no-access / failed states of a query. */
export function Query<T>({ q, children }: { q: { data?: T; error: { status?: number } | null; isLoading: boolean; refetch: () => unknown }; children: (data: T) => ReactNode }) {
  const { t } = useTranslation();
  if (q.data !== undefined && !q.error) return <>{children(q.data)}</>;
  if (q.isLoading) return <Loading />;
  if (q.error?.status === 404) return <MessagePage icon="search" title={t('notFoundTitle')}><p>{t('notFoundText')}</p></MessagePage>;
  if (q.error?.status === 403) return <MessagePage icon="lock" tone="warning" title={t('noAccessTitle')}><p>{t('noAccessText')}</p></MessagePage>;
  return <Failed retry={() => void q.refetch()} />;
}

// ── file upload ─────────────────────────────────────────
export function FileUpload({ label, file, onFile, accept = '.pdf,.doc,.docx,.png,.jpg,.jpeg', error, optional }: {
  label: string; file: File | null; onFile: (f: File | null) => void; accept?: string; error?: string; optional?: boolean;
}) {
  const { t } = useTranslation();
  const id = useId();
  const tooLarge = !!file && file.size > 10 * 1024 * 1024;
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-medium">{label}{optional && <span className="font-normal text-calypso"> ({t('optional')})</span>}</span>
      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0] ?? null); }}
        className={cx('flex flex-col items-center gap-2 rounded-2xl border-[1.5px] border-dashed bg-mist p-4 text-center', error || tooLarge ? 'border-danger' : 'border-waikawa')}>
        {file ? (
          <div className="flex w-full items-center justify-between gap-3">
            <span className="min-w-0 break-all text-start"><bdi dir="ltr">{file.name}</bdi><span className="block text-sm text-calypso">{fmtSize(file.size)}</span></span>
            <Button variant="text" compact icon="close" onClick={() => onFile(null)}>{t('remove')}</Button>
          </div>
        ) : (
          <>
            <Icon name="upload" size={24} className="text-calypso" />
            <p className="hidden lg:block">{t('dropFile')}</p>
            <label htmlFor={id} className={cx(buttonClass('secondary', true))}>{t('chooseFile')}</label>
            <p className="text-sm text-calypso">{t('fileLimit')}</p>
          </>
        )}
        <input id={id} type="file" accept={accept} className="sr-only" onChange={(e) => { onFile(e.target.files?.[0] ?? null); e.target.value = ''; }} />
      </div>
      {(error || tooLarge) && <p className="text-sm text-danger">{tooLarge ? t('fileTooLarge') : error}</p>}
    </div>
  );
}
export function FileLink({ href, name, size }: { href: string; name: string; size: number }) {
  return (
    <a href={href} className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-white px-3 py-2 text-ink">
      <Icon name="document" /><bdi dir="ltr" className="break-all font-medium">{name}</bdi><span className="text-sm text-calypso">{fmtSize(size)}</span>
    </a>
  );
}
