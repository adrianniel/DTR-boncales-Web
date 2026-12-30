import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { manilaNow } from '../../lib/day';
import { fromTimeField } from '../../lib/time';
import { apiRequest } from '../../services/apiClient';
import type { AskPrefill } from '../../types/attendance';
import { REASONS, type Reason } from '../../types/request';
import { Field } from '../../ui/Field';
import { Icon } from '../../ui/Icon';
import { ErrorMessage } from '../../ui/Message';
import { errorText } from '../../lib/errorText';
import { RequestSent, type Sent } from './RequestSent';

/** "Ask to fix my time". Works anywhere, for any day; the owner decides. */
export function AskPage() {
  const prefill = (useLocation().state ?? {}) as AskPrefill;
  const [sent, setSent] = useState<Sent | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const back = prefill.from ?? '/';
  const today = manilaNow().day;

  if (sent) return <RequestSent sent={sent} doneTo={back} />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? '').trim();
    const reason = text('reason') as Reason;
    const inMinute = fromTimeField(text('in'));
    const outMinute = fromTimeField(text('out'));
    if (inMinute === null && outMinute === null) {
      setError('Type the correct time in, or the correct time out.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const { name } = await apiRequest<{ name: string }>('/requests', {
        method: 'POST',
        body: JSON.stringify({
          idNumber: text('idNumber'),
          workDate: text('day'),
          inMinute,
          outMinute,
          reason,
          details: text('details'),
        }),
      });
      const label = REASONS.find(([key]) => key === reason)?.[1] ?? '';
      setSent({ name, day: text('day'), inMinute, outMinute, reason: label });
    } catch (failure) {
      setError(errorText(failure));
      setBusy(false);
    }
  }

  return (
    <main className="step">
      <div className="step-inner">
        <Link className="back" to={back}>
          <Icon name="back" size={22} />
          Back
        </Link>
        <h1 style={{ marginTop: 4, fontSize: 36 }}>Ask to fix my time</h1>
        <p className="muted" style={{ margin: '6px 0 16px', fontSize: 18 }}>
          Any day. The owner checks it first.
        </p>
        <form className="form grow" onSubmit={submit}>
          <div className="field-pair">
            <Field
              label="ID number"
              name="idNumber"
              inputMode="numeric"
              pattern="\d{6}"
              title="6 digits"
              maxLength={6}
              autoComplete="off"
              defaultValue={prefill.idNumber}
              required
            />
            <Field
              label="Day"
              name="day"
              type="date"
              max={today}
              defaultValue={prefill.day ?? today}
              required
            />
          </div>
          <div className="field-pair">
            <Field label="Correct time in" name="in" type="time" />
            <Field label="Correct time out" name="out" type="time" />
          </div>
          <p className="muted" style={{ marginTop: -8 }}>
            Fill in only the one that is wrong or missing.
          </p>
          <fieldset className="chips">
            <legend style={{ marginBottom: 8, padding: 0, fontWeight: 700 }}>What happened?</legend>
            {REASONS.map(([key, label]) => (
              <label key={key} className="chip">
                <input type="radio" name="reason" value={key} required />
                {label}
              </label>
            ))}
          </fieldset>
          <Field label="More details, if any" name="details" maxLength={300} />
          <ErrorMessage text={error} />
          <div className="grow" />
          <button type="submit" className="raised" disabled={busy}>
            <Icon name="ask" size={30} weight={2.6} />
            {busy ? 'Sending…' : 'Send request'}
          </button>
        </form>
      </div>
    </main>
  );
}
