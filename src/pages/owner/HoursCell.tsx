import { Link } from 'react-router-dom';
import type { Duty } from '../../types/owner';
import { needsOwner } from './needsOwner';

/** One person's day: a small bar with the hours, or Fix when something is missing. */
export function HoursCell({
  duties,
  today,
  fixLink,
}: {
  duties: Duty[];
  today: string;
  fixLink: string;
}) {
  if (duties.length === 0) return <span className="muted">None</span>;
  if (duties.some((duty) => needsOwner(duty, today))) {
    return (
      <Link className="cell-fix" to={fixLink}>
        Fix
      </Link>
    );
  }
  if (duties.some((duty) => duty.outMinute === null)) {
    return <span className="muted">On duty</span>;
  }
  const minutes = duties.reduce((total, duty) => total + duty.workedMinutes, 0);
  return (
    <span className="cell-hours">
      <span className="cell-bar" aria-hidden="true">
        <span style={{ width: `${Math.min(100, (minutes / 540) * 100)}%` }} />
      </span>
      {Math.floor(minutes / 60)}:{String(minutes % 60).padStart(2, '0')}
    </span>
  );
}
