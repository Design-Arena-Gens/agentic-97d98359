export default function OldMan({ mood = 'wise' }) {
  // Simple stylized old man SVG
  const mouthY = mood === 'speaking' ? 62 : 60;
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Old man in rocking chair">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#87CEEB" />
          <stop offset="100%" stopColor="#cfe8ff" />
        </linearGradient>
        <linearGradient id="porch" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b5a2b" />
          <stop offset="100%" stopColor="#6b4423" />
        </linearGradient>
      </defs>
      {/* Background sky and fields */}
      <rect x="0" y="0" width="200" height="120" fill="url(#sky)" />
      <rect x="0" y="120" width="200" height="20" fill="#6aa84f" />
      {/* Porch railing */}
      <rect x="0" y="100" width="200" height="6" fill="#6b4423" />
      <rect x="0" y="140" width="200" height="60" fill="url(#porch)" />

      {/* Rocking chair */}
      <path d="M60 150 q30 20 80 0" fill="none" stroke="#3a2b1a" strokeWidth="4" />
      <rect x="90" y="110" width="6" height="30" fill="#3a2b1a" />
      <rect x="120" y="110" width="6" height="30" fill="#3a2b1a" />
      <rect x="86" y="95" width="44" height="18" rx="4" fill="#5a4634" />

      {/* Old man body */}
      <circle cx="108" cy="70" r="16" fill="#f0e6da" />
      <circle cx="100" cy="66" r="2" fill="#222" />
      <circle cx="116" cy="66" r="2" fill="#222" />
      <path d={`M100 ${mouthY} q8 4 16 0`} stroke="#b45309" strokeWidth="2" fill="none" />
      <path d="M96 60 q12 -14 24 0" stroke="#cbd5e1" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="98" y="84" width="20" height="18" rx="4" fill="#1f2937" />
      <rect x="90" y="100" width="36" height="10" rx="3" fill="#374151" />
    </svg>
  );
}
