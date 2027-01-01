import { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Icon, type IconName } from '@/components/m/Icon';
import { LanguageButton, Logo, Mark } from '@/components/m/Brand';
import { LinkButton, buttonClass, cx } from '@/components/m/ui';
import { clearKept } from '@/areas/shared/common';
import { SupportEmail, supportEmail } from './Frame';

const wrap = 'mx-auto w-full max-w-[1312px] px-5 lg:px-16';
const NAV = ['how', 'who', 'verify'] as const;
const CONDITIONS = ['company', 'university', 'universitySupervisor', 'companySupervisor', 'start'] as const;
const SIDES: [string, IconName, string][] = [['students', 'graduation-cap', '/register/student'], ['universities', 'university', '/register/organization?type=university'], ['companies', 'organization', '/register/organization?type=company']];

export function Landing() {
  const { t } = useTranslation('public');
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => { document.title = `Masar · ${t('hero.title')}`; clearKept(); }, [t]);
  const close = () => menu.current?.close();
  return (
    <div className="bg-white">
      <div className="overflow-hidden bg-calypso text-white">
        <header className={cx(wrap, 'flex items-center gap-12 py-4 lg:py-6')}>
          <Link href="/"><Logo tone="on-calypso" height={34} /></Link>
          <nav className="hidden grow gap-8 lg:flex">{NAV.map((k) => <a key={k} href={`#${k}`} className="py-2.5 hover:underline hover:underline-offset-4">{t(`nav.${k}`)}</a>)}</nav>
          <div className="ms-auto hidden items-center gap-3 lg:flex"><LanguageButton className="text-white!" /><LinkButton href="/sign-in" variant="outlineOnBlue">{t('signIn')}</LinkButton></div>
          <button type="button" onClick={() => menu.current?.showModal()} aria-label={t('openMenu')} aria-haspopup="dialog" className="ms-auto grid size-11 place-items-center rounded-[10px] border border-spindle lg:hidden"><Icon name="menu" size={22} /></button>
        </header>
        <section className={cx(wrap, 'grid items-center gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-[72px] lg:pt-14 lg:pb-[88px]')}>
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl leading-tight! lg:text-5xl xl:text-6xl rtl:leading-snug!">{t('hero.title')}</h1>
            <p className="max-w-[520px] lg:text-lg">{t('hero.text')}</p>
            <div className="flex flex-wrap gap-3"><LinkButton href="/register" variant="onBlue">{t('getStarted')}</LinkButton><a href="#how" className={buttonClass('outlineOnBlue')}>{t('nav.how')}</a></div>
          </div>
          <div aria-hidden="true" className="relative mx-auto w-full max-w-[350px] max-lg:-mb-20 lg:max-w-[500px]">
            <Mark tone="on-calypso" size={500} className="h-auto max-w-full" />
            <div className="absolute start-[28%] top-[22%] w-[200px] rounded-2xl bg-white px-4 py-3 text-sm text-ink shadow-raised lg:start-[30%] lg:top-[24%] lg:w-[236px]">
              <div className="flex justify-between gap-2"><span className="font-medium">{t('hero.hours')}</span><span>{t('hero.count')}</span></div>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-line"><div className="h-full w-3/5 rounded-full bg-calypso" /></div>
            </div>
            <div className="absolute start-0 bottom-[32%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm text-ink shadow-raised lg:-start-7 lg:bottom-[30%] lg:w-[236px]">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ok-bg text-ok"><Icon name="check" size={18} /></span>
              <span><span className="block text-base font-medium">{t('hero.approved')}</span>{t('hero.approvedBy')}</span>
            </div>
            <div className="absolute -end-9 -bottom-12 hidden w-[200px] rounded-2xl bg-white px-4 py-3.5 text-center font-medium text-ink shadow-raised lg:block">{t('hero.done')}</div>
          </div>
        </section>
      </div>
      <main>
        <section id="how" className={cx(wrap, 'flex flex-col gap-9 py-14 lg:gap-12 lg:py-24')}>
          <div className="flex flex-col gap-3"><h2 className="text-[28px] lg:text-4xl">{t('five.title')}</h2><p className="max-w-[640px]">{t('five.text')}</p></div>
          <ol className="lg:grid lg:grid-cols-5 lg:gap-6">
            {CONDITIONS.map((k, i) => (
              <li key={k} className="relative flex gap-4 max-lg:pb-6 lg:flex-col">
                {i < 4 && <span aria-hidden="true" className="absolute start-[18px] top-5 h-full w-2 bg-calypso lg:start-[22px] lg:top-[18px] lg:h-2 lg:w-[calc(100%+24px)]" />}
                <span aria-hidden="true" className={cx('relative grid size-11 shrink-0 place-items-center rounded-full text-white', i < 4 ? 'bg-calypso' : 'bg-danube')}>{i < 4 && <Icon name="check" />}</span>
                <span className="flex flex-col gap-1.5 max-lg:pt-1.5 lg:pe-2"><strong className="font-heading text-lg font-semibold">{t(`five.${k}`)}</strong><span>{t(`five.${k}Text`)}</span></span>
              </li>
            ))}
          </ol>
        </section>
        <section id="who" className="bg-mist">
          <div className={cx(wrap, 'flex flex-col gap-8 py-14 lg:py-24')}>
            <h2 className="text-[28px] lg:text-4xl">{t('sides.title')}</h2>
            <ul className="divide-y divide-spindle border-y border-spindle">
              {SIDES.map(([k, icon, href]) => (
                <li key={k} className="grid items-center gap-x-8 gap-y-4 py-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)]">
                  <h3 className="flex items-center gap-4 text-2xl"><span className="grid size-[52px] shrink-0 place-items-center rounded-2xl bg-white text-calypso"><Icon name={icon} size={24} /></span>{t(`sides.${k}`)}</h3>
                  <p>{t(`sides.${k}Text`)}</p>
                  <Link href={href} className="inline-flex min-h-11 items-center gap-2 justify-self-start font-medium text-calypso underline underline-offset-4 hover:text-ink lg:justify-self-end">{t(`sides.${k}Link`)}<Icon name="chevron-next" size={18} /></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="verify" className="bg-citrine">
          <div className={cx(wrap, 'grid gap-10 py-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,3fr)] lg:gap-16 lg:py-24')}>
            <h2 className="text-[28px] lg:text-4xl">{t('verified.title')}</h2>
            <div className="grid gap-7 lg:grid-cols-3 lg:gap-8">{['orgs', 'students', 'staff'].map((k) => <div key={k} className="flex flex-col gap-2"><h3 className="text-xl">{t(`verified.${k}`)}</h3><p>{t(`verified.${k}Text`)}</p></div>)}</div>
          </div>
        </section>
        <section className="bg-calypso text-white">
          <div className={cx(wrap, 'flex flex-col items-start justify-between gap-6 py-14 lg:flex-row lg:items-center lg:py-20')}>
            <div className="flex flex-col gap-2"><h2 className="text-[28px] lg:text-4xl">{t('closing.title')}</h2><p>{t('closing.text')}</p></div>
            <LinkButton href="/register" variant="onBlue">{t('getStarted')}</LinkButton>
          </div>
        </section>
      </main>
      <footer className={cx(wrap, 'flex flex-wrap items-center gap-x-7 gap-y-4 py-8')}>
        <span className="grow max-lg:w-full"><Logo height={28} /></span>
        {(['privacy', 'terms'] as const).map((k) => <Link key={k} href={`/${k}`} className="inline-flex min-h-11 items-center font-medium text-calypso underline underline-offset-4">{t(k)}</Link>)}
        {supportEmail && <span>{t('help')} <SupportEmail /></span>}
        <LanguageButton className="-mx-3" />
      </footer>
      <dialog ref={menu} aria-label={t('openMenu')} className="m-0 h-dvh max-h-none w-full max-w-none bg-white text-ink lg:hidden">
        <div className="mx-auto flex min-h-full max-w-[640px] flex-col px-5 py-4">
          <div className="flex items-center justify-between"><Logo height={34} /><button type="button" onClick={close} aria-label={t('closeMenu')} className="grid size-11 place-items-center rounded-[10px] border border-line text-calypso"><Icon name="close" size={22} /></button></div>
          <nav className="mt-8 flex flex-col">{NAV.map((k) => <a key={k} href={`#${k}`} onClick={close} className="border-b border-line py-4 font-heading text-2xl font-semibold">{t(`nav.${k}`)}</a>)}</nav>
          <div className="mt-auto flex flex-col gap-3 pt-10"><LinkButton href="/register" block>{t('getStarted')}</LinkButton><LinkButton href="/sign-in" variant="secondary" block>{t('signIn')}</LinkButton><LanguageButton /></div>
        </div>
      </dialog>
    </div>
  );
}

export function Legal({ page }: { page: 'privacy' | 'terms' }) {
  const { t } = useTranslation('public');
  useEffect(() => { document.title = `${t(page)} · Masar`; window.scrollTo(0, 0); }, [t, page]);
  return (
    <div className="min-h-dvh bg-white">
      <header className="border-b border-line"><div className={cx(wrap, 'flex items-center justify-between py-4')}><Link href="/"><Logo height={34} /></Link><LanguageButton className="-me-3" /></div></header>
      <main className="mx-auto flex max-w-[752px] flex-col gap-6 px-5 py-8 lg:py-10">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 self-start font-medium text-calypso"><Icon name="chevron-back" size={18} />{t('home')}</Link>
        <h1 className="text-[28px] lg:text-4xl">{t(page)}</h1>
        <div className="flex flex-col items-start gap-3"><span className="inline-flex items-center gap-1.5 rounded-full bg-warn-bg px-3 py-1 text-sm font-medium text-warn"><span aria-hidden="true" className="size-[7px] rounded-full bg-current" />{t('legal.draft')}</span><p className="text-warn">{t('legal.draftNote')}</p><p>{t(`legal.${page}.intro`)}</p></div>
        {[1, 2, 3, 4, 5].map((n) => <section key={n} className="flex flex-col gap-2"><h2 className="text-xl">{t(`legal.${page}.h${n}`)}</h2>{t(`legal.${page}.p${n}`).split('\n').map((p) => <p key={p}>{p}</p>)}</section>)}
        <section className="flex flex-col gap-2"><h2 className="text-xl">{t('legal.contact')}</h2><p>{supportEmail ? <>{t('legal.writeTo')} <SupportEmail /></> : t('legal.contactInside')}</p></section>
      </main>
    </div>
  );
}
