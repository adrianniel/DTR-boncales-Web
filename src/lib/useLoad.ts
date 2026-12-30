import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../services/apiClient';
import { errorText } from '../ui/Message';

type Loaded<T> = { path: string; data: T | null; error: string };

/**
 * Loads data when the page opens or the address changes. While a new address loads, the old
 * data is not shown under the new title.
 */
export function useLoad<T>(path: string) {
  const [state, setState] = useState<Loaded<T>>({ path: '', data: null, error: '' });

  const reload = useCallback(
    () =>
      apiRequest<T>(path).then(
        (data) => setState({ path, data, error: '' }),
        (reason: unknown) =>
          setState((old) => ({
            path,
            data: old.path === path ? old.data : null,
            error: errorText(reason),
          })),
      ),
    [path],
  );

  useEffect(() => {
    let current = true;
    apiRequest<T>(path).then(
      (data) => current && setState({ path, data, error: '' }),
      (reason: unknown) => current && setState({ path, data: null, error: errorText(reason) }),
    );
    return () => {
      current = false;
    };
  }, [path]);

  const fresh = state.path === path;
  return { data: fresh ? state.data : null, error: fresh ? state.error : '', reload };
}
