import { useOutletContext } from 'react-router-dom';
import type { Account } from '../types/account';

export interface AccountContext {
  account: Account | null;
  setAccount: (account: Account | null) => void;
}

/** The signed-in person, for pages inside AccountLayout. */
export const useAccount = () => useOutletContext<AccountContext>();
