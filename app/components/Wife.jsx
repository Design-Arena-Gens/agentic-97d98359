export default function Wife({ tone = 'bossy' }) {
  const color = tone === 'bossy' ? '#ef4444' : '#f59e0b';
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Wife giving instructions">
      <defs>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9e6ff" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      {/* Simple backdrop */}
      <rect x="0" y="0" width="200" height="200" fill="url(#sky2)" />
      <circle cx="36" cy="36" r="18" fill="#fde68a" />

      {/* Wife figure */}
      <circle cx="120" cy="78" r="16" fill="#fde2e2" />
      <rect x="108" y="94" width="24" height="30" rx="6" fill="#be185d" />
      <rect x="102" y="120" width="36" height="12" rx="5" fill="#9d174d" />
      <circle cx="115" cy="76" r="2" fill="#111827" />
      <circle cx="125" cy="76" r="2" fill="#111827" />
      <path d="M114 84 q6 4 12 0" stroke="#6b7280" strokeWidth="2" fill="none" />

      {/* Speech bubble */}
      <g className="bubble">
        <rect x="20" y="110" width="80" height="36" rx="10" fill={color} opacity="0.9" />
        <path d="M96 126 l12 6 -12 6 z" fill={color} opacity="0.9" />
        <text x="60" y="133" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">"Do it my way!"</text>
      </g>
    </svg>
  );
}
