/** What the server answers after the 6th digit. Times are minutes from midnight. */
export type PunchResult =
  | {
      kind: 'TIMED_IN';
      name: string;
      site: string;
      minute: number;
      startMinute: number;
      lateMinutes: number;
      movedFrom: string | null;
      missedDay: string | null;
      sharedPhone: boolean;
      token: string;
    }
  | {
      kind: 'TIMED_OUT';
      name: string;
      site: string;
      inMinute: number;
      minute: number;
      lunchMinutes: number;
      workedMinutes: number;
      waitingMinutes: number;
      sharedPhone: boolean;
      token: string;
    }
  | { kind: 'ALREADY_IN'; name: string; site: string; inMinute: number }
  | { kind: 'NO_TIME_IN'; name: string };

export type Action = 'IN' | 'OUT';

/** Carried to the "Ask to fix my time" page, so nothing is typed twice. */
export type AskPrefill = { idNumber?: string; day?: string; from?: string };
