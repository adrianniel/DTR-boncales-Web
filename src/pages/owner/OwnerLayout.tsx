import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAccount } from '../../account/useAccount';
import { Icon, type IconName } from '../../ui/Icon';
import { Logo } from '../../ui/Logo';
import { LogOutButton } from '../../ui/LogOutButton';

/** `phone`: what the bottom bar of a phone shows; the rest is under More. */
const PAGES: { to: string; label: string; icon: IconName; phone: boolean }[] = [
  { to: '/owner', label: 'On duty', icon: 'clock', phone: true },
  { to: '/owner/requests', label: 'Requests', icon: 'ask', phone: true },
  { to: '/owner/hours', label: 'Hours', icon: 'hours', phone: true },
  { to: '/owner/payday', label: 'Payday', icon: 'pay', phone: true },
  { to: '/owner/employees', label: 'Employees', icon: 'people', phone: false },
  { to: '/owner/businesses', label: 'Businesses', icon: 'store', phone: false },
];

export function OwnerLayout() {
  const context = useAccount();
  return (
    <div className="owner">
      <header className="owner-top">
        <Link to="/owner" aria-label="DTR Boncales, On duty" className="owner-logo">
          <Logo />
        </Link>
        <nav aria-label="Owner pages" className="owner-nav">
          {PAGES.map((page) => (
            <NavLink
              key={page.to}
              to={page.to}
              end={page.to === '/owner'}
              className={page.phone ? '' : 'not-on-phone'}
            >
              <Icon name={page.icon} />
              {page.label}
            </NavLink>
          ))}
          <NavLink to="/owner/more" className="only-on-phone">
            <Icon name="more" />
            More
          </NavLink>
        </nav>
        <LogOutButton />
      </header>
      <Outlet context={context} />
    </div>
  );
}
