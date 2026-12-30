/** One day of the employee's own hours. No money. */
export interface MyDuty {
  id: number;
  workDate: string;
  site: string;
  inMinute: number;
  outMinute: number | null;
  workedMinutes: number;
  waiting: boolean;
  paid: boolean;
}
