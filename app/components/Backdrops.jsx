export function Beach() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Beach scene">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="200" height="90" fill="#93c5fd" />
      <rect x="0" y="90" width="200" height="50" fill="url(#sea)" />
      <rect x="0" y="140" width="200" height="60" fill="#fbbf24" />
      <circle cx="36" cy="30" r="14" fill="#fde047" />
      <path d="M24 150 q20 -14 40 0" stroke="#92400e" strokeWidth="4" fill="none" />
    </svg>
  );
}

export function Mountains() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Mountain scene">
      <rect x="0" y="0" width="200" height="200" fill="#cffafe" />
      <path d="M20 150 L70 70 L120 150 Z" fill="#64748b" />
      <path d="M70 150 L120 60 L180 150 Z" fill="#475569" />
      <rect x="0" y="150" width="200" height="50" fill="#65a30d" />
      <circle cx="160" cy="36" r="12" fill="#fde68a" />
    </svg>
  );
}

export function City() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="City scene">
      <rect x="0" y="0" width="200" height="200" fill="#e5e7eb" />
      <rect x="10" y="90" width="40" height="80" fill="#4b5563" />
      <rect x="60" y="70" width="36" height="100" fill="#374151" />
      <rect x="102" y="110" width="28" height="60" fill="#6b7280" />
      <rect x="136" y="80" width="54" height="90" fill="#334155" />
      <rect x="0" y="170" width="200" height="30" fill="#9ca3af" />
      <circle cx="170" cy="36" r="10" fill="#f59e0b" />
    </svg>
  );
}
