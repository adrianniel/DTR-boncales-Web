import { useState } from 'react';
import { rateText } from '../../lib/peso';
import { clockTime } from '../../lib/time';
import { useLoad } from '../../lib/useLoad';
import type { Employee } from '../../types/owner';
import { ErrorMessage } from '../../ui/Message';
import { EmployeeAccess } from './EmployeeAccess';
import { EmployeeForm } from './EmployeeForm';
import { PageHead } from './PageHead';

export function EmployeesPage() {
  const { data, error, reload } = useLoad<Employee[]>('/employees');
  const [editing, setEditing] = useState<number | null>(null);
  const [added, setAdded] = useState<Employee | null>(null);
  const chosen = data?.find((employee) => employee.id === editing) ?? null;

  return (
    <main className="owner-page">
      <PageHead
        title="Employees"
        sub="Give each person their ID number. They type it to time in and time out."
      />
      <ErrorMessage text={error} />
      <div className="with-panel">
        <div>
          {data?.length === 0 && <p>No employees yet. Add the first one here.</p>}
          {data?.map((employee) => (
            <div key={employee.id} className="row">
              <div className="row-name" style={{ flex: '1 1 200px' }}>
                <strong>{employee.name}</strong>
                <span className="muted">
                  {rateText(employee.dailyRate)} a day
                  {employee.ownStartMinute !== null &&
                    employee.ownEndMinute !== null &&
                    `, ${clockTime(employee.ownStartMinute)} to ${clockTime(employee.ownEndMinute)}`}
                  {!employee.isActive && ', no longer works here'}
                </span>
              </div>
              <span className="muted" style={{ flex: '1 1 200px' }}>
                ID number <strong className="id-number">{employee.idNumber}</strong>
              </span>
              <button
                type="button"
                className="button plain"
                aria-label={`Edit ${employee.name}`}
                onClick={() => {
                  setAdded(null);
                  setEditing(employee.id);
                }}
              >
                Edit
              </button>
            </div>
          ))}
        </div>
        <section className="panel" key={editing ?? 'new'}>
          <h2>{chosen ? chosen.name : 'Add an employee'}</h2>
          {added && (
            <p className="saved" role="status">
              {added.name} is added. ID number: {added.idNumber}
            </p>
          )}
          <EmployeeForm
            employee={chosen}
            onSaved={(employee) => {
              if (chosen) setEditing(null);
              else setAdded(employee);
              void reload();
            }}
          />
          {chosen && (
            <>
              <EmployeeAccess employee={chosen} onChanged={() => void reload()} />
              <button type="button" className="link-button" onClick={() => setEditing(null)}>
                Close
              </button>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
