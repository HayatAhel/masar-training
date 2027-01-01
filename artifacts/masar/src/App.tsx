import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Redirect, Router as WouterRouter, useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { ErrorBoundary } from '@/components/error-boundary';
import { AppShell } from '@/components/shell/AppShell';
import { Toaster } from '@/components/m/toast';
import { Failed, Loading } from '@/components/m/ui';
import { SessionProvider, useSession } from '@/lib/session';
import '@/lib/i18n';
import { PublicRoutes, isPublicPath } from '@/areas/public/routes';
import { matchShared, SharedRoutes } from '@/areas/shared/routes';
import { StudentRoutes } from '@/areas/student/routes';
import { UniversityRoutes } from '@/areas/university/routes';
import { CompanyRoutes } from '@/areas/company/routes';
import { AdminRoutes } from '@/areas/admin/routes';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 10_000 } } });

function Signed() {
  const { context } = useSession();
  const [location] = useLocation();
  const role = context!.role;
  const Area = role === 'student' ? StudentRoutes : role.startsWith('university') ? UniversityRoutes : role.startsWith('company') ? CompanyRoutes : AdminRoutes;
  return (
    <AppShell>
      <ErrorBoundary resetKey={location}>
        {matchShared(location) ? <SharedRoutes /> : <Area />}
      </ErrorBoundary>
    </AppShell>
  );
}

function Root() {
  const { me, loading, failed } = useSession();
  const [location] = useLocation();
  const { i18n } = useTranslation();
  // Remount on language change so every formatted value refreshes.
  if (isPublicPath(location)) return <PublicRoutes key={i18n.language} />;
  if (loading) return <div className="p-6"><Loading /></div>;
  if (failed) return <Failed retry={() => window.location.reload()} />;
  if (!me) return location === '/' ? <PublicRoutes /> : <Redirect to={`/sign-in?next=${encodeURIComponent(location)}`} />;
  if (location === '/' || location === '/sign-in') return <Redirect to="/home" />;
  return <Signed />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <SessionProvider><Root /></SessionProvider>
        <Toaster />
      </WouterRouter>
    </QueryClientProvider>
  );
}
