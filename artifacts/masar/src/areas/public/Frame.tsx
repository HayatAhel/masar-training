import { useEffect, type FormEvent, type ReactNode } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/m/Icon';
import { LanguageButton, Logo, Mark } from '@/components/m/Brand';
import { Input, cx } from '@/components/m/ui';

/** Shown only when the deployment has a real support address. */
export const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL as string | undefined;
export const SupportEmail = () => <a href={`mailto:${supportEmail}`} className="font-medium text-calypso underline underline-offset-4"><bdi dir="ltr">{supportEmail}</bdi></a>;

export const STEPS = { org: 5, student: 4 } as const;
/** Registration steps. `now` starts at 1. */
export interface Steps { flow: keyof typeof STEPS; now: number }

function Road({ flow, now }: Steps) {
  const { t } = useTranslation('public');
  return (
    <>
      <p className="max-w-[240px] font-heading text-2xl leading-snug font-semibold">{t(`steps.${flow}`)}</p>
      <ol>
        {Array.from({ length: STEPS[flow] }, (_, i) => i + 1).map((n) => (
          <li key={n} aria-current={n === now ? 'step' : undefined} className={cx('relative flex items-start gap-[18px]', n < STEPS[flow] && 'pb-9')}>
            {n < STEPS[flow] && <span aria-hidden="true" className={cx('absolute start-[10px] top-6 bottom-[-4px] w-2', n < now ? 'bg-citrine' : 'bg-danube/40')} />}
            <span aria-hidden="true" className={cx('relative grid size-7 shrink-0 place-items-center rounded-full', n < now ? 'bg-citrine text-calypso' : n === now ? 'border-[8px] border-citrine bg-calypso' : 'border-[3px] border-danube bg-calypso')}>{n < now && <Icon name="check" size={16} />}</span>
            <span className={cx(n === now && 'font-medium')}>{t(`steps.${flow}${n}`)}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Public page frame: Calypso side panel and centered content; on phones logo, language and step bars. */
export function Frame({ title, steps, wide, children }: { title: string; steps?: Steps; wide?: boolean; children: ReactNode }) {
  const { t } = useTranslation('public');
  useEffect(() => { document.title = `${title} · Masar`; }, [title]);
  return (
    <div className="flex min-h-dvh bg-white">
      <aside className="relative hidden w-[380px] shrink-0 overflow-hidden bg-calypso px-12 py-10 text-white lg:block xl:w-[30%] xl:min-w-[380px]">
        {!steps && <Mark tone="on-calypso" size={470} className="pointer-events-none absolute start-[52px] bottom-[-95px] h-auto max-w-none" />}
        <div className="sticky top-10 flex flex-col gap-9">
          <Link href="/" className="self-start"><Logo tone="on-calypso" height={38} /></Link>
          {steps ? <Road {...steps} /> : <p className="mt-4 max-w-[210px] font-heading text-2xl leading-normal font-semibold">{t('path')}</p>}
        </div>
      </aside>
      <div className="flex min-w-0 grow flex-col">
        <header className="mx-auto flex w-full max-w-[640px] items-center justify-between gap-3 px-5 pt-4 lg:max-w-none lg:justify-end lg:px-10 lg:pt-5">
          <Link href="/" className="lg:hidden"><Logo height={30} /></Link>
          <LanguageButton className="-me-3" />
        </header>
        {steps && (
          <div className="mx-auto w-full max-w-[640px] px-5 pt-3 lg:hidden">
            <div aria-hidden="true" className="flex gap-1.5">{Array.from({ length: STEPS[steps.flow] }, (_, i) => <span key={i} className={cx('h-2 grow rounded-full', i < steps.now ? 'bg-calypso' : 'bg-line')} />)}</div>
            <p className="mt-2 text-sm text-calypso">{t('step', { n: steps.now, total: STEPS[steps.flow], name: t(`steps.${steps.flow}${steps.now}`) })}</p>
          </div>
        )}
        <main className={cx('mx-auto w-full px-5 py-8 lg:my-auto lg:px-6', wide ? 'max-w-[640px] lg:max-w-[688px]' : 'max-w-[640px] lg:max-w-[488px]')}>{children}</main>
      </div>
    </div>
  );
}

export const Heading = ({ title, text }: { title: string; text?: ReactNode }) => <div className="flex flex-col gap-2"><h1 className="text-[28px] lg:text-4xl">{title}</h1>{text && <p>{text}</p>}</div>;

export function Form({ onSubmit, children }: { onSubmit: () => void; children: ReactNode }) {
  return <form noValidate onSubmit={(e: FormEvent) => { e.preventDefault(); onSubmit(); }} className="flex flex-col gap-[18px]">{children}</form>;
}

export interface NewPassword { password: string; repeat: string }
/** Policy: 15 to 128 characters. The server also rejects common passwords. */
export const passwordProblem = (v: NewPassword): 'short' | 'mismatch' | null => (v.password.length < 15 || v.password.length > 128 ? 'short' : v.password !== v.repeat ? 'mismatch' : null);
export function PasswordFields({ value, onChange, tried, serverError }: { value: NewPassword; onChange: (v: NewPassword) => void; tried: boolean; serverError?: string }) {
  const { t } = useTranslation('public');
  const problem = tried ? passwordProblem(value) : null;
  return (
    <>
      <Input type="password" autoComplete="new-password" maxLength={128} label={t('password')} hint={t('passwordHint')} error={problem === 'short' ? t('passwordShort') : serverError} value={value.password} onChange={(e) => onChange({ ...value, password: e.target.value })} />
      <Input type="password" autoComplete="new-password" maxLength={128} label={t('repeat')} error={problem === 'mismatch' ? t('mismatch') : undefined} value={value.repeat} onChange={(e) => onChange({ ...value, repeat: e.target.value })} />
    </>
  );
}
