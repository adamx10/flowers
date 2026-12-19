export default function AdamFlower({ onClose }) {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30)
  const midPetals = Array.from({ length: 10 }, (_, i) => i * 36 + 18)
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5)
  const sparkles = [
    { x: 18, y: 20, d: '0.2s', s: 1 },
    { x: 82, y: 24, d: '0.9s', s: 0.85 },
    { x: 14, y: 66, d: '1.4s', s: 0.7 },
    { x: 86, y: 68, d: '0.5s', s: 0.95 },
    { x: 50, y: 10, d: '1.1s', s: 0.8 },
    { x: 30, y: 84, d: '1.7s', s: 0.75 },
    { x: 72, y: 82, d: '0.7s', s: 0.9 },
  ]

  return (
    <div
      className="adam-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Flower for eya_x10"
      onClick={onClose}
    >
      <div className="adam-stage" onClick={(e) => e.stopPropagation()}>
        <div className="adam-glow" aria-hidden="true" />

        {sparkles.map((sp, i) => (
          <span
            key={i}
            className="adam-sparkle"
            aria-hidden="true"
            style={{
              left: `${sp.x}%`,
              top: `${sp.y}%`,
              animationDelay: sp.d,
              '--s': sp.s,
            }}
          />
        ))}

        <svg className="adam-flower-svg" viewBox="-220 -220 440 440" aria-hidden="true">
          <defs>
            <radialGradient id="hg-outer-petal" cx="50%" cy="72%" r="75%">
              <stop offset="0%" stopColor="#9f1d4e" />
              <stop offset="52%" stopColor="#df5684" />
              <stop offset="100%" stopColor="#ffd1e1" />
            </radialGradient>
            <radialGradient id="hg-mid-petal" cx="50%" cy="78%" r="72%">
              <stop offset="0%" stopColor="#c9366a" />
              <stop offset="55%" stopColor="#f38ab0" />
              <stop offset="100%" stopColor="#ffe7f0" />
            </radialGradient>
            <radialGradient id="hg-inner-petal" cx="50%" cy="80%" r="72%">
              <stop offset="0%" stopColor="#f080a4" />
              <stop offset="60%" stopColor="#ffd2e0" />
              <stop offset="100%" stopColor="#fff8fa" />
            </radialGradient>
            <radialGradient id="hg-center-core" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#fff8d6" />
              <stop offset="48%" stopColor="#f9c85e" />
              <stop offset="88%" stopColor="#c87228" />
              <stop offset="100%" stopColor="#8a3f1f" />
            </radialGradient>
            <filter id="hg-petal-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#2b0718" floodOpacity="0.28" />
            </filter>
          </defs>

          <g className="adam-ring adam-ring-outer" filter="url(#hg-petal-shadow)">
            {outerPetals.map((deg) => (
              <path
                key={`o-${deg}`}
                d="M 0,0 C -42,-48 -62,-132 0,-192 C 62,-132 42,-48 0,0 Z"
                fill="url(#hg-outer-petal)"
                opacity="0.95"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>

          <g className="adam-ring adam-ring-mid" filter="url(#hg-petal-shadow)">
            {midPetals.map((deg) => (
              <path
                key={`m-${deg}`}
                d="M 0,0 C -36,-40 -52,-112 0,-158 C 52,-112 36,-40 0,0 Z"
                fill="url(#hg-mid-petal)"
                opacity="0.97"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>

          <g className="adam-ring adam-ring-inner" filter="url(#hg-petal-shadow)">
            {innerPetals.map((deg) => (
              <path
                key={`i-${deg}`}
                d="M 0,0 C -30,-34 -42,-88 0,-122 C 42,-88 30,-34 0,0 Z"
                fill="url(#hg-inner-petal)"
                opacity="0.98"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>

          <circle r="88" fill="url(#hg-center-core)" opacity="0.96" />
          <circle r="88" fill="none" stroke="rgba(255,244,200,0.65)" strokeWidth="2" />
        </svg>

        <span className="adam-name">eya_x10</span>

        <button type="button" className="pill adam-close" onClick={onClose}>
          Return to the garden
        </button>
      </div>
    </div>
  )
}
