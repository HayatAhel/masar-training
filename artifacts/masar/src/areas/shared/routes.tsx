import { Route, Switch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Page } from '@/components/m/Page';
import { LinkButton, MessagePage } from '@/components/m/ui';
import { Account } from './Account';
import { Announcement, Announcements, EditAnnouncement } from './Announcements';
import { DocumentPage } from './Document';
import { Messages } from './Messages';
import { Notifications } from './Notifications';
import { NewTicket, Ticket, Tickets } from './Support';

// Pages shared by several roles. Whole path segments only: /accounts belongs to the administrator.
export const matchShared = (path: string) => /^\/((account|messages|notifications|support|announcements)(\/|$)|documents\/.)/.test(path);

function NotFound() {
  const { t } = useTranslation();
  return <Page title={t('notFoundTitle')}><MessagePage icon="search" title={t('notFoundTitle')} actions={<LinkButton href="/home">{t('nav.overview')}</LinkButton>}><p>{t('notFoundText')}</p></MessagePage></Page>;
}

export function SharedRoutes() {
  return (
    <Switch>
      <Route path="/account"><Account /></Route>
      <Route path="/messages"><Messages /></Route>
      <Route path="/messages/:id">{(p) => <Messages id={p.id} />}</Route>
      <Route path="/notifications"><Notifications /></Route>
      <Route path="/support"><Tickets /></Route>
      <Route path="/support/new"><NewTicket /></Route>
      <Route path="/support/:id">{(p) => <Ticket key={p.id} id={p.id} />}</Route>
      <Route path="/documents/:id">{(p) => <DocumentPage key={p.id} id={p.id} />}</Route>
      <Route path="/announcements"><Announcements /></Route>
      <Route path="/announcements/new"><EditAnnouncement /></Route>
      <Route path="/announcements/:id/edit">{(p) => <EditAnnouncement key={p.id} id={p.id} />}</Route>
      <Route path="/announcements/:id">{(p) => <Announcement key={p.id} id={p.id} />}</Route>
      <Route><NotFound /></Route>
    </Switch>
  );
}
