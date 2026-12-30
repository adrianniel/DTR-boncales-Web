import { peso, rateText } from '../../lib/peso';
import { hoursText } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { PaydayPerson } from '../../types/owner';
import { ErrorMessage } from '../../ui/Message';

/** The amount to give, and the button that marks it as paid. */
export function PayPanel({
  person,
  upTo,
  today,
  onUpTo,
  onPaid,
}: {
  person: PaydayPerson;
  upTo: string;
  today: string;
  onUpTo: (day: string) => void;
  onPaid: () => void;
}) {
  const { busy, error, send } = useAction();
  const sums: [string, string][] = [
    ['Hours', hoursText(person.minutes)],
    ['Overtime', person.overtimeMinutes > 0 ? hoursText(person.overtimeMinutes) : 'None'],
    ['Daily rate', rateText(person.dailyRate)],
  ];
  return (
    <section className="panel">
      <h2>Pay {person.name.split(' ')[0]}</h2>
      <div className="field">
        <label htmlFor="pay-up-to">Pay up to</label>
        <input
          id="pay-up-to"
          className="input"
          type="date"
          max={today}
          value={upTo}
          onChange={(event) => event.target.value && onUpTo(event.target.value)}
        />
      </div>
      {person.toCheck > 0 && (
        <p className="error">
          {person.toCheck} {person.toCheck === 1 ? 'record' : 'records'} to check first. If you pay
          now, what you accept later is added to the next payday.
        </p>
      )}
      <dl className="sums">
        {sums.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div className="to-pay">
          <dt>To pay</dt>
          <dd>{peso(person.amount)}</dd>
        </div>
      </dl>
      <ErrorMessage text={error} />
      <button
        type="button"
        className="button wide"
        disabled={busy || person.amount <= 0}
        onClick={async () => {
          const body = { upTo, amount: person.amount };
          const paid = await send('POST', `/payday/${person.id}`, body);
          if (paid.ok) onPaid();
        }}
      >
        {busy ? 'Saving…' : 'Mark as paid'}
      </button>
      <p className="muted">
        Give the money first. After this, these hours are not counted in the next payday.
      </p>
    </section>
  );
}
