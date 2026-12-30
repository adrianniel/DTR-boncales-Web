import { hoursText } from '../../lib/time';

const point = (minute: number, radius = 176) => {
  const angle = (minute / 720) * 2 * Math.PI;
  return [200 + radius * Math.sin(angle), 200 - radius * Math.cos(angle)];
};

/** The part of the clock from the time in to the time out, with the hours in the middle. */
export function HoursRing({ from, to, worked }: { from: number; to: number; worked: number }) {
  // A full turn of 12 hours or more cannot be drawn as an arc.
  const end = Math.min(to, from + 719);
  const [x0, y0] = point(from);
  const [x1, y1] = point(end);
  return (
    <div className="hours-ring">
      <svg aria-hidden="true" viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="176" stroke="var(--track)" strokeWidth="30" />
        <path
          className="draw-ring"
          pathLength={1}
          d={`M${x0} ${y0}A176 176 0 ${end - from > 360 ? 1 : 0} 1 ${x1} ${y1}`}
          stroke="var(--teal)"
          strokeWidth="30"
        />
        <g className="rise" style={{ animationDelay: '0.7s' }}>
          <circle cx={x1} cy={y1} r="36" fill="var(--orange)" stroke="#fff" strokeWidth="8" />
          <path
            d={`M${x1 - 15} ${y1 + 1}l11 11l20-22`}
            stroke="var(--ink)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <div>
        <strong>{hoursText(worked)}</strong>
        <span className="muted">worked today</span>
      </div>
    </div>
  );
}
