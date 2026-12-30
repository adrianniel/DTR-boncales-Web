import { Link } from 'react-router-dom';
import { manilaNow } from '../../lib/day';
import { clockTime } from '../../lib/time';
import type { AskPrefill, PunchResult } from '../../types/attendance';
import { Icon } from '../../ui/Icon';

type WrongButton = Extract<PunchResult, { kind: 'ALREADY_IN' | 'NO_TIME_IN' }>;

/** The person pressed the other button by mistake: offer the right one, no new scan needed. */
export function WrongButtonResult({
  result,
  idNumber,
  busy,
  onOther,
}: {
  result: WrongButton;
  idNumber: string;
  busy: boolean;
  onOther: () => void;
}) {
  const name = result.name.split(' ')[0];
  const alreadyIn = result.kind === 'ALREADY_IN';
  return (
    <main className="step">
      <div className="step-inner">
        <Link className="back" to="/">
          <Icon name="back" size={22} />
          Back
        </Link>
        <div className="grow" style={{ display: 'grid', alignContent: 'center' }} role="status">
          <span className="round-icon">
            <Icon name={alreadyIn ? 'check' : 'clock'} size={46} weight={2.4} />
          </span>
          <h1 style={{ marginTop: 20 }}>
            {name}, you {alreadyIn ? 'are already timed in' : 'have no time in today'}
          </h1>
          <p className="lead">
            {alreadyIn
              ? `You came in at ${clockTime(result.inMinute)} today. It is saved.`
              : 'If you forgot or could not time in, send a request to the owner.'}
          </p>
        </div>
        <div className="stack">
          <p className="home-hint">
            {alreadyIn ? 'Going home now? Press here' : 'Just arrived? Press here'}
            <span className="nudge">
              <Icon name="arrow" size={26} color="var(--orange)" weight={3} />
            </span>
          </p>
          <button
            type="button"
            className={`raised ${alreadyIn ? 'out' : ''}`}
            disabled={busy}
            onClick={onOther}
          >
            <Icon name={alreadyIn ? 'out' : 'in'} size={34} weight={2.6} />
            {alreadyIn ? 'Time out' : 'Time in'}
          </button>
          {alreadyIn ? (
            <Link className="button plain wide" to="/">
              Not yet, close
            </Link>
          ) : (
            <Link
              className="button plain wide"
              to="/ask"
              state={{ idNumber, day: manilaNow().day, from: '/' } satisfies AskPrefill}
            >
              Ask to add my time in
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
