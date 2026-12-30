import { Link } from 'react-router-dom';
import { clockTime, hoursText, lengthText } from '../../lib/time';
import type { PunchResult } from '../../types/attendance';
import { Logo } from '../../ui/Logo';
import { AfterRecord } from './AfterRecord';
import { HoursRing } from './HoursRing';

type TimedOut = Extract<PunchResult, { kind: 'TIMED_OUT' }>;

export function TimedOutResult({ result, onUndone }: { result: TimedOut; onUndone: () => void }) {
  const lines = [
    ['Time in', clockTime(result.inMinute)],
    ['Time out', clockTime(result.minute)],
    ...(result.lunchMinutes > 0 ? [['Lunch, not counted', lengthText(result.lunchMinutes)]] : []),
    ...(result.waitingMinutes > 0
      ? [['Overtime, waits for the owner', hoursText(result.waitingMinutes)]]
      : []),
    ...(result.sharedPhone ? [['Shared phone', 'The owner checks it first']] : []),
    ['Store WiFi', 'Connected'],
  ];
  return (
    <main className="step">
      <div className="step-inner">
        <Logo />
        <div style={{ textAlign: 'center' }} role="status">
          <h1 style={{ marginTop: 8 }}>You are timed out</h1>
          <p style={{ margin: '8px 0 14px', fontSize: 20 }}>
            {result.name}, {clockTime(result.minute)}
          </p>
        </div>
        <HoursRing from={result.inMinute} to={result.minute} worked={result.workedMinutes} />
        <dl className="summary" style={{ marginTop: 14 }}>
          {lines.map(([label, value], order) => (
            <div key={label} className="rise" style={{ animationDelay: `${0.95 + order * 0.14}s` }}>
              <dt className="muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link className="raised" to="/">
          Done
        </Link>
        <div className="muted">
          <AfterRecord token={result.token} name={result.name} onUndone={onUndone} />
        </div>
      </div>
    </main>
  );
}
