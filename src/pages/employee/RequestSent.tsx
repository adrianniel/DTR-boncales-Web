import { Link } from 'react-router-dom';
import { monthDay } from '../../lib/day';
import { clockTime } from '../../lib/time';
import { Logo } from '../../ui/Logo';
import { Badge } from './Badge';
import { Fact } from './Fact';

export type Sent = {
  name: string;
  day: string;
  inMinute: number | null;
  outMinute: number | null;
  reason: string;
};

export function RequestSent({ sent, doneTo }: { sent: Sent; doneTo: string }) {
  const times = [
    sent.inMinute !== null && `Time in ${clockTime(sent.inMinute)}`,
    sent.outMinute !== null && `Time out ${clockTime(sent.outMinute)}`,
  ].filter((time) => time !== false);
  return (
    <main className="step teal">
      <div className="step-inner">
        <Logo inverse />
        <div className="result-top" role="status">
          <Badge />
          <h1>Request sent</h1>
          <p>
            {sent.name}, {monthDay(sent.day)}
          </p>
        </div>
        <div className="facts">
          {times.map((time, order) => (
            <Fact
              key={time}
              order={order}
              icon={time.startsWith('Time in') ? 'in' : 'out'}
              title={time}
              detail={sent.reason}
            />
          ))}
          <Fact
            order={times.length}
            icon="clock"
            title="Waiting for the owner"
            detail="It counts once the owner accepts it"
          />
        </div>
        <Link className="raised light" to={doneTo}>
          Done
        </Link>
      </div>
    </main>
  );
}
