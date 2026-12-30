import { Link } from 'react-router-dom';
import type { AskPrefill } from '../../types/attendance';
import { Icon } from '../../ui/Icon';

/** Refused by the server: the phone is not on the work WiFi, or the business has none set. */
export function WifiStep({
  site,
  notSet,
  busy,
  onRetry,
}: {
  site: string;
  notSet: boolean;
  busy: boolean;
  onRetry: () => void;
}) {
  return (
    <main className="step">
      <div className="step-inner">
        <Link className="back" to="/">
          <Icon name="back" size={22} />
          Back
        </Link>
        <p className="fact-line" style={{ marginTop: 8, color: 'var(--teal)', fontWeight: 700 }}>
          <Icon name="check" size={20} weight={3} />
          {site}
        </p>
        <h1 style={{ marginTop: 14 }}>
          {notSet ? 'This business is not ready yet' : 'Connect to the work WiFi'}
        </h1>
        <p className="lead" role="alert">
          {notSet
            ? 'The owner has not set the WiFi here. Tell the owner, then try again.'
            : 'Time in and time out work only on the WiFi at work. Connect to it, then try again.'}
        </p>
        <span className="round-icon big">
          <Icon name="wifi" size={120} weight={1.9} />
        </span>
        <div className="stack">
          <button type="button" className="button wide" disabled={busy} onClick={onRetry}>
            {busy ? 'Checking…' : 'Try again'}
          </button>
          <p className="muted" style={{ textAlign: 'center' }}>
            Brownout or no internet at work?
          </p>
          <Link className="button plain wide" to="/ask" state={{ from: '/' } satisfies AskPrefill}>
            Ask to fix my time
          </Link>
        </div>
      </div>
    </main>
  );
}
