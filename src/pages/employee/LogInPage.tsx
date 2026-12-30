import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { homePath } from '../../account/homePath';
import { useAccount } from '../../account/useAccount';
import { apiRequest } from '../../services/apiClient';
import type { Account } from '../../types/account';
import { Field } from '../../ui/Field';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { errorText } from '../../lib/errorText';

/** For employees who want to see their hours, and for the owner. */
export function LogInPage() {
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
      setError(errorText(reason));
      setBusy(false);
    }
  }

  return (
    <main className="step">
      <div className="step-inner">
        <Link className="back" to="/">
          <Icon name="back" size={22} />
          Back
        </Link>
        <h1 style={{ marginTop: 10 }}>See your duty hours</h1>
        <p className="muted" style={{ margin: '8px 0 28px', fontSize: 18 }}>
          Use your ID number and the password the owner gave you.
        </p>
        <form className="form" onSubmit={submit}>
          <Field
            label="ID number"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={64}
            required
          />
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            maxLength={200}
            required
          />
          <ErrorMessage text={error} />
          <button type="submit" className="button wide" disabled={busy}>
            {busy ? 'Logging in…' : 'Log in'}
          </button>
        </form>
        <div className="grow" />
        <p className="muted" style={{ marginTop: 28 }}>
          You can see your hours anywhere, even at home. The store WiFi is only for time in and time
          out.
        </p>
      </div>
    </main>
  );
}
