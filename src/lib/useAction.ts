import { useState } from 'react';
import { apiRequest } from '../services/apiClient';
import { errorText } from './errorText';

/** Sends one change to the server; keeps the button busy and the error text. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function send<T>(
    method: 'POST' | 'PATCH',
    path: string,
    body: object = {},
  ): Promise<{ ok: true; data: T } | { ok: false }> {
    setBusy(true);
    setError('');
    try {
      return { ok: true, data: await apiRequest<T>(path, { method, body: JSON.stringify(body) }) };
    } catch (reason) {
      setError(errorText(reason));
      return { ok: false };
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, setError, send };
}
