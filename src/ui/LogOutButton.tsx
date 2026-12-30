import { useLogOut } from '../account/useLogOut';
import { Icon } from './Icon';

/** Top right on every owner page and on My duty hours. */
export function LogOutButton() {
  const { logOut, failed } = useLogOut();
  return (
    <span className="log-out">
      {failed && <span role="alert">Not logged out. Check your internet.</span>}
      <button type="button" className="button plain" onClick={logOut}>
        <Icon name="out" size={22} color="var(--alert)" weight={2.4} />
        Log out
      </button>
    </span>
  );
}
