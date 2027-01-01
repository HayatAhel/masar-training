import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { api, type Context, type Me } from '@workspace/contracts';
import { contextKey, setContextKey, useApi } from './api';
import i18n from './i18n';

interface Session {
  me: Me | null;
  loading: boolean;
  failed: boolean;
  context: Context | null;
  switchContext: (key: string) => void;
}
const Ctx = createContext<Session>(null!);
export const useSession = () => useContext(Ctx);

export function SessionProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient();
  const [key, setKey] = useState(contextKey);
  const q = useApi(api.auth.me, {}, { retry: false, refetchInterval: 60_000, queryKey: ['me'] });
  const me = q.error?.status === 401 ? null : q.data ?? null;
  const context = me?.contexts.find((c) => c.key === key) ?? me?.contexts[0] ?? null;
  if (context && context.key !== contextKey) setContextKey(context.key);
  useEffect(() => { if (me && me.user.language !== i18n.language && !localStorage.getItem('masar.lang.chosen')) void i18n.changeLanguage(me.user.language); }, [me]);
  const switchContext = (k: string) => { setContextKey(k); setKey(k); qc.removeQueries({ predicate: (x) => x.queryKey[0] !== 'me' }); };
  return (
    <Ctx.Provider value={{ me, context, switchContext, loading: q.isLoading, failed: q.isError && q.error.status !== 401 }}>
      {children}
    </Ctx.Provider>
  );
}
