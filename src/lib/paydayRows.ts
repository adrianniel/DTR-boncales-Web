import type { PaydayPerson } from '../types/owner';

/** The rows of the payday file for Excel, with the total at the bottom. */
export function paydayRows(people: PaydayPerson[]) {
  const hours = (minutes: number) => Number((minutes / 60).toFixed(2));
  const total = people.reduce((sum, person) => sum + Math.round(person.amount * 100), 0) / 100;
  return [
    ['Employee', 'Daily rate', 'Not paid since', 'Days', 'Hours', 'Overtime hours', 'To pay'],
    ...people.map((person) => [
      person.name,
      person.dailyRate,
      person.since,
      person.days,
      hours(person.minutes),
      hours(person.overtimeMinutes),
      person.amount,
    ]),
    ['Total', null, null, null, null, null, total],
  ];
}
