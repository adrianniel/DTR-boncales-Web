import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAccount } from '../../account/useAccount';
import { daysBetween, rangeText, weekOf } from '../../lib/day';
import { hoursText } from '../../lib/time';
import { useLoad } from '../../lib/useLoad';
import { useNow } from '../../lib/useNow';
import type { AskPrefill } from '../../types/attendance';
import type { MyDuty } from '../../types/hours';
import { Clock } from '../../ui/Clock';
import { Logo } from '../../ui/Logo';
import { LogOutButton } from '../../ui/LogOutButton';
import { ErrorMessage } from '../../ui/Message';
import { WeekPicker } from '../../ui/WeekPicker';
import { MyDay } from './MyDay';

const paidText = (duties: MyDuty[]) => {
  const counted = duties.filter((duty) => duty.workedMinutes > 0);
  if (counted.length === 0) return '';
  if (counted.every((duty) => duty.paid)) return ', paid';
  return counted.some((duty) => duty.paid) ? ', partly paid' : ', not paid yet';
};

/** An employee's own hours. View only: a wrong day is fixed by asking the owner. */
export function MyHoursPage() {
  const { account } = useAccount();
  const now = useNow();
  const [range, setRange] = useState(() => weekOf(now.day));
  const { data, error } = useLoad<MyDuty[]>(`/me/hours?from=${range.from}&to=${range.to}`);

  const duties = data ?? [];
  const total = duties.reduce((sum, duty) => sum + duty.workedMinutes, 0);
  const days = daysBetween(range.from, range.to < now.day ? range.to : now.day);
  // A long range shows only the days with a duty.
  const shown = days.length > 7 ? [...new Set(duties.map((duty) => duty.workDate))] : days;

  return (
    <main className="step">
      <div className="step-inner">
        <header className="split">
          <Logo />
          <LogOutButton />
        </header>
        <section className="my-total">
          <Clock minute={now.minute} face="#0f5f67" className="my-clock" />
          <p>{account?.name}</p>
          <h1>{data ? hoursText(total) : '…'}</h1>
          <p>
            {rangeText(range.from, range.to)}
            {paidText(duties)}
          </p>
        </section>
        <WeekPicker value={range} onChange={setRange} />
        <ErrorMessage text={error} />
        <ul className="my-days">
          {data &&
            shown.map((day) => (
              <MyDay
                key={day}
                day={day}
                today={day === now.day}
                duties={duties.filter((duty) => duty.workDate === day)}
              />
            ))}
        </ul>
        {data && shown.length === 0 && <p className="muted">No duty on these days.</p>}
        <div className="grow" />
        <Link
          className="button plain wide"
          style={{ marginTop: 20 }}
          to="/ask"
          state={{ idNumber: account?.username, from: '/my-hours' } satisfies AskPrefill}
        >
          Ask to fix my time
        </Link>
      </div>
    </main>
  );
}
