import { Redirect, Route, Switch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { LinkButton, MessagePage } from '@/components/m/ui';
import { Page } from '@/components/m/Page';
import { HomePage } from './home';
import { PlacementPage, TrainingPage } from './training';
import { CompaniesPage, CompanyPage } from './companies';
import { RequestPage, ResubmitPage } from './request';
import { PlacePage } from './place';
import { ApplicationPage } from './applications';
import { AttendancePage, DocumentsPage } from './records';

export function StudentRoutes() {
  return (
    <Switch>
      <Route path="/home" component={HomePage} />
      <Route path="/training" component={TrainingPage} />
      <Route path="/training/:id/edit" component={ResubmitPage} />
      <Route path="/training/:id" component={PlacementPage} />
      <Route path="/companies" component={CompaniesPage} />
      <Route path="/companies/:id/request" component={RequestPage} />
      <Route path="/companies/:id" component={CompanyPage} />
      <Route path="/places/:id" component={PlacePage} />
      <Route path="/applications"><Redirect to="/companies?tab=applications" replace /></Route>
      <Route path="/applications/:id" component={ApplicationPage} />
      <Route path="/attendance" component={AttendancePage} />
      <Route path="/documents" component={DocumentsPage} />
      <Route><NotFound /></Route>
    </Switch>
  );
}
function NotFound() {
  const { t } = useTranslation();
  return <Page title={t('notFoundTitle')} back="/home"><MessagePage icon="search" title={t('notFoundTitle')} actions={<LinkButton href="/home">{t('nav.overview')}</LinkButton>}><p>{t('notFoundText')}</p></MessagePage></Page>;
}
