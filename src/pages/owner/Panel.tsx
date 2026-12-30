import { useEffect, useRef, type ReactNode } from 'react';

/**
 * The form beside a list. On a phone it is below the list, so opening it (`show`)
 * brings it into view; otherwise pressing Edit would look like nothing happened.
 */
export function Panel({ show, children }: { show: boolean; children: ReactNode }) {
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!show) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    panel.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }, [show]);
  return (
    <section ref={panel} className="panel">
      {children}
    </section>
  );
}
