import { monthDay } from '../../lib/day';
import { clockTime } from '../../lib/time';
import type { DutyChange } from '../../types/owner';

const times = (inMinute: number | null, outMinute: number | null) =>
  inMinute === null
    ? 'no record'
    : `${clockTime(inMinute)} to ${outMinute === null ? 'no time out' : clockTime(outMinute)}`;

/** What was changed by the owner, and why. */
export function ChangeList({ changes }: { changes: DutyChange[] }) {
  if (changes.length === 0) return null;
  return (
    <section>
      <h2 className="section-title">What was changed</h2>
      {changes.map((change) => (
        <div key={change.id} className="row">
          <div className="row-name">
            <span className="muted">Before: {times(change.oldInMinute, change.oldOutMinute)}</span>
            <strong>Now: {times(change.newInMinute, change.newOutMinute)}</strong>
            <span>
              {change.reason} <span className="muted">({monthDay(change.changedAt)})</span>
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
