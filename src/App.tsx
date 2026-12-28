import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { AccountLayout } from './account/AccountLayout';
import { SignedInPage } from './pages/SignedInPage';
import { SignInPage } from './pages/SignInPage';
import { apiRequest } from './services/apiClient';
import type { HealthResponse } from './types/api';

/** Placeholder until the QR scanner is built: shows that the web, API and database are linked. */
function StartPage() {
  const [status, setStatus] = useState('Checking the server…');

  useEffect(() => {
    apiRequest<HealthResponse>('/health')
      .then((health) =>
        setStatus(
          health.database === 'connected'
            ? 'Server and database connected.'
            : 'Server connected. Database not set up yet.',
        ),
      )
      .catch(() => setStatus('Server not running.'));
  }, []);

  return (
    <main className="page">
      <h1>DTR Boncales</h1>
      <p role="status">{status}</p>
      <p>
        <Link to="/sign-in">Sign in to see your records</Link>
      </p>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<AccountLayout />}>
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/records" element={<SignedInPage role="EMPLOYEE" title="My records" />} />
        <Route path="/owner" element={<SignedInPage role="OWNER" title="Owner" />} />
      </Route>
      <Route path="*" element={<StartPage />} />
    </Routes>
  );
}
