/** Bubbles, files and the writing row used by messages and support tickets (component spec 23). */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { FileRef } from '@workspace/contracts';
import { Icon } from '@/components/m/Icon';
import { cx } from '@/components/m/ui';
import { downloadHref } from '@/lib/api';
import { fmtSize } from '@/lib/format';
import { fmtDay, fmtTime, useIsPhone } from './common';

const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024;

export interface Entry { id: string; mine: boolean; author: string; body: string | null; at: string; attachments: FileRef[]; internal?: boolean }

function Files({ files, url }: { files: FileRef[]; url: (id: string) => string }) {
  if (!files.length) return null;
  return (
    <div className="flex flex-col gap-2">
      {files.map((f) => (
        <a key={f.id} href={downloadHref(url(f.id))} className="flex items-center gap-3 rounded-[10px] border border-line bg-white px-3 py-2 text-ink">
          <Icon name="document" /><span className="min-w-0 leading-snug"><bdi dir="ltr" className="block font-medium break-all">{f.name}</bdi><span className="text-sm">{fmtSize(f.size)}</span></span>
        </a>
      ))}
    </div>
  );
}

/** Messages grouped by day. Keeps the newest one in view. */
export function Thread({ entries, fileUrl, internalLabel, empty, className }: { entries: Entry[]; fileUrl: (id: string) => string; internalLabel?: string; empty?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const last = entries.at(-1)?.id;
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [last]);
  let day = '';
  return (
    <div ref={box} tabIndex={0} role="log" className={cx('flex min-h-0 grow flex-col overflow-y-auto lg:bg-mist', className)}>
      <div className="mt-auto flex flex-col gap-2.5 px-4 py-4 lg:px-7">
        {!entries.length && empty && <p className="py-8 text-center text-calypso">{empty}</p>}
        {entries.map((m) => {
          const label = fmtDay(m.at);
          const first = label !== day;
          day = label;
          return (
            <div key={m.id} className="flex flex-col gap-2.5">
              {first && <p className="py-1 text-center text-sm text-calypso">{label}</p>}
              {m.internal ? (
                <div className="flex flex-col gap-1 rounded-2xl border border-dashed border-waikawa bg-citrine px-4 py-2.5">
                  <p className="flex items-center gap-2 text-sm font-medium text-calypso"><Icon name="lock" size={16} />{internalLabel}</p>
                  <p dir="auto" className="break-words whitespace-pre-wrap">{m.body}</p><Files files={m.attachments} url={fileUrl} />
                  <p className="text-sm text-calypso"><bdi>{m.author}</bdi> · {fmtTime(m.at)}</p>
                </div>
              ) : (
                <div className={cx('flex max-w-[84%] min-w-28 flex-col gap-1 rounded-2xl px-4 py-2.5 lg:max-w-[72%]', m.mine ? 'self-end bg-calypso text-white' : 'self-start border border-line bg-mist lg:bg-white')}>
                  {!m.mine && <p dir="auto" className="text-sm font-medium text-calypso">{m.author}</p>}
                  {m.body && <p dir="auto" className="break-words whitespace-pre-wrap">{m.body}</p>}
                  <Files files={m.attachments} url={fileUrl} />
                  <p className={cx('text-end text-[13px]', !m.mine && 'text-calypso')}>{fmtTime(m.at)}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FileChips({ files, onChange }: { files: File[]; onChange: (f: File[]) => void }) {
  const { t } = useTranslation('shared');
  if (!files.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {files.map((f, i) => (
        <li key={`${f.name}${i}`} className={cx('flex max-w-full items-center gap-2 rounded-[10px] border bg-white ps-3', f.size > MAX_SIZE ? 'border-danger text-danger' : 'border-line')}>
          <Icon name="document" size={18} /><span className="min-w-0 truncate"><bdi dir="ltr">{f.name}</bdi></span><span className="text-sm">{fmtSize(f.size)}</span>
          <button type="button" aria-label={t('msg.removeFile', { name: f.name })} onClick={() => onChange(files.filter((_, j) => j !== i))} className="grid size-11 shrink-0 place-items-center text-calypso"><Icon name="close" size={18} /></button>
        </li>
      ))}
    </ul>
  );
}
/** Why the chosen files cannot be sent, as an error code. */
export const filesProblem = (files: File[]) => (files.length > MAX_FILES ? 'too_many_files' : files.some((f) => f.size > MAX_SIZE) ? 'file_too_large' : null);

export function FileInput({ files, onChange, accept, children, className, label }: { files: File[]; onChange: (f: File[]) => void; accept: string; children: ReactNode; className: string; label: string }) {
  return (
    <label className={cx('cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-danube', className)} title={label}>
      {children}
      <input type="file" multiple accept={accept} aria-label={label} className="sr-only" onChange={(e) => { onChange([...files, ...(e.target.files ?? [])]); e.target.value = ''; }} />
    </label>
  );
}

export function Composer({ onSend, busy, error, accept, bodyRequired }: { onSend: (body: string, files: File[], done: () => void) => void; busy: boolean; error?: string; accept: string; bodyRequired?: boolean }) {
  const { t } = useTranslation('shared');
  const isPhone = useIsPhone();
  const [body, setBody] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [tried, setTried] = useState(false);
  const empty = !body.trim() && (bodyRequired || !files.length);
  const problem = filesProblem(files);
  const send = () => {
    if (busy) return;
    setTried(true);
    if (!empty && !problem) onSend(body.trim(), files, () => { setBody(''); setFiles([]); setTried(false); });
  };
  const note = problem ? t(`sharedErrors:${problem}`) : tried && empty ? t(bodyRequired ? 'msg.needBody' : 'msg.needText') : error;
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); send(); }} className="flex shrink-0 flex-col gap-2 border-t border-line bg-white px-3 py-3 lg:px-7">
      {note && <p role="alert" className="text-sm text-danger">{note}</p>}
      <FileChips files={files} onChange={setFiles} />
      <div className="flex items-end gap-2">
        <FileInput files={files} onChange={setFiles} accept={accept} label={t('msg.attach')} className="grid size-12 shrink-0 place-items-center rounded-[10px] text-calypso"><Icon name="attachment" size={22} /></FileInput>
        <textarea rows={1} dir="auto" maxLength={5000} aria-label={t('msg.write')} placeholder={t('msg.write')} value={body} onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !isPhone && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}
          className="field-sizing-content max-h-36 min-h-12 min-w-0 grow resize-none rounded-[10px] border border-waikawa bg-white px-3.5 py-[10px]" />
        <button type="submit" disabled={busy} aria-busy={busy} aria-label={t('core:send')} className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-calypso text-white hover:bg-ink disabled:bg-line disabled:text-waikawa"><Icon name="send" size={22} /></button>
      </div>
    </form>
  );
}
