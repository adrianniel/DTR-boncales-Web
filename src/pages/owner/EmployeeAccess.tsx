import { useState, type FormEvent } from 'react';
import { useAction } from '../../lib/useAction';
import type { Employee } from '../../types/owner';
import { ConfirmButton } from '../../ui/ConfirmButton';
import { Field } from '../../ui/Field';
import { ErrorMessage } from '../../ui/Message';

/** For a forgotten password, or an ID number that others know. */
export function EmployeeAccess({
  employee,
  onChanged,
}: {
  employee: Employee;
  onChanged: () => void;
}) {
  const { busy, error, send } = useAction();
  const [saved, setSaved] = useState('');

  async function newPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    const password = new FormData(target).get('password');
    if ((await send('POST', `/employees/${employee.id}/password`, { password })).ok) {
      target.reset();
      setSaved('The new password is saved.');
    }
  }

  return (
    <div className="form">
      <form className="form" onSubmit={newPassword}>
        <Field
          label="New password"
          name="password"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          minLength={6}
          maxLength={72}
          required
        />
        <button type="submit" className="button plain" disabled={busy}>
          Save new password
        </button>
      </form>
      <ConfirmButton
        label="Make a new ID number"
        question={`${employee.idNumber} will stop working. Make a new one?`}
        yes="Yes, make a new one"
        disabled={busy}
        onConfirm={async () => {
          const changed = await send<Employee>('POST', `/employees/${employee.id}/id-number`);
          if (changed.ok) {
            setSaved(`The new ID number is ${changed.data.idNumber}.`);
            onChanged();
          }
        }}
      />
      <ErrorMessage text={error} />
      {saved && (
        <p className="saved" role="status">
          {saved}
        </p>
      )}
    </div>
  );
}
