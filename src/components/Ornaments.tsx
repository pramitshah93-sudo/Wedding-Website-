/** Fine stationery details. All original line art, drawn in champagne gold. */

export function GoldRule({ className = "", light = false }: { className?: string; light?: boolean }) {
  const c = light ? "#d9bf8f" : "#AC8952";
  return (
    <svg viewBox="0 0 240 14" className={`mx-auto h-3.5 w-48 ${className}`} aria-hidden="true">
      <line x1="0" y1="7" x2="100" y2="7" stroke={c} strokeWidth="0.75" />
      <line x1="140" y1="7" x2="240" y2="7" stroke={c} strokeWidth="0.75" />
      {/* lotus bud */}
      <path d="M120 1.5c3 2.5 4.2 4.4 4.2 6.2 0 2.2-1.9 3.8-4.2 3.8s-4.2-1.6-4.2-3.8c0-1.8 1.2-3.7 4.2-6.2z" fill="none" stroke={c} strokeWidth="0.8" />
      <path d="M111 8.5c2.4-.2 4.2.4 5.4 1.8M129 8.5c-2.4-.2-4.2.4-5.4 1.8" fill="none" stroke={c} strokeWidth="0.8" />
      <circle cx="104" cy="7" r="1.1" fill={c} />
      <circle cx="136" cy="7" r="1.1" fill={c} />
    </svg>
  );
}

/** A slim Patola-inspired band of interlocking diamonds. */
export function PatolaBand({ className = "", light = false }: { className?: string; light?: boolean }) {
  const c = light ? "rgba(217,191,143,.55)" : "rgba(172,137,82,.55)";
  return (
    <svg className={`h-3 w-full ${className}`} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={light ? "patola-l" : "patola"} width="24" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 6 6 0l6 6-6 6zM12 6l6-6 6 6-6 6z" fill="none" stroke={c} strokeWidth="0.7" />
          <circle cx="6" cy="6" r="1" fill={c} />
          <circle cx="18" cy="6" r="0.7" fill={c} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${light ? "patola-l" : "patola"})`} />
    </svg>
  );
}

/** A single mehendi-inspired botanical sprig. */
export function Sprig({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <g fill="none" stroke="#AC8952" strokeWidth="0.8" strokeLinecap="round">
        <path d="M4 50C30 44 60 34 112 10" />
        <path d="M30 43c-2-7 1-13 7-16-1 7-3 12-7 16zM30 43c6 1 12-1 16-6-7-1-12 1-16 6z" />
        <path d="M58 33c-2-7 1-13 7-16-1 7-3 12-7 16zM58 33c6 1 12-1 16-6-7-1-12 1-16 6z" />
        <path d="M86 21c-1-6 2-11 7-13-1 6-3 10-7 13zM86 21c5 1 10-1 13-5-6-1-10 1-13 5z" />
        <circle cx="112" cy="10" r="1.6" />
      </g>
    </svg>
  );
}

/** Lotus — used once or twice, never as wallpaper. */
export function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 44" className={className} aria-hidden="true">
      <g fill="none" stroke="#AC8952" strokeWidth="0.9" strokeLinejoin="round">
        <path d="M40 4c7 7 10 14 10 21 0 8-4.5 13-10 13s-10-5-10-13c0-7 3-14 10-21z" />
        <path d="M30 27c-7-6-15-7-22-5 2 9 9 16 22 16M50 27c7-6 15-7 22-5-2 9-9 16-22 16" />
        <path d="M22 38c-6 0-12-2-18-6M58 38c6 0 12-2 18-6" />
        <path d="M6 41h68" strokeWidth="0.7" />
      </g>
    </svg>
  );
}
