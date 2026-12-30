import { useState, type FormEvent } from 'react';
import { longDay, manilaNow } from '../../lib/day';
import { clockTime, fromTimeField, toTimeField } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { Duty, Site } from '../../types/owner';
import { Field } from '../../ui/Field';
import { ErrorMessage } from '../../ui/Message';

/** Fix one record, or add a day that has none. */
export function DutyForm({
  accountId,
  duty,
  sites,
  onSaved,
}: {
  accountId: number;
  duty: Duty | null;
  sites: Site[];
  onSaved: () => void;
}) {
  const { busy, error, send } = useAction();
  const [times, setTimes] = useState({
    in: toTimeField(duty?.inMinute),
    out: toTimeField(duty?.outMinute),
  });
  const [nextDay, setNextDay] = useState((duty?.outMinute ?? 0) >= 1440);
  const inMinute = fromTimeField(times.in);
  const outMinute = fromTimeField(times.out);
  const pastMidnight = inMinute !== null && outMinute !== null && outMinute < inMinute;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      inMinute,
      outMinute: outMinute !== null && pastMidnight && nextDay ? outMinute + 1440 : outMinute,
      reason: form.get('reason'),
    };
    const saved = duty
      ? await send('PATCH', `/duties/${duty.id}`, body)
      : await send('POST', '/duties', {
          ...body,
          accountId,
          siteId: Number(form.get('siteId')),
          workDate: form.get('workDate'),
        });
    if (saved.ok) onSaved();
  }

  return (
    <form className="panel" onSubmit={submit}>
      <h2>{duty ? `Fix ${longDay(duty.workDate)}` : 'Add a missing day'}</h2>
      {duty?.scanIn && (
        <p className="muted">
          Scanned: {clockTime(fromTimeField(duty.scanIn.slice(11)) ?? 0)}
          {duty.scanOut
            ? ` to ${clockTime(fromTimeField(duty.scanOut.slice(11)) ?? 0)}`
            : ', no time out'}
        </p>
      )}
      {!duty && (
        <>
          <Field label="Day" name="workDate" type="date" max={manilaNow().day} required />
          <div className="field">
            <label htmlFor="duty-site">Business</label>
            <select id="duty-site" className="input" name="siteId" required defaultValue="">
              <option value="" disabled>
                Choose
              </option>
              {sites.map((site) => (
                <option key={site.id} value={site.id}>
                  {site.name}
                </option>
              ))}
            </select>
          </div>
        </>
      )}
      <Field
        label="Time in"
        type="time"
        value={times.in}
        onChange={(event) => setTimes({ ...times, in: event.target.value })}
        required
      />
      <Field
        label="Time out"
        type="time"
        value={times.out}
        onChange={(event) => setTimes({ ...times, out: event.target.value })}
        hint={
          duty
            ? `Time after ${clockTime(duty.endMinute)} is counted as overtime.`
            : 'Time after the closing time is counted as overtime.'
        }
      />
      {pastMidnight && (
        <label className="check-line">
          <input
            type="checkbox"
            checked={nextDay}
            onChange={(event) => setNextDay(event.target.checked)}
          />
          The time out was after midnight
        </label>
      )}
      <Field
        label="Reason"
        name="reason"
        placeholder="Example: forgot to time out"
        maxLength={300}
        required
      />
      <ErrorMessage text={error} />
      <button type="submit" className="button wide" disabled={busy}>
        {busy ? 'Saving…' : 'Save'}
      </button>
      <p className="muted">The first record is kept, so you can always see what changed.</p>
    </form>
  );
}
