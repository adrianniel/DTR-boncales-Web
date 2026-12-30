import type { Duty } from '../../types/owner';

/** A forgotten time out, a shared phone or overtime that nobody decided yet. */
export const needsOwner = (duty: Duty, today: string) =>
  (duty.outMinute === null && duty.workDate < today) ||
  duty.sharedState === 'PENDING' ||
  duty.overtimeState === 'PENDING';
