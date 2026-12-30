import type { Duty, Employee } from '../types/owner';
import { toTimeField } from './time';

/** The rows of the Excel file: one line for each time in and time out. */
export function dutyRows(duties: Duty[], employees: Employee[]) {
  const names = new Map(employees.map((employee) => [employee.id, employee.name]));
  return [
    ['Employee', 'Day', 'Business', 'Time in', 'Time out', 'Hours', 'Overtime hours', 'Note'],
    ...duties.map((duty) => [
      names.get(duty.accountId) ?? '',
      duty.workDate,
      duty.site,
      toTimeField(duty.inMinute),
      toTimeField(duty.outMinute),
      Number((duty.workedMinutes / 60).toFixed(2)),
      Number((duty.overtimeMinutes / 60).toFixed(2)),
      duty.note,
    ]),
  ];
}
