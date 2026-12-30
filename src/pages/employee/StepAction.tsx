import type { Action } from '../../types/attendance';
import { Icon } from '../../ui/Icon';

/** Always shows which of the two buttons was pressed. */
export function StepAction({ action }: { action: Action }) {
  const out = action === 'OUT';
  return (
    <p className={`step-action ${out ? 'out' : 'in'}`}>
      <Icon name={out ? 'out' : 'in'} size={26} weight={2.6} />
      {out ? 'Time out' : 'Time in'}
    </p>
  );
}
