import { useCallback, useState } from 'react';
import type { Action } from '../../types/attendance';
import { Icon } from '../../ui/Icon';
import { Keypad } from './Keypad';
import { StepAction } from './StepAction';

const LENGTH = 6;

/** Records right after the 6th digit; there is no extra button to look for. */
export function IdNumberStep({
  action,
  site,
  busy,
  problem,
  onBack,
  onComplete,
}: {
  action: Action;
  site: string;
  busy: boolean;
  problem: string;
  onBack: () => void;
  onComplete: (idNumber: string) => void;
}) {
  const [typed, setTyped] = useState('');

  const digit = useCallback(
    (next: string) => {
      if (busy) return;
      // After a wrong number, the next digit starts a new one.
      const value = typed.length === LENGTH ? next : typed + next;
      setTyped(value);
      if (value.length === LENGTH) onComplete(value);
    },
    [busy, typed, onComplete],
  );
  const erase = useCallback(() => {
    if (!busy) setTyped((value) => (value.length === LENGTH ? '' : value.slice(0, -1)));
  }, [busy]);

  const wrong = Boolean(problem) && !busy && typed.length === LENGTH;
  return (
    <main className="step">
      <div className="step-inner">
        <button type="button" className="back" onClick={onBack}>
          <Icon name="back" size={22} />
          Back
        </button>
        <StepAction action={action} />
        <p className="fact-line" style={{ marginTop: 8, color: 'var(--teal)', fontWeight: 700 }}>
          <Icon name="check" size={20} weight={3} />
          {site}
        </p>
        <p className="fact-line muted" style={{ marginTop: 4 }}>
          <Icon name="wifi" size={20} color="var(--teal)" weight={2.4} />
          Store WiFi connected
        </p>
        <h1 style={{ marginTop: 14, fontSize: 36 }}>Type your ID number</h1>
        <div className="id-area">
          <div
            role="img"
            aria-label={`ID number, ${typed.length} of 6 digits typed`}
            className={`id-boxes ${wrong ? 'wrong' : ''}`}
          >
            {Array.from({ length: LENGTH }, (_, index) => (
              <span
                key={index}
                className={`id-box ${index === typed.length && !busy ? 'current' : ''}`}
              >
                {typed[index]}
              </span>
            ))}
          </div>
          {busy ? (
            <p role="status">Recording…</p>
          ) : wrong ? (
            <p role="alert" className="alert-text">
              {problem}
            </p>
          ) : (
            <p className="muted">It is recorded after the 6th digit.</p>
          )}
        </div>
        <Keypad onDigit={digit} onErase={erase} />
      </div>
    </main>
  );
}
