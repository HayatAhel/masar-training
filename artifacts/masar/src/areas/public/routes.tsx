import { Route, Switch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { LinkButton, MessagePage } from '@/components/m/ui';
import { Frame } from './Frame';
import { Invitation } from './Invitation';
import { Landing, Legal } from './Landing';
import { RegisterOrganization, RegisterStudent, Start, VerifyEmail } from './Register';
import { Forgot, SetPassword, SignIn } from './SignIn';

// Owned by the public area. "/" (landing) is handled by App when signed out.
export const isPublicPath = (path: string) => /^\/(sign-in|forgot|reset|verify-email|register|invite|activate|privacy|terms)(\/|$)/.test(path);

function NotFound() {
  const { t } = useTranslation('public');
  return <Frame title={t('notFound.title')}><MessagePage icon="search" title={t('notFound.title')} actions={<LinkButton href="/">{t('goHome')}</LinkButton>}><p>{t('notFound.text')}</p></MessagePage></Frame>;
}

export function PublicRoutes() {
  return (
    <Switch>
      <Route path="/"><Landing /></Route>
      <Route path="/sign-in"><SignIn /></Route>
      <Route path="/forgot"><Forgot /></Route>
      <Route path="/reset"><SetPassword kind="reset" /></Route>
      <Route path="/activate"><SetPassword kind="activate" /></Route>
      <Route path="/verify-email"><VerifyEmail /></Route>
      <Route path="/register"><Start /></Route>
      <Route path="/register/organization"><RegisterOrganization /></Route>
      <Route path="/register/student"><RegisterStudent /></Route>
      <Route path="/invite/:token"><Invitation /></Route>
      <Route path="/privacy"><Legal page="privacy" /></Route>
      <Route path="/terms"><Legal page="terms" /></Route>
      <Route><NotFound /></Route>
    </Switch>
  );
}
