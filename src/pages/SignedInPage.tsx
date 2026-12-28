import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { homePath } from '../account/homePath';
import { useAccount } from '../account/useAccount';
import { apiRequest } from '../services/apiClient';
import type { Role } from '../types/account';

/** The frame of the owner's and the employee's page. Their content comes in the next steps. */
export function SignedInPage({ role, title }: { role: Role; title: string }) {
  const { account, setAccount } = useAccount();
  const [error, setError] = useState('');

  if (!account) return <Navigate to="/sign-in" replace />;
  if (account.role !== role) return <Navigate to={homePath(account.role)} replace />;

  async function signOut() {
    setError('');
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
      setAccount(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Sign-out did not work. Try again.');
    }
  }

  return (
    <main className="page">
      <h1>{title}</h1>
      <p>Signed in as {account.name}.</p>
      <p>Nothing to show yet.</p>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button type="button" onClick={signOut}>
        Sign out
      </button>
    </main>
  );
}
