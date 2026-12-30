/** A clock whose two hands form a check mark. `inverse` is for teal backgrounds. */
export function Mark({ size = 30, inverse = false }: { size?: number; inverse?: boolean }) {
  const [disc, lines] = inverse ? ['#ffffff', '#0c5057'] : ['#0c5057', '#ffffff'];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      style={{ flexShrink: 0 }}
      fill="none"
      strokeLinecap="round"
    >
      <circle cx="20" cy="20" r="20" fill={disc} />
      <path d="M20 3.4v2M36.6 20h-2M20 36.6v-2M3.4 20h2" stroke={lines} strokeWidth="2" />
      <path d="M12.4 17.6L18.8 24.4" stroke={lines} strokeWidth="4.4" />
      <path d="M18.8 24.4L28 12.6" stroke="#ff7a1f" strokeWidth="4.4" />
    </svg>
  );
}

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="logo">
      <Mark inverse={inverse} />
      DTR Boncales
    </span>
  );
}
