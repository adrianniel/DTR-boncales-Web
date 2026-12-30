export const REASONS = [
  ['BROWNOUT', 'Brownout'],
  ['NO_INTERNET', 'No internet'],
  ['FORGOT', 'Forgot'],
  ['OTHER', 'Other'],
] as const;

export type Reason = (typeof REASONS)[number][0];
