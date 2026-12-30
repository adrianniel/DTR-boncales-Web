/** Shapes of the owner's pages, as the server sends them. Times are minutes from midnight. */

export type Decision = 'NONE' | 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface Duty {
  id: number;
  accountId: number;
  siteId: number;
  site: string;
  workDate: string;
  inMinute: number;
  outMinute: number | null;
  scanIn: string | null;
  scanOut: string | null;
  endMinute: number;
  lateMinutes: number;
  lunchMinutes: number;
  workedMinutes: number;
  overtimeMinutes: number;
  extraMinutes: number;
  overtimeState: Decision;
  sharedState: Decision;
  sharedWith: string | null;
  note: string | null;
}

export interface DutyChange {
  id: number;
  dutyId: number;
  oldInMinute: number | null;
  oldOutMinute: number | null;
  newInMinute: number;
  newOutMinute: number | null;
  reason: string;
  changedAt: string;
}

export interface OnDuty {
  dutyId: number;
  accountId: number;
  name: string;
  inMinute: number;
  lateMinutes: number;
  sharedPhone: boolean;
}

export interface Board {
  date: string;
  minute: number;
  asked: number;
  found: number;
  sites: {
    id: number;
    name: string;
    wifiSet: boolean;
    manyRefused: number;
    people: OnDuty[];
  }[];
}

export interface AskedRequest {
  id: number;
  accountId: number;
  name: string;
  siteId: number | null;
  workDate: string;
  inMinute: number | null;
  outMinute: number | null;
  reason: string;
  details: string | null;
  duty: Duty | null;
}

export interface Requests {
  asked: AskedRequest[];
  found: (Duty & { name: string })[];
}

export interface Employee {
  id: number;
  name: string;
  idNumber: string;
  dailyRate: number;
  ownStartMinute: number | null;
  ownEndMinute: number | null;
  isActive: boolean;
}

export interface Site {
  id: number;
  name: string;
  qrCode: string;
  startMinute: number;
  endMinute: number;
  countEarly: boolean;
  countOvertime: boolean;
  lunchMinutes: number;
  lateAfterMinutes: number;
  overtimePercent: number;
  wifiSet: boolean;
  isActive: boolean;
}

export interface PaydayPerson {
  id: number;
  name: string;
  dailyRate: number;
  isActive: boolean;
  paidUpTo: string | null;
  toCheck: number;
  since: string | null;
  days: number;
  minutes: number;
  overtimeMinutes: number;
  amount: number;
}

export interface DueDuty {
  dutyId: number;
  workDate: string;
  site: string;
  inMinute: number;
  outMinute: number;
  minutes: number;
  overtimeMinutes: number;
  amount: number;
  difference: boolean;
}

export interface Payment {
  id: number;
  paidFrom: string;
  paidUpTo: string;
  paidOn: string;
  minutes: number;
  amount: number;
}

export interface OnePayday {
  person: PaydayPerson | null;
  duties: DueDuty[];
  payments: Payment[];
}
