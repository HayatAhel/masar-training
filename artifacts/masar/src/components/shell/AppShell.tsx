import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { api, type Role } from '@workspace/contracts';
import { Icon, type IconName } from '@/components/m/Icon';
import { LanguageButton, Logo } from '@/components/m/Brand';
import { Avatar, Badge, Dialog, cx } from '@/components/m/ui';
import { useSession } from '@/lib/session';
import { useAction } from '@/lib/api';
import { localName } from '@/lib/format';
import { PageMetaContext, type PageMeta } from './meta';

type Item = [key: string, href: string, icon: IconName];
const common: Item[] = [['announcements', '/announcements', 'announcement'], ['messages', '/messages', 'messages'], ['support', '/support', 'help']];
export const MENUS: Record<Role, Item[]> = {
  student: [['overview', '/home', 'home'], ['myTraining', '/training', 'route'], ['companies', '/companies', 'organization'], ['attendance', '/attendance', 'clock'], ['documents', '/documents', 'document'], ...common],
  university_coordinator: [['overview', '/home', 'home'], ['students', '/students', 'users'], ['placements', '/placements', 'route'], ['requirements', '/requirements', 'list'], ['staff', '/staff', 'user'], ['archive', '/archive', 'archive'], ...common],
  university_supervisor: [['overview', '/home', 'home'], ['myStudents', '/students', 'users'], ['attendance', '/attendance', 'clock'], ['documents', '/documents', 'document'], ...common],
  company_coordinator: [['overview', '/home', 'home'], ['requests', '/requests', 'list'], ['trainees', '/trainees', 'users'], ['staff', '/staff', 'user'], ['companyProfile', '/profile', 'organization'], ['archive', '/archive', 'archive'], ...common],
  company_supervisor: [['overview', '/home', 'home'], ['myTrainees', '/trainees', 'users'], ['attendance', '/attendance', 'clock'], ['documents', '/documents', 'document'], ...common],
  platform_administrator: [['overview', '/home', 'home'], ['verification', '/verifications', 'check'], ['organizations', '/organizations', 'organization'], ['accounts', '/accounts', 'users'], ['tickets', '/support', 'help'], ['activity', '/activity', 'list']],
};
const BOTTOM: Record<Role, string[]> = {
  student: ['/home', '/attendance', '/documents', '/messages'],
  university_coordinator: ['/home', '/students', '/placements', '/messages'],
  university_supervisor: ['/home', '/students', '/documents', '/messages'],
  company_coordinator: ['/home', '/requests', '/trainees', '/messages'],
  company_supervisor: ['/home', '/trainees', '/attendance', '/messages'],
  platform_administrator: ['/home', '/verifications', '/accounts', '/support'],
};

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const { me, context, switchContext } = useSession();
  const [location, navigate] = useLocation();
  const [menu, setMenu] = useState<null | 'account' | 'more'>(null);
  const [meta, setMeta] = useState<PageMeta>({ title: '' });
  const logout = useAction(api.auth.logout);
  if (!me || !context) return null;
  const items = MENUS[context.role];
  const bottom = BOTTOM[context.role].map((h) => items.find((i) => i[1] === h)!);
  const current = (href: string) => location === href || location.startsWith(`${href}/`);
  const go = (href: string) => { setMenu(null); navigate(href); };
  const signOut = () => logout.mutate(undefined, { onSuccess: () => { window.location.assign(`${import.meta.env.BASE_URL}sign-in`); } });
  const orgName = context.organization ? localName(context.organization) : me.student ? localName(me.student.university) : t('platform');
  const conversation = /^\/messages\/./.test(location);
  const bell = (
    <Link href="/notifications" aria-label={t('notifications')} className="relative grid size-11 place-items-center rounded-[10px] text-calypso">
      <Icon name="bell" size={22} /><span className="absolute end-0 top-0"><Badge n={me.unreadNotifications} /></span>
    </Link>
  );
  const accountRows = (
    <div className="flex flex-col">
      {me.contexts.length > 1 && (
        <div className="mb-2 border-b border-line pb-2">
          <p className="px-2 text-sm text-calypso">{t('switchRole')}</p>
          {me.contexts.map((c) => (
            <button key={c.key} type="button" onClick={() => { switchContext(c.key); go('/home'); }} className={cx('flex min-h-11 w-full items-center justify-between gap-2 rounded-[10px] px-2 text-start', c.key === context.key && 'bg-info-bg')}>
              <span>{t(`role.${c.role}`)}{c.organization && <span className="block text-sm text-calypso">{localName(c.organization)}</span>}</span>
              {c.key === context.key && <Icon name="check" />}
            </button>
          ))}
        </div>
      )}
      <button type="button" onClick={() => go('/account')} className="flex min-h-11 items-center gap-3 px-2"><Icon name="settings" />{t('accountSettings')}</button>
      <button type="button" onClick={signOut} className="flex min-h-11 items-center gap-3 px-2 text-danger"><Icon name="sign-out" />{t('signOut')}</button>
    </div>
  );
  return (
    <PageMetaContext.Provider value={setMeta}>
      <div className="flex h-dvh overflow-hidden">
        <aside className="hidden w-60 shrink-0 flex-col gap-3 overflow-y-auto bg-calypso px-3.5 py-[22px] text-white lg:flex">
          <div className="px-3 pb-2"><Logo tone="on-calypso" height={30} /></div>
          <nav className="flex flex-col gap-1">
            {items.map(([k, href, icon]) => (
              <Link key={href} href={href} aria-current={current(href) ? 'page' : undefined} className={cx('flex min-h-11 items-center gap-3 rounded-[10px] px-3', current(href) ? 'bg-citrine font-medium text-ink' : 'text-white')}>
                <Icon name={icon} /><span className="grow">{t(`nav.${k}`)}</span>{href === '/messages' && <Badge n={me.unreadMessages} />}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="flex min-w-0 grow flex-col">
          <header className="hidden h-[68px] shrink-0 items-center justify-between border-b border-line bg-white px-8 lg:flex">
            <span className="font-medium text-calypso">{orgName}</span>
            <div className="flex items-center gap-3">
              <LanguageButton />{bell}<span className="h-6 w-px bg-line" />
              <button type="button" onClick={() => setMenu('account')} className="flex items-center gap-2 text-start" aria-haspopup="dialog">
                <Avatar name={me.user.name} size={38} />
                <span className="leading-tight"><span className="block font-medium">{me.user.name}</span><span className="block text-sm text-calypso">{t(`role.${context.role}`)}</span></span>
                <Icon name="chevron-down" />
              </button>
            </div>
          </header>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-line bg-white px-3 lg:hidden">
            {meta.back && <Link href={meta.back} aria-label={t('back')} className="grid size-11 place-items-center text-calypso"><Icon name="chevron-back" size={24} /></Link>}
            <span className={cx('grow truncate ps-2 font-heading font-semibold', meta.back ? 'text-lg' : 'text-2xl')}>{meta.title}</span>
            {bell}
            <button type="button" onClick={() => setMenu('account')} aria-label={t('account')}><Avatar name={me.user.name} size={38} /></button>
          </header>
          <main className="min-h-0 grow overflow-y-auto">
            <div className="mx-auto w-full max-w-[640px] px-5 pt-5 pb-7 lg:max-w-none lg:px-8 lg:pb-4">
              {meta.back && <Link href={meta.back} className="mb-2 hidden items-center gap-1 font-medium text-calypso lg:inline-flex"><Icon name="chevron-back" />{t('back')}</Link>}
              {children}
              <p className="mt-6 text-center text-sm text-waikawa">{t('demo')}</p>
            </div>
          </main>
          {!conversation && (
            <nav className="grid shrink-0 grid-cols-5 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
              {bottom.map(([k, href, icon]) => (
                <Link key={href} href={href} aria-current={current(href) ? 'page' : undefined} className={cx('flex min-h-14 flex-col items-center justify-center text-center text-xs', current(href) ? 'bg-citrine font-medium' : 'text-calypso')}>
                  <Icon name={icon} size={22} />{t(`nav.${k}`)}
                </Link>
              ))}
              <button type="button" onClick={() => setMenu('more')} className={cx('flex min-h-14 flex-col items-center justify-center text-xs', !bottom.some((b) => current(b[1])) ? 'bg-citrine font-medium' : 'text-calypso')}>
                <Icon name="more" size={22} />{t('more')}
              </button>
            </nav>
          )}
        </div>
      </div>
      <Dialog open={menu === 'account'} onClose={() => setMenu(null)} title={me.user.name}>{accountRows}</Dialog>
      <Dialog open={menu === 'more'} onClose={() => setMenu(null)} title={t('more')}>
        <div className="flex flex-col">
          {items.filter((i) => !BOTTOM[context.role].includes(i[1])).map(([k, href, icon]) => (
            <button key={href} type="button" onClick={() => go(href)} className="flex min-h-11 items-center gap-3 px-2"><Icon name={icon} />{t(`nav.${k}`)}</button>
          ))}
          <LanguageButton className="self-start px-2" />
        </div>
        {accountRows}
      </Dialog>
    </PageMetaContext.Provider>
  );
}
