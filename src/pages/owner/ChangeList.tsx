import { longDay, monthDay } from '../../lib/day';
import { clockTime } from '../../lib/time';
import type { Duty, DutyChange } from '../../types/owner';

const times = (inMinute: number | null, outMinute: number | null) =>
  inMinute === null
    ? 'no record'
    : `${clockTime(inMinute)} to ${outMinute === null ? 'no time out' : clockTime(outMinute)}`;

/** What was changed by the owner, and why. */
export function ChangeList({ changes, duties }: { changes: DutyChange[]; duties: Duty[] }) {
  if (changes.length === 0) return null;
  const dayOf = new Map(duties.map((duty) => [duty.id, duty.workDate]));
  return (
    <section>
      <h2 className="section-title">What was changed</h2>
      {changes.map((change) => (
        <div key={change.id} className="row">
          <strong style={{ flex: '0 1 220px' }}>
            {longDay(dayOf.get(change.dutyId) ?? change.changedAt)}
          </strong>
          <div className="row-name">
            <span className="muted">Before: {times(change.oldInMinute, change.oldOutMinute)}</span>
            <strong>Now: {times(change.newInMinute, change.newOutMinute)}</strong>
            <span>
              {change.reason} <span className="muted">(changed {monthDay(change.changedAt)})</span>
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
