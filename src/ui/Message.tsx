/** What went wrong and what to do. Read out at once by screen readers. */
export function ErrorMessage({ text }: { text: string }) {
  return text ? (
    <p className="error" role="alert">
      {text}
    </p>
  ) : null;
}

export const errorText = (reason: unknown) =>
  reason instanceof Error ? reason.message : 'That did not work. Try again.';
