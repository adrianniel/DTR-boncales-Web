import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { homePath, logInPath } from '../../account/homePath';
import { useAccount } from '../../account/useAccount';
import { errorText } from '../../lib/errorText';
import { apiRequest } from '../../services/apiClient';
import type { Account, Role } from '../../types/account';
import { Field } from '../../ui/Field';
import { Icon, type IconName } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { PasswordField } from '../../ui/PasswordField';

const CHOICES: { role: Role; label: string; icon: IconName }[] = [
  { role: 'EMPLOYEE', label: 'Employee', icon: 'people' },
  { role: 'OWNER', label: 'Admin', icon: 'settings' },
];

const TEXT: Record<Role, { title: string; intro: string; note: string }> = {
  EMPLOYEE: {
    title: 'See your duty hours',
    intro: 'Use your ID number and the password the owner gave you.',
    note: 'You can see your hours anywhere, even at home. The store WiFi is only for time in and time out.',
  },
  OWNER: {
    title: 'Admin log in',
    intro: 'For the owner only.',
    note: 'Employees: press Employee above.',
  },
};

/** Two separate log ins. The server also refuses an account on the wrong one. */
export function LogInPage({ role }: { role: Role }) {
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
        body: JSON.stringify({
          username: form.get('username'),
          password: form.get('password'),
          role,
        }),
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
        <nav className="log-in-choice" aria-label="Who is logging in">
          {CHOICES.map((choice) => (
            <Link
              key={choice.role}
              to={logInPath(choice.role)}
              replace
              aria-current={choice.role === role ? 'page' : undefined}
            >
              <Icon name={choice.icon} />
              {choice.label}
            </Link>
          ))}
        </nav>
        <h1>{TEXT[role].title}</h1>
        <p className="muted" style={{ margin: '8px 0 24px', fontSize: 18 }}>
          {TEXT[role].intro}
        </p>
        <form className="form" onSubmit={submit}>
          {role === 'EMPLOYEE' ? (
            <Field
              label="ID number"
              name="username"
              inputMode="numeric"
              pattern="\d{6}"
              title="6 digits"
              maxLength={6}
              autoComplete="username"
              required
            />
          ) : (
            <Field
              label="Username"
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={64}
              required
            />
          )}
          <PasswordField />
          <ErrorMessage text={error} />
          <button type="submit" className="button wide" disabled={busy}>
            {busy ? 'Logging in…' : 'Log in'}
          </button>
        </form>
        <div className="grow" />
        <p className="muted" style={{ marginTop: 28 }}>
          {TEXT[role].note}
        </p>
      </div>
    </main>
  );
}
