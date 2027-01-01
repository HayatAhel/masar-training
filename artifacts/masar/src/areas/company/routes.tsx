import { Route, Switch } from 'wouter';
import { useTranslation } from 'react-i18next';
import { LinkButton, MessagePage } from '@/components/m/ui';
import { useSession } from '@/lib/session';
import { Attendance, TraineeAttendance } from './attendance';
import { CoordinatorHome } from './overview';
import { PlacePage } from './places';
import { EditProfile, Profile } from './profile';
import { AcceptPage, ApplicationPage, RequestPage, Requests } from './requests';
import { InviteStaff, Staff, StaffMember } from './staff';
import { Documents, MyTrainee, MyTrainees, SupervisorHome } from './supervisor';
import { Archive, AssignPage, TraineeDocuments, TraineeHistory, TraineePage, Trainees } from './trainees';

export function NotFound() {
  const { t } = useTranslation();
  return <MessagePage icon="search" title={t('notFoundTitle')} actions={<LinkButton href="/home">{t('nav.overview')}</LinkButton>}><p>{t('notFoundText')}</p></MessagePage>;
}
export function CompanyRoutes() {
  const { context } = useSession();
  if (context!.role === 'company_supervisor') return (
    <Switch>
      <Route path="/home"><SupervisorHome /></Route>
      <Route path="/trainees"><MyTrainees /></Route>
      <Route path="/trainees/:id/attendance"><TraineeAttendance supervisor /></Route>
      <Route path="/trainees/:id/documents"><TraineeDocuments supervisor /></Route>
      <Route path="/trainees/:id"><MyTrainee /></Route>
      <Route path="/attendance"><Attendance /></Route>
      <Route path="/documents"><Documents /></Route>
      <Route><NotFound /></Route>
    </Switch>
  );
  return (
    <Switch>
      <Route path="/home"><CoordinatorHome /></Route>
      <Route path="/requests"><Requests /></Route>
      <Route path="/requests/:id"><RequestPage /></Route>
      <Route path="/applications/:id/accept"><AcceptPage /></Route>
      <Route path="/applications/:id"><ApplicationPage /></Route>
      <Route path="/places/new"><PlacePage key="new" /></Route>
      <Route path="/places/:id"><PlacePage key="edit" /></Route>
      <Route path="/trainees"><Trainees /></Route>
      <Route path="/trainees/:id/supervisor"><AssignPage /></Route>
      <Route path="/trainees/:id/attendance"><TraineeAttendance /></Route>
      <Route path="/trainees/:id/documents"><TraineeDocuments /></Route>
      <Route path="/trainees/:id/history"><TraineeHistory /></Route>
      <Route path="/trainees/:id"><TraineePage /></Route>
      <Route path="/staff"><Staff /></Route>
      <Route path="/staff/invite"><InviteStaff /></Route>
      <Route path="/staff/:id"><StaffMember /></Route>
      <Route path="/profile"><Profile /></Route>
      <Route path="/profile/edit"><EditProfile /></Route>
      <Route path="/archive"><Archive /></Route>
      <Route><NotFound /></Route>
    </Switch>
  );
}
