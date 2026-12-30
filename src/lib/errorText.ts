export const errorText = (reason: unknown) =>
  reason instanceof Error ? reason.message : 'That did not work. Try again.';
