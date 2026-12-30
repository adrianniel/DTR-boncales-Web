import { Link, useSearchParams } from 'react-router-dom';
import { downloadCsv } from '../../lib/csv';
import { daysBetween, manilaNow, rangeText, shortDay, weekOf } from '../../lib/day';
import { dutyRows } from '../../lib/dutyRows';
import { hoursText } from '../../lib/time';
import { useLoad } from '../../lib/useLoad';
import type { Duty, Employee } from '../../types/owner';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { WeekPicker } from '../../ui/WeekPicker';
import { HoursCell } from './HoursCell';
import { PageHead } from './PageHead';

/** Everyone's hours in a week. A longer range shows only the totals. */
export function HoursPage() {
  const today = manilaNow().day;
  const [query, setQuery] = useSearchParams();
  const week = weekOf(today);
  const range = { from: query.get('from') ?? week.from, to: query.get('to') ?? week.to };
  const duties = useLoad<Duty[]>(`/duties?from=${range.from}&to=${range.to}`);
  const employees = useLoad<Employee[]>('/employees');

  const list = duties.data ?? [];
  const people = (employees.data ?? []).filter(
    (person) => person.isActive || list.some((duty) => duty.accountId === person.id),
  );
  const days = daysBetween(range.from, range.to);
  const shownDays = days.length <= 7 ? days : [];
  const link = (id: number) => `/owner/hours/${id}?from=${range.from}&to=${range.to}`;

  return (
    <main className="owner-page">
      <PageHead title="Hours" sub={`${rangeText(range.from, range.to)}, lunch not counted`}>
        <WeekPicker value={range} onChange={(next) => setQuery(next, { replace: true })} />
        <button
          type="button"
          className="button"
          disabled={list.length === 0}
          onClick={() =>
            downloadCsv(`Hours ${range.from} to ${range.to}`, dutyRows(list, employees.data ?? []))
          }
        >
          <Icon name="download" size={22} />
          Download Excel
        </button>
      </PageHead>
      <ErrorMessage text={duties.error || employees.error} />
      {duties.data && employees.data && (
        <div className="table-scroll">
          <table className="table" style={{ minWidth: 260 + shownDays.length * 86 }}>
            <thead>
              <tr>
                <th>Employee</th>
                {shownDays.map((day) => (
                  <th key={day} className="center">
                    {shortDay(day)}
                  </th>
                ))}
                <th className="right">Total</th>
              </tr>
            </thead>
            <tbody>
              {people.map((person) => {
                const own = list.filter((duty) => duty.accountId === person.id);
                return (
                  <tr key={person.id}>
                    <td>
                      <Link className="link-button" to={link(person.id)}>
                        {person.name}
                      </Link>
                    </td>
                    {shownDays.map((day) => (
                      <td key={day} className="center">
                        {day <= today && (
                          <HoursCell
                            duties={own.filter((duty) => duty.workDate === day)}
                            today={today}
                            fixLink={link(person.id)}
                          />
                        )}
                      </td>
                    ))}
                    <td className="right big">
                      {hoursText(own.reduce((total, duty) => total + duty.workedMinutes, 0))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {people.length === 0 && <p>No employees yet. Add them on the Employees page.</p>}
        </div>
      )}
    </main>
  );
}
