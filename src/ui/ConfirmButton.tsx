import { useState } from 'react';
import { Icon, type IconName } from './Icon';

/** For actions that change a lot: the first press asks, the second does it. */
export function ConfirmButton({
  label,
  question,
  yes,
  icon,
  className = 'button plain',
  disabled,
  onConfirm,
}: {
  label: string;
  question: string;
  yes: string;
  icon?: IconName;
  className?: string;
  disabled?: boolean;
  onConfirm: () => void;
}) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button
        type="button"
        className={className}
        disabled={disabled}
        onClick={() => setAsking(true)}
      >
        {icon && <Icon name={icon} size={22} />}
        {label}
      </button>
    );
  }
  return (
    <div className="confirm" role="group" aria-label={question}>
      <p>{question}</p>
      <button
        type="button"
        className="button"
        autoFocus
        onClick={() => {
          setAsking(false);
          onConfirm();
        }}
      >
        {yes}
      </button>
      <button type="button" className="button plain" onClick={() => setAsking(false)}>
        Cancel
      </button>
    </div>
  );
}
