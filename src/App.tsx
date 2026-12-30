import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AccountLayout } from './account/AccountLayout';
import { OnlyFor } from './account/OnlyFor';
import { AskPage } from './pages/employee/AskPage';
import { HomePage } from './pages/employee/HomePage';
import { LogInPage } from './pages/employee/LogInPage';
import { MyHoursPage } from './pages/employee/MyHoursPage';
import { PunchPage } from './pages/employee/PunchPage';

const OwnerRoutes = lazy(() => import('./pages/owner/OwnerRoutes'));

export function App() {
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <Routes>
        <Route path="/time-in" element={<PunchPage key="in" action="IN" />} />
        <Route path="/time-out" element={<PunchPage key="out" action="OUT" />} />
        <Route path="/ask" element={<AskPage />} />
        <Route element={<AccountLayout />}>
          <Route path="/log-in" element={<LogInPage key="employee" role="EMPLOYEE" />} />
          <Route path="/log-in/admin" element={<LogInPage key="admin" role="OWNER" />} />
          <Route element={<OnlyFor role="EMPLOYEE" />}>
            <Route path="/my-hours" element={<MyHoursPage />} />
          </Route>
          <Route element={<OnlyFor role="OWNER" />}>
            <Route path="/owner/*" element={<OwnerRoutes />} />
          </Route>
        </Route>
        {/* Also /s/..., the address inside the printed QR codes. */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Suspense>
  );
}
