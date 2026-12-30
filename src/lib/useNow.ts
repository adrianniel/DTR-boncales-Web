import { useEffect, useState } from 'react';
import { manilaNow } from './day';

/** The day and minute now, kept up to date while the page is open. */
export function useNow() {
  const [now, setNow] = useState(() => manilaNow());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(manilaNow()), 5_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}
