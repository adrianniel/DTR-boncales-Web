import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { longDay } from '../../lib/day';
import { clockTime } from '../../lib/time';
import { useLoad } from '../../lib/useLoad';
import type { Board } from '../../types/owner';
import { Clock } from '../../ui/Clock';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { DutyBoard } from './DutyBoard';
import { PageHead } from './PageHead';

const count = (total: number, one: string, many: string) => `${total} ${total === 1 ? one : many}`;

/** The owner's first page. Loads again every minute. */
export function OnDutyPage() {
  const { data, error, reload } = useLoad<Board>('/duties/today');

  useEffect(() => {
    const timer = window.setInterval(() => void reload(), 60_000);
    return () => window.clearInterval(timer);
  }, [reload]);

  if (!data) {
    return (
      <main className="owner-page">
        <PageHead title="On duty" />
        {error ? <ErrorMessage text={error} /> : <p role="status">Loading…</p>}
      </main>
    );
  }
  const people = data.sites.reduce((total, site) => total + site.people.length, 0);
  const waiting = data.asked + data.found;
  return (
    <main className="owner-page">
      <PageHead
        title={`${count(people, 'person', 'people')} on duty`}
        sub={`${longDay(data.date)}, ${clockTime(data.minute)}`}
      >
        <Clock minute={data.minute} className="head-clock" />
      </PageHead>
      <ErrorMessage text={error} />
      {waiting > 0 && (
        <Link className="notice" to="/owner/requests">
          <span>
            <strong>{count(waiting, 'record', 'records')} to check</strong>
            {data.asked} asked by employees, {data.found} found by the system
          </span>
          <Icon name="next" size={28} />
        </Link>
      )}
      {data.sites
        .filter((site) => site.manyRefused > 0)
        .map((site) => (
          <Link key={site.id} className="notice" to="/owner/businesses">
            <span>
              <strong>
                {site.name}: {site.manyRefused} tries refused today
              </strong>
              If everyone there is on the store WiFi, its internet address changed. Go to the store
              and press Set WiFi again.
            </span>
            <Icon name="next" size={28} />
          </Link>
        ))}
      {data.sites.length === 0 ? (
        <Link className="button" to="/owner/businesses">
          <Icon name="plus" size={22} />
          Add your first business
        </Link>
      ) : (
        <DutyBoard board={data} />
      )}
    </main>
  );
}
