import { useEffect, type ReactNode } from 'react';
import { usePageMeta } from '@/components/shell/meta';

/**
 * Every signed-in page renders inside <Page>. `title` is the H1 (desktop) and the top-bar title (phone).
 * `back` marks an inner page. `actions` sit in the title row (phone: full width under the tabs).
 */
export function Page({ title, back, tabs, actions, children, wide }: { title: string; back?: string; tabs?: ReactNode; actions?: ReactNode; children: ReactNode; wide?: boolean }) {
  const set = usePageMeta();
  useEffect(() => { set({ title, back }); document.title = `${title} · Masar`; }, [title, back, set]);
  return (
    <div className={`flex w-full flex-col gap-4 ${wide ? '' : ''}`}>
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <h1 className="hidden text-[32px] lg:block">{title}</h1>
        {(tabs || actions) && <div className="flex flex-col gap-3 lg:ms-auto lg:flex-row lg:items-center">{tabs}{actions}</div>}
      </div>
      {children}
    </div>
  );
}
/** Main column plus a side column of about 340px on desktop. */
export function Columns({ main, side }: { main: ReactNode; side: ReactNode }) {
  return <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]"><div className="flex min-w-0 flex-col gap-4">{main}</div><div className="flex min-w-0 flex-col gap-4">{side}</div></div>;
}
