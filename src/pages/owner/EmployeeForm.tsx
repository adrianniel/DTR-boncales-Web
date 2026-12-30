import { useState, type FormEvent } from 'react';
import { fromTimeField, toTimeField } from '../../lib/time';
import { useAction } from '../../lib/useAction';
import type { Employee } from '../../types/owner';
import { Field } from '../../ui/Field';
import { ErrorMessage } from '../../ui/Message';

/** Add an employee, or change the name, daily rate, work hours and whether they still work here. */
export function EmployeeForm({
  employee,
  onSaved,
}: {
  employee: Employee | null;
  onSaved: (employee: Employee) => void;
}) {
  const { busy, error, send } = useAction();
  const [ownHours, setOwnHours] = useState(typeof employee?.ownStartMinute === 'number');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    const form = new FormData(target);
    const body = {
      name: form.get('name'),
      dailyRate: Number(form.get('dailyRate')),
      ownStartMinute: ownHours ? fromTimeField(String(form.get('start'))) : null,
      ownEndMinute: ownHours ? fromTimeField(String(form.get('end'))) : null,
    };
    const saved = employee
      ? await send<Employee>('PATCH', `/employees/${employee.id}`, {
          ...body,
          isActive: form.get('isActive') === 'on',
        })
      : await send<Employee>('POST', '/employees', { ...body, password: form.get('password') });
    if (saved.ok) {
      if (!employee) {
        target.reset();
        setOwnHours(false);
      }
      onSaved(saved.data);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <Field
        label="Full name"
        name="name"
        defaultValue={employee?.name}
        maxLength={100}
        autoComplete="off"
        required
      />
      <Field
        label="Daily rate, in pesos"
        name="dailyRate"
        type="number"
        inputMode="decimal"
        min={1}
        step={0.01}
        defaultValue={employee?.dailyRate}
        hint={employee ? 'A new rate starts today. Earlier days keep the old one.' : 'For 8 hours.'}
        required
      />
      <label className="check-line">
        <input
          type="checkbox"
          checked={ownHours}
          onChange={(event) => setOwnHours(event.target.checked)}
        />
        Own work hours, not the same as the business
      </label>
      {ownHours && (
        <div className="field-pair">
          <Field
            label="Time in"
            name="start"
            type="time"
            defaultValue={toTimeField(employee?.ownStartMinute)}
            required
          />
          <Field
            label="Time out"
            name="end"
            type="time"
            defaultValue={toTimeField(employee?.ownEndMinute)}
            required
          />
        </div>
      )}
      {employee ? (
        <label className="check-line">
          <input type="checkbox" name="isActive" defaultChecked={employee.isActive} />
          Still works here
        </label>
      ) : (
        <Field
          label="Password, to see duty hours"
          name="password"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          minLength={6}
          maxLength={72}
          hint="At least 6 letters or numbers. Give it to the employee."
          required
        />
      )}
      <ErrorMessage text={error} />
      <button type="submit" className="button wide" disabled={busy}>
        {busy ? 'Saving…' : employee ? 'Save' : 'Add employee'}
      </button>
    </form>
  );
}
