import { Link } from 'react-router-dom';
import { addDays, longDay, manilaNow } from '../../lib/day';
import { clockTime, lengthText } from '../../lib/time';
import type { AskPrefill, PunchResult } from '../../types/attendance';
import { Logo } from '../../ui/Logo';
import { AfterRecord } from './AfterRecord';
import { Badge } from './Badge';
import { Fact } from './Fact';

type TimedIn = Extract<PunchResult, { kind: 'TIMED_IN' }>;

export function TimedInResult({
  result,
  idNumber,
  onUndone,
}: {
  result: TimedIn;
  idNumber: string;
  onUndone: () => void;
}) {
  const today = manilaNow().day;
  const askToFix = (day: string) => (
    <Link
      className="button alert"
      to="/ask"
      state={{ idNumber, day, from: '/' } satisfies AskPrefill}
    >
      Ask to fix
    </Link>
  );
  const start = clockTime(result.startMinute);

  const facts = [
    result.missedDay && {
      icon: 'clock' as const,
      title: `No time out ${
        result.missedDay === addDays(today, -1) ? 'yesterday' : `on ${longDay(result.missedDay)}`
      }`,
      detail: '0 hours counted',
      warn: true,
      action: askToFix(result.missedDay),
    },
    result.sharedPhone && {
      icon: 'phone' as const,
      title: 'Shared phone',
      detail: 'Another employee used this phone today. The owner checks it first.',
      warn: true,
    },
    result.movedFrom
      ? {
          icon: 'out' as const,
          title: `Timed out at ${result.movedFrom}`,
          detail: `${clockTime(result.minute)}, done for you`,
        }
      : result.lateMinutes > 0
        ? {
            icon: 'clock' as const,
            title: `Late ${lengthText(result.lateMinutes)}`,
            detail: `Start is ${start}`,
            warn: true,
            action: askToFix(today),
          }
        : { icon: 'check' as const, title: 'On time', detail: `Your work starts at ${start}` },
    { icon: 'wifi' as const, title: 'Store WiFi connected', detail: result.site },
  ].filter((fact) => fact !== null && typeof fact === 'object');

  return (
    <main className="step teal">
      <div className="step-inner">
        <Logo inverse />
        <div className="result-top" role="status">
          <Badge />
          <h1>You are timed in</h1>
          <p>
            {result.name}, {clockTime(result.minute)}
          </p>
        </div>
        <div className="facts">
          {facts.map((fact, order) => (
            <Fact key={fact.title} order={order} {...fact} />
          ))}
        </div>
        <Link className="raised light" to="/">
          Done
        </Link>
        <AfterRecord token={result.token} name={result.name} onUndone={onUndone} />
      </div>
    </main>
  );
}
