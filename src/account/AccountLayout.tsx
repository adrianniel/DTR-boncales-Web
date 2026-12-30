import { useCallback, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { apiRequest, SESSION_EXPIRED_EVENT } from '../services/apiClient';
import type { Account } from '../types/account';
import type { AccountContext } from './useAccount';

type State =
  { status: 'loading' } | { status: 'failed' } | { status: 'ready'; account: Account | null };

/** Finds out who is signed in, then shows the page. The attendance page does not need this. */
export function AccountLayout() {
  const [state, setState] = useState<State>({ status: 'loading' });
  const setAccount = useCallback(
    (account: Account | null) => setState({ status: 'ready', account }),
    [],
  );
  const load = useCallback(() => {
    apiRequest<{ account: Account | null }>('/auth/me')
      .then(({ account }) => setAccount(account))
      .catch(() => setState({ status: 'failed' }));
  }, [setAccount]);

  useEffect(() => {
    load();
    const onExpired = () => setAccount(null);
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
  }, [load, setAccount]);

  if (state.status === 'loading') {
    return (
      <main className="step">
        <p className="step-inner" role="status">
          Loading…
        </p>
      </main>
    );
  }
  if (state.status === 'failed') {
    return (
      <main className="step">
        <div className="step-inner stack">
          <p className="error" role="alert">
            Cannot reach the server. Check your internet, then try again.
          </p>
          <button
            type="button"
            className="button wide"
            onClick={() => {
              setState({ status: 'loading' });
              load();
            }}
          >
            Try again
          </button>
        </div>
      </main>
    );
  }
  return <Outlet context={{ account: state.account, setAccount } satisfies AccountContext} />;
}
