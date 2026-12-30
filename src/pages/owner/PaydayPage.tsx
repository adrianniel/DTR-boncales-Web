import { Link, useSearchParams } from 'react-router-dom';
import { downloadCsv } from '../../lib/csv';
import { addDays, longDay, manilaNow, monthDay } from '../../lib/day';
import { paydayRows } from '../../lib/paydayRows';
import { peso, rateText } from '../../lib/peso';
import { hoursText } from '../../lib/time';
import { useLoad } from '../../lib/useLoad';
import type { PaydayPerson } from '../../types/owner';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { PageHead } from './PageHead';

/** Who has hours that are not paid yet, up to a day the owner chooses. */
export function PaydayPage() {
  const today = manilaNow().day;
  const [query, setQuery] = useSearchParams();
  const upTo = query.get('upTo') ?? addDays(today, -1);
  const { data, error } = useLoad<PaydayPerson[]>(`/payday?upTo=${upTo}`);
  const people = data ?? [];
  const total = people.reduce((sum, person) => sum + Math.round(person.amount * 100), 0) / 100;
  const link = (id: number) => `/owner/payday/${id}?upTo=${upTo}`;

  return (
    <main className="owner-page">
      <PageHead title="Payday" sub={`Hours not paid yet, up to ${longDay(upTo)}`}>
        <label className="pay-up-to">
          Pay up to
          <input
            className="input"
            type="date"
            max={today}
            value={upTo}
            onChange={(event) =>
              event.target.value && setQuery({ upTo: event.target.value }, { replace: true })
            }
          />
        </label>
        <button
          type="button"
          className="button plain"
          disabled={people.length === 0}
          onClick={() =>
            downloadCsv(
              `Payday up to ${upTo}`,
              paydayRows(people.filter((person) => person.days > 0)),
            )
          }
        >
          <Icon name="download" size={22} />
          Download Excel
        </button>
      </PageHead>
      <ErrorMessage text={error} />
      {data && people.length === 0 && <p>No employees yet. Add them on the Employees page.</p>}
      {people.length > 0 && (
        <div className="table-scroll">
          <table className="table stacks">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Not paid since</th>
                <th>Days</th>
                <th>Hours</th>
                <th className="right">To pay</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {people.map((person) => (
                <tr key={person.id}>
                  <td>
                    <strong>{person.name}</strong>
                    <span className="sub">{rateText(person.dailyRate)} a day</span>
                    {person.toCheck > 0 && (
                      <span className="sub alert-text">{person.toCheck} to check first</span>
                    )}
                  </td>
                  {person.days === 0 ? (
                    <td colSpan={4}>
                      {person.paidUpTo ? (
                        <span className="paid-line">
                          <Icon name="check" size={22} weight={3} />
                          Paid up to {monthDay(person.paidUpTo)}
                        </span>
                      ) : (
                        <span className="muted">No hours yet</span>
                      )}
                    </td>
                  ) : (
                    <>
                      <td className="not-on-phone">{person.since && monthDay(person.since)}</td>
                      <td className="not-on-phone">{person.days}</td>
                      <td>
                        {hoursText(person.minutes)}
                        {person.overtimeMinutes > 0 && (
                          <span className="sub">{hoursText(person.overtimeMinutes)} overtime</span>
                        )}
                      </td>
                      <td className="right big">{peso(person.amount)}</td>
                    </>
                  )}
                  <td className="right">
                    <Link
                      className={`button ${person.amount > 0 ? '' : 'plain'}`}
                      to={link(person.id)}
                    >
                      {person.amount > 0 && <Icon name="pay" size={22} />}
                      {person.amount > 0 ? 'Pay' : 'See'}
                    </Link>
                  </td>
                </tr>
              ))}
              <tr className="total">
                <td colSpan={4} className="big">
                  Total
                </td>
                <td className="right big">{peso(total)}</td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      )}
      <p className="muted" style={{ marginTop: 10 }}>
        The daily rate is for 8 hours. Shorter days are paid only for the time worked.
      </p>
    </main>
  );
}
