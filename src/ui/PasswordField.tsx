import { useState } from 'react';
import { Field } from './Field';

/** The password, with "Show password" so a typing mistake is easy to see. */
export function PasswordField() {
  const [shown, setShown] = useState(false);
  return (
    <div>
      <Field
        label="Password"
        name="password"
        type={shown ? 'text' : 'password'}
        autoComplete="current-password"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        maxLength={200}
        required
      />
      <label className="check-line">
        <input
          type="checkbox"
          checked={shown}
          onChange={(event) => setShown(event.target.checked)}
        />
        Show password
      </label>
    </div>
  );
}
