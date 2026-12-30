import { Navigate, Route, Routes } from 'react-router-dom';
import '../../styles/owner.css';
import '../../styles/print.css';
import '../../styles/tables.css';
import { EmployeesPage } from './EmployeesPage';
import { HoursPage } from './HoursPage';
import { MorePage } from './MorePage';
import { OnDutyPage } from './OnDutyPage';
import { OwnerLayout } from './OwnerLayout';
import { PaydayPage } from './PaydayPage';
import { PayOnePage } from './PayOnePage';
import { PosterPage } from './PosterPage';
import { RecordPage } from './RecordPage';
import { RequestsPage } from './RequestsPage';
import { SiteSettingsPage } from './SiteSettingsPage';
import { SitesPage } from './SitesPage';

/** Loaded only for the owner, so an employee's phone downloads less. */
export default function OwnerRoutes() {
  return (
    <Routes>
      <Route element={<OwnerLayout />}>
        <Route index element={<OnDutyPage />} />
        <Route path="requests" element={<RequestsPage />} />
        <Route path="hours" element={<HoursPage />} />
        <Route path="hours/:accountId" element={<RecordPage />} />
        <Route path="payday" element={<PaydayPage />} />
        <Route path="payday/:accountId" element={<PayOnePage />} />
        <Route path="employees" element={<EmployeesPage />} />
        <Route path="businesses" element={<SitesPage />} />
        <Route path="businesses/:siteId" element={<SiteSettingsPage />} />
        <Route path="businesses/:siteId/qr" element={<PosterPage />} />
        <Route path="more" element={<MorePage />} />
        <Route path="*" element={<Navigate to="/owner" replace />} />
      </Route>
    </Routes>
  );
}
