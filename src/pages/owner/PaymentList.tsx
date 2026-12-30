import { monthDay, rangeText } from '../../lib/day';
import { peso } from '../../lib/peso';
import { hoursText } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { Payment } from '../../types/owner';
import { ConfirmButton } from '../../ui/ConfirmButton';
import { ErrorMessage } from '../../ui/Message';

/** Earlier payments, with Undo for a wrong mark. */
export function PaymentList({ payments, onUndone }: { payments: Payment[]; onUndone: () => void }) {
  const { busy, error, send } = useAction();
  if (payments.length === 0) return null;
  return (
    <section>
      <h2 className="section-title">Already paid</h2>
      <ErrorMessage text={error} />
      {payments.map((payment) => (
        <div key={payment.id} className="row">
          <div className="row-name" style={{ flex: '1 1 260px' }}>
            <strong>
              {rangeText(payment.paidFrom, payment.paidUpTo)}, {hoursText(payment.minutes)}
            </strong>
            <span className="muted">Paid on {monthDay(payment.paidOn)}</span>
          </div>
          <strong>{peso(payment.amount)}</strong>
          <ConfirmButton
            label="Undo"
            question={`Put these hours back to "not paid yet"?`}
            yes="Yes, undo"
            disabled={busy}
            onConfirm={async () => {
              if ((await send('POST', `/payday/payments/${payment.id}/undo`)).ok) onUndone();
            }}
          />
        </div>
      ))}
    </section>
  );
}
