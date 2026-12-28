import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { homePath } from '../account/homePath';
import { useAccount } from '../account/useAccount';
import { apiRequest } from '../services/apiClient';
import type { Account } from '../types/account';

export function SignInPage() {
  const { account, setAccount } = useAccount();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (account) return <Navigate to={homePath(account.role)} replace />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      const result = await apiRequest<{ account: Account }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username: form.get('username'), password: form.get('password') }),
      });
      setAccount(result.account);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Sign-in did not work. Try again.');
      setBusy(false);
    }
  }

  return (
    <main className="page">
      <h1>Sign in</h1>
      <p>See your own time in, time out and hours.</p>
      <form onSubmit={submit}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={64}
          required
        />
        <label htmlFor="password">Code or password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          maxLength={200}
          required
        />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <p>
        <Link to="/">Back to time in</Link>
      </p>
    </main>
  );
}
