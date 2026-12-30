import { Link } from 'react-router-dom';
import { longDay } from '../../lib/day';
import { useNow } from '../../lib/useNow';
import { Clock } from '../../ui/Clock';
import { Icon } from '../../ui/Icon';
import { Logo } from '../../ui/Logo';

const greeting = (minute: number) =>
  minute < 720 ? 'Good morning' : minute < 1080 ? 'Good afternoon' : 'Good evening';

/** The first screen: two buttons, and a small one for viewing the hours. */
export function HomePage() {
  const { day, minute } = useNow();
  return (
    <main className="home">
      <Clock minute={minute} className="home-clock" />
      <header className="home-top">
        <Logo />
      </header>
      <div className="home-greeting">
        <h1>{greeting(minute)}</h1>
        <p className="muted">{longDay(day)}</p>
      </div>
      <div className="home-actions">
        <p className="home-hint">
          Press one to record your time
          <span className="nudge">
            <Icon name="arrow" size={26} color="var(--orange)" weight={3} />
          </span>
        </p>
        <div className="home-choices">
          <Link className="raised choice" to="/time-in">
            <Icon name="in" size={42} weight={2.4} />
            Time in
          </Link>
          <Link className="raised choice out" to="/time-out">
            <Icon name="out" size={42} weight={2.4} />
            Time out
          </Link>
        </div>
        <Link className="button plain wide" to="/log-in">
          Log in to see my hours
        </Link>
      </div>
    </main>
  );
}
