import { useState, type FormEvent } from 'react';
import { clockTime, fromTimeField, toTimeField } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { Site } from '../../types/owner';
import { Field } from '../../ui/Field';
import { ErrorMessage } from '../../ui/Message';
import { Option } from '../../ui/Option';

const RATES = [
  [100, 'Same as regular time'],
  [125, '25% more'],
  [130, '30% more'],
  [150, '50% more'],
  [200, 'Double'],
] as const;

export function SiteSettingsForm({ site, onSaved }: { site: Site; onSaved: () => void }) {
  const { busy, error, setError, send } = useAction();
  const [start, setStart] = useState(site.startMinute);
  const [end, setEnd] = useState(site.endMinute);
  const [countEarly, setCountEarly] = useState(site.countEarly);
  const [countOvertime, setCountOvertime] = useState(site.countOvertime);
  // The examples follow the hours typed on the right.
  const early = clockTime(Math.max(0, start - 120));
  const late = clockTime(Math.min(1439, end + 120));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (end <= start) {
      setError('The time out must be later than the time in.');
      return;
    }
    const saved = await send('PATCH', `/sites/${site.id}`, {
      name: form.get('name'),
      startMinute: start,
      endMinute: end,
      countEarly,
      countOvertime,
      lunchMinutes: Number(form.get('lunch')),
      lateAfterMinutes: Number(form.get('late')),
      overtimePercent: Number(form.get('percent')),
      isActive: form.get('isActive') === 'on',
    });
    if (saved.ok) onSaved();
  }

  return (
    <form className="with-panel" onSubmit={submit}>
      <div>
        <fieldset className="options">
          <legend>If they time in early</legend>
          <Option
            name="early"
            value="standard"
            title={`Count from ${clockTime(start)}`}
            example={`Time in at ${early} is counted from ${clockTime(start)}.`}
            checked={!countEarly}
            onChoose={() => setCountEarly(false)}
          />
          <Option
            name="early"
            value="real"
            title="Count the real time in"
            example={`Time in at ${early} is counted from ${early}.`}
            checked={countEarly}
            onChoose={() => setCountEarly(true)}
          />
        </fieldset>
        <fieldset className="options">
          <legend>If they time out late</legend>
          <Option
            name="late-out"
            value="standard"
            title={`Count until ${clockTime(end)}`}
            example="Overtime is not counted unless you accept it in Requests."
            checked={!countOvertime}
            onChoose={() => setCountOvertime(false)}
          />
          <Option
            name="late-out"
            value="real"
            title="Count overtime right away"
            example={`Time out at ${late} is counted until ${late}.`}
            checked={countOvertime}
            onChoose={() => setCountOvertime(true)}
          />
        </fieldset>
      </div>
      <section className="panel">
        <h2>Standard hours</h2>
        <div className="field-pair">
          <Field
            label="Time in"
            type="time"
            value={toTimeField(start)}
            onChange={(event) => setStart(fromTimeField(event.target.value) ?? start)}
            required
          />
          <Field
            label="Time out"
            type="time"
            value={toTimeField(end)}
            onChange={(event) => setEnd(fromTimeField(event.target.value) ?? end)}
            required
          />
        </div>
        <Field
          label="Lunch in minutes, not counted"
          name="lunch"
          type="number"
          min={0}
          max={240}
          defaultValue={site.lunchMinutes}
          hint="Taken off once a day, only from a duty longer than 5 hours."
          required
        />
        <Field
          label="Late after how many minutes"
          name="late"
          type="number"
          min={0}
          max={240}
          defaultValue={site.lateAfterMinutes}
          hint="Only for the Late mark. The hours always start at the real time in."
          required
        />
        <div className="field">
          <label htmlFor="percent">Overtime pay</label>
          <select id="percent" className="input" name="percent" defaultValue={site.overtimePercent}>
            {RATES.map(([percent, label]) => (
              <option key={percent} value={percent}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <Field
          label="Name of the business"
          name="name"
          defaultValue={site.name}
          maxLength={100}
          required
        />
        <label className="check-line">
          <input type="checkbox" name="isActive" defaultChecked={site.isActive} />
          Open: employees can time in here
        </label>
        <ErrorMessage text={error} />
        <button type="submit" className="button wide" disabled={busy}>
          {busy ? 'Saving…' : 'Save'}
        </button>
      </section>
    </form>
  );
}
