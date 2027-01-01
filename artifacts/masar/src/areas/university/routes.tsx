import { Route, Switch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { LinkButton, MessagePage } from '@/components/m/ui';
import { Page } from '@/components/m/Page';
import { useSession } from '@/lib/session';
import { CoordinatorHome, SupervisorHome } from './home';
import { PlacementPage } from './placement';
import { ArchivePage, MyStudentsPage, PlacementsPage } from './placements';
import { RequirementsPage, TermPage, VersionsPage } from './requirements';
import { InviteStaffPage, StaffMemberPage, StaffPage } from './staff';
import { ConfirmMajorPage, InvitePage, RegistrationPage, StudentPage, StudentsPage } from './students';
import { AttendancePage, DocumentsPage } from './supervisor';
import { RequiredDocumentPage, VersionPage } from './version';

function NotFound() {
  const { t } = useTranslation();
  return <Page title={t('notFoundTitle')} back="/home"><MessagePage icon="search" title={t('notFoundTitle')} actions={<LinkButton href="/home">{t('nav.overview')}</LinkButton>}><p>{t('notFoundText')}</p></MessagePage></Page>;
}

export function UniversityRoutes() {
  return useSession().context?.role === 'university_supervisor' ? (
    <Switch>
      <Route path="/home" component={SupervisorHome} />
      <Route path="/students" component={MyStudentsPage} />
      <Route path="/students/:id/:view?"><PlacementPage base="/students" /></Route>
      {/* Links in notifications use the placement address for every role. */}
      <Route path="/placements/:id/:view?"><PlacementPage base="/students" /></Route>
      <Route path="/attendance" component={AttendancePage} />
      <Route path="/documents" component={DocumentsPage} />
      <Route component={NotFound} />
    </Switch>
  ) : (
    <Switch>
      <Route path="/home" component={CoordinatorHome} />
      <Route path="/students" component={StudentsPage} />
      <Route path="/students/invite" component={InvitePage} />
      <Route path="/students/requests/:id" component={RegistrationPage} />
      <Route path="/students/:id/confirm" component={ConfirmMajorPage} />
      <Route path="/students/:id" component={StudentPage} />
      <Route path="/placements" component={PlacementsPage} />
      <Route path="/placements/:id/:view?"><PlacementPage base="/placements" /></Route>
      <Route path="/requirements" component={RequirementsPage} />
      <Route path="/requirements/sets/:major/:term" component={VersionsPage} />
      <Route path="/requirements/terms/:id" component={TermPage} />
      <Route path="/requirements/versions/:id/documents/:doc" component={RequiredDocumentPage} />
      <Route path="/requirements/versions/:id" component={VersionPage} />
      <Route path="/staff" component={StaffPage} />
      <Route path="/staff/invite" component={InviteStaffPage} />
      <Route path="/staff/:id" component={StaffMemberPage} />
      <Route path="/archive" component={ArchivePage} />
      <Route path="/archive/:id/:view?"><PlacementPage base="/archive" /></Route>
      <Route path="/documents" component={DocumentsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}
