/** Sixty marks around a circle; every fifth is longer. Also used around the camera. */
export function Ticks({
  radius = 186,
  color = '#ffffff',
  minor = '#6fa3a7',
}: {
  radius?: number;
  color?: string;
  minor?: string;
}) {
  return Array.from({ length: 60 }, (_, index) => {
    const major = index % 5 === 0;
    return (
      <line
        key={index}
        x1="200"
        x2="200"
        y1={200 - radius}
        y2={200 - radius + (major ? 20 : 7)}
        stroke={major ? color : minor}
        strokeWidth={major ? 5 : 2.5}
        strokeLinecap="round"
        transform={`rotate(${index * 6} 200 200)`}
      />
    );
  });
}

/** The big clock with the real time. Decoration: the time is also written beside it. */
export function Clock({
  minute,
  className,
  face = '#0c5057',
}: {
  minute: number;
  className?: string;
  face?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className={`clock ${className ?? ''}`}>
      <circle cx="200" cy="200" r="200" fill={face} />
      <Ticks />
      <g stroke="#ffffff" strokeLinecap="round">
        <path d="M200 200V104" strokeWidth="15" transform={`rotate(${minute / 2} 200 200)`} />
        <path d="M200 200V52" strokeWidth="9" transform={`rotate(${(minute % 60) * 6} 200 200)`} />
      </g>
      <path className="clock-second" d="M200 240V36" stroke="#ff7a1f" strokeWidth="4" />
      <circle cx="200" cy="200" r="12" fill="#ff7a1f" />
    </svg>
  );
}
