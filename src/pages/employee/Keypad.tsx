import { useEffect } from 'react';
import { Icon } from '../../ui/Icon';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** Big number buttons. A real keyboard works too, for the computer. */
export function Keypad({
  onDigit,
  onErase,
}: {
  onDigit: (digit: string) => void;
  onErase: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (/^\d$/.test(event.key)) onDigit(event.key);
      if (event.key === 'Backspace') onErase();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDigit, onErase]);

  return (
    <div className="keypad">
      {DIGITS.map((digit) => (
        <button key={digit} type="button" onClick={() => onDigit(digit)}>
          {digit}
        </button>
      ))}
      <button type="button" className="zero" onClick={() => onDigit('0')}>
        0
      </button>
      <button type="button" className="erase" aria-label="Erase" onClick={onErase}>
        <Icon name="erase" size={28} />
      </button>
    </div>
  );
}
