const PATHS = {
  ask: 'M4 5h16v11H9l-5 4z',
  pay: 'M3 7h18v11H3zM12 14.5a2 2 0 1 0 0-4a2 2 0 0 0 0 4z',
  settings: 'M4 7h9M18 7h2M4 17h2M11 17h9M15.5 4.8v4.4M8.5 14.8v4.4',
  more: 'M4 7h16M4 12h16M4 17h16',
  clock: 'M12 7v5l3.5 2M21 12a9 9 0 1 1-18 0a9 9 0 0 1 18 0z',
  hours: 'M5 20V11M12 20V4M19 20v-6',
  people:
    'M12.5 8a4 4 0 1 1-8 0a4 4 0 0 1 8 0zM2 20c.6-4 3-6 6.5-6s5.9 2 6.5 6M16 4.5a4 4 0 0 1 0 7M18.5 14.5c1.8.8 3 2.7 3.5 5.5',
  store: 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6',
  wifi: 'M2.5 9.5a14 14 0 0 1 19 0M6 13.5a9 9 0 0 1 12 0M9.5 17a4 4 0 0 1 5 0M12 20.5h.01',
  print: 'M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z',
  download: 'M12 4v11M7 10.5l5 5l5-5M5 20h14',
  in: 'M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5M4 12h11M11 7.5l4.5 4.5l-4.5 4.5',
  out: 'M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M9.5 12H20M16 7.5l4.5 4.5l-4.5 4.5',
  arrow: 'M12 4v15M5.5 12.5L12 19l6.5-6.5',
  plus: 'M12 5v14M5 12h14',
  back: 'M15 5l-7 7l7 7',
  next: 'M9 5l7 7l-7 7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  erase: 'M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
} as const;

export type IconName = keyof typeof PATHS;

/** A line icon. The words beside it carry the meaning, so it is hidden from screen readers. */
export function Icon({
  name,
  size = 24,
  color = 'currentColor',
  weight = 2.2,
}: {
  name: IconName;
  size?: number;
  color?: string;
  weight?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ flexShrink: 0 }}
      fill="none"
      stroke={color}
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
