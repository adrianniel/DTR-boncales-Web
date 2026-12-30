import { Ticks } from '../../ui/Clock';

/** The clock face that draws itself, then the check mark. */
export function Badge() {
  return (
    <svg className="badge" role="img" aria-label="Recorded" viewBox="0 0 400 400" fill="none">
      <Ticks radius={196} />
      <circle
        className="draw-ring"
        pathLength={1}
        cx="200"
        cy="200"
        r="150"
        stroke="#ffffff"
        strokeWidth="18"
        transform="rotate(-90 200 200)"
      />
      <path
        className="draw-check"
        pathLength={1}
        d="M132 206L180 254L272 156"
        stroke="#ff7a1f"
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
