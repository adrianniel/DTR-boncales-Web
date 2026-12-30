import { Link, useParams, useSearchParams } from 'react-router-dom';
import { addDays, longDay, manilaNow, monthDay } from '../../lib/day';
import { peso } from '../../lib/peso';
import { clockTime, hoursText } from '../../lib/time';
import { useLoad } from '../../lib/useLoad';
import type { OnePayday } from '../../types/owner';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { PageHead } from './PageHead';
import { PaymentList } from './PaymentList';
import { PayPanel } from './PayPanel';

/** One employee's payday: each day with its pay, the total, and earlier payments. */
export function PayOnePage() {
  const { accountId = '' } = useParams();
  const today = manilaNow().day;
  const [query, setQuery] = useSearchParams();
  const upTo = query.get('upTo') ?? addDays(today, -1);
  const { data, error, reload } = useLoad<OnePayday>(`/payday/${accountId}?upTo=${upTo}`);
  const person = data?.person;

  return (
    <main className="owner-page">
      <PageHead
        title={person?.name ?? 'Payday'}
        sub={
          person &&
          (person.days > 0
            ? `${person.days} day${person.days === 1 ? '' : 's'} not paid yet`
            : person.paidUpTo
              ? `Paid up to ${monthDay(person.paidUpTo)}`
              : 'No hours yet')
        }
      >
        <Link className="button plain" to={`/owner/payday?upTo=${upTo}`}>
          <Icon name="back" size={22} />
          Back to payday
        </Link>
      </PageHead>
      <ErrorMessage text={error} />
      {data && !person && <p>This employee was not found.</p>}
      {data && person && (
        <div className="with-panel">
          <div>
            {data.duties.length > 0 && (
              <div className="table-scroll">
                <table className="table" style={{ minWidth: 620 }}>
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Time in</th>
                      <th>Time out</th>
                      <th className="right">Hours</th>
                      <th className="right">Pay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.duties.map((duty) => (
                      <tr key={duty.dutyId}>
                        <td>
                          <strong>{longDay(duty.workDate)}</strong>
                          <span className="sub">
                            {duty.difference
                              ? 'Fixed after it was paid: the difference'
                              : duty.site}
                          </span>
                        </td>
                        <td>{clockTime(duty.inMinute)}</td>
                        <td>{clockTime(duty.outMinute)}</td>
                        <td className="right">{hoursText(duty.minutes)}</td>
                        <td className="right">
                          <strong>{peso(duty.amount)}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <PaymentList payments={data.payments} onUndone={() => void reload()} />
          </div>
          <PayPanel
            person={person}
            upTo={upTo}
            today={today}
            onUpTo={(day) => setQuery({ upTo: day }, { replace: true })}
            onPaid={() => void reload()}
          />
        </div>
      )}
    </main>
  );
}
