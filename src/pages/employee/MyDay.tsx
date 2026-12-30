import { dayNumber, weekdayShort } from '../../lib/day';
import { clockTime, hoursText } from '../../lib/time';
import type { MyDuty } from '../../types/hours';

/** One day of the week with all its duties. */
export function MyDay({ day, duties, today }: { day: string; duties: MyDuty[]; today: boolean }) {
  return (
    <li className="my-day">
      <span className="my-date">
        <strong>{dayNumber(day)}</strong>
        <span className="muted">{weekdayShort(day)}</span>
      </span>
      <div>
        {duties.length === 0 && <p className="muted">No duty</p>}
        {duties.map((duty) => (
          <div key={duty.id} className="my-duty">
            <span className="muted">
              {clockTime(duty.inMinute)}
              {duty.outMinute === null
                ? today
                  ? ', on duty now'
                  : ', no time out'
                : ` to ${clockTime(duty.outMinute)}`}
              <span className="my-site">
                {duty.site}
                {duty.paid && ', paid'}
              </span>
              {duty.waiting && <span className="alert-text">Waits for the owner</span>}
            </span>
            {(duty.outMinute !== null || !today) && (
              <strong>{hoursText(duty.workedMinutes)}</strong>
            )}
          </div>
        ))}
      </div>
    </li>
  );
}
