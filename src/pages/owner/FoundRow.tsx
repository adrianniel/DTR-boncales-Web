import { longDay, manilaNow } from '../../lib/day';
import { clockTime, hoursText } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { Duty } from '../../types/owner';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';

/** Overtime or a shared phone. Nothing counts until the owner decides. */
export function FoundRow({
  duty,
  what,
  onDone,
}: {
  duty: Duty & { name: string };
  what: 'overtime' | 'shared-phone';
  onDone: () => void;
}) {
  const { busy, error, send } = useAction();
  const decide = async (accept: boolean) => {
    if ((await send('POST', `/duties/${duty.id}/${what}`, { accept })).ok) onDone();
  };
  const overtime = what === 'overtime';
  return (
    <div className="row">
      <div className="row-name" style={{ flex: '1 1 210px' }}>
        <strong>{duty.name}</strong>
        <span className="muted">
          {duty.site}, {duty.workDate === manilaNow().day ? 'today' : longDay(duty.workDate)}
        </span>
      </div>
      <div className="row-name" style={{ flex: '1.3 1 270px' }}>
        <span className="muted">
          Recorded: {clockTime(duty.inMinute)} to{' '}
          {duty.outMinute === null ? 'now' : clockTime(duty.outMinute)}
        </span>
        <strong>
          {overtime
            ? `${hoursText(duty.extraMinutes)} of overtime`
            : `Same phone as ${duty.sharedWith}`}
        </strong>
      </div>
      <p style={{ flex: '1.2 1 200px' }}>
        {[
          overtime
            ? `Standard time out is ${clockTime(duty.endMinute)}`
            : 'These hours count only if you accept',
          duty.note && `Note: ${duty.note}`,
        ]
          .filter(Boolean)
          .join('. ')}
      </p>
      <div className="row-actions">
        <button type="button" className="button" disabled={busy} onClick={() => void decide(true)}>
          <Icon name="check" size={22} />
          Accept
        </button>
        <button
          type="button"
          className="button plain danger"
          disabled={busy}
          onClick={() => void decide(false)}
        >
          Reject
        </button>
      </div>
      <ErrorMessage text={error} />
    </div>
  );
}
