import { useState } from 'react';
import { apiRequest } from '../services/apiClient';
import { useAccount } from './useAccount';

/** Ends the login. If the server cannot be reached, the person stays logged in and is told. */
export function useLogOut() {
  const { setAccount } = useAccount();
  const [failed, setFailed] = useState(false);
  const logOut = () => {
    setFailed(false);
    apiRequest('/auth/logout', { method: 'POST' }).then(
      () => setAccount(null),
      () => setFailed(true),
    );
  };
  return { logOut, failed };
}
