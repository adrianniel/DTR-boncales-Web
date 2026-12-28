import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { apiRequest } from './services/apiClient';
import type { HealthResponse } from './types/api';

/** Placeholder until the design is decided: shows that the web, API and database are linked. */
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
    <main>
      <h1>DTR Boncales</h1>
      <p role="status">{status}</p>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="*" element={<StartPage />} />
    </Routes>
  );
}
