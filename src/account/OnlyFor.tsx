import { Navigate, Outlet } from 'react-router-dom';
import type { Role } from '../types/account';
import { homePath, logInPath } from './homePath';
import { useAccount } from './useAccount';

/** Sends everyone else to their own page. The server refuses them too. */
export function OnlyFor({ role }: { role: Role }) {
  const context = useAccount();
  if (!context.account) return <Navigate to={logInPath(role)} replace />;
  if (context.account.role !== role) {
    return <Navigate to={homePath(context.account.role)} replace />;
  }
  return <Outlet context={context} />;
}
