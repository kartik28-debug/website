import type { CSSProperties } from 'react'

const CARDINAL_EIGHT = [0, 45, 90, 135, 180, 225, 270, 315]
const SIXTEEN_PETALS = Array.from({ length: 16 }, (_, i) => i * 22.5)
const TWENTYFOUR_FACETS = Array.from({ length: 24 }, (_, i) => i * 15)

const GOLDEN_DUST: Array<{ top: string; left: string; size: number; delay: string; duration: string }> = [
  { top: '9%', left: '24%', size: 2, delay: '0s', duration: '6.8s' },
  { top: '14%', left: '78%', size: 2.5, delay: '1.2s', duration: '7.6s' },
  { top: '28%', left: '7%', size: 1.5, delay: '2.3s', duration: '6.4s' },
  { top: '39%', left: '92%', size: 2, delay: '0.6s', duration: '8.1s' },
  { top: '67%', left: '9%', size: 2, delay: '1.7s', duration: '7.2s' },
  { top: '76%', left: '89%', size: 2.5, delay: '0.3s', duration: '8.4s' },
  { top: '87%', left: '28%', size: 1.5, delay: '2.8s', duration: '6.9s' },
  { top: '89%', left: '70%', size: 2, delay: '1.1s', duration: '7.4s' },
  { top: '16%', left: '49%', size: 1.5, delay: '3.2s', duration: '7.9s' },
  { top: '54%', left: '4%', size: 1.5, delay: '2.1s', duration: '6.6s' },
]

export function OrnamentalEmblem() {
  return (
    <div
      className="relative mx-auto flex h-[240px] w-[240px] items-center justify-center select-none sm:h-[320px] sm:w-[320px] lg:h-[min(45vh,490px)] lg:w-[min(45vh,490px)] xl:h-[min(48.5vh,520px)] xl:w-[min(48.5vh,520px)]"
      aria-label="NK Spices Ornamental Brand Crest"
    >
      {/* Subtle Radial Warm Halo */}
      <div
        aria-hidden="true"
        className="nk-gold-sheen pointer-events-none absolute inset-4 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(56,22,83,0.22) 52%, transparent 74%)',
        }}
      />

      {/* Restrained Golden Dust Sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {GOLDEN_DUST.map((mote, index) => {
          const style: CSSProperties = {
            top: mote.top,
            left: mote.left,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }
          return (
            <span
              key={index}
              style={style}
              className="nk-dust-particle absolute rounded-full bg-[#F0D99A]"
            />
          )
        })}
      </div>

      {/* Layer 1: Outer Heritage Indian Mandala Crown (Slow Clockwise Rotation) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="nk-orbit-cw pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="nkCrownGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8F6512" />
            <stop offset="22%" stopColor="#F0D99A" />
            <stop offset="48%" stopColor="#D4AF37" />
            <stop offset="72%" stopColor="#FFF0C1" />
            <stop offset="100%" stopColor="#A67C1E" />
          </linearGradient>
          <linearGradient id="nkBevelGold" x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#FFF2C4" />
            <stop offset="35%" stopColor="#D4AF37" />
            <stop offset="70%" stopColor="#8F6512" />
            <stop offset="100%" stopColor="#F0D99A" />
          </linearGradient>
          <filter id="nkEmbossShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#07020c" floodOpacity="0.7" />
          </filter>
        </defs>

        <g filter="url(#nkEmbossShadow)">
          {/* 16 Scalloped Outer Acanthus Scroll Arches */}
          {SIXTEEN_PETALS.map((deg) => (
            <g key={`arch-${deg}`} transform={`rotate(${deg} 250 250)`}>
              <path
                d="M226 68 Q238 50 250 54 Q262 50 274 68"
                fill="none"
                stroke="url(#nkCrownGold)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M233 70 Q242 58 250 61 Q258 58 267 70"
                fill="none"
                stroke="#F0D99A"
                strokeWidth="1"
                strokeOpacity="0.7"
              />
              {/* Fine Curl Tips */}
              <circle cx="250" cy="49" r="2.2" fill="#F0D99A" />
            </g>
          ))}

          {/* 8 Symmetrical Heritage Lotus-Crown Finials (4 Cardinal + 4 Diagonal) */}
          {CARDINAL_EIGHT.map((deg) => {
            const isCardinal = deg % 90 === 0
            return (
              <g
                key={`finial-${deg}`}
                transform={`rotate(${deg} 250 250) ${isCardinal ? '' : 'scale(0.84)'}`}
                style={{ transformOrigin: '250px 250px' }}
              >
                {/* Central lotus spearhead */}
                <path
                  d="M250 10 C254 22, 259 32, 250 48 C241 32, 246 22, 250 10 Z"
                  fill="url(#nkCrownGold)"
                  stroke="#8F6512"
                  strokeWidth="0.9"
                />
                {/* Inner highlight vein */}
                <path
                  d="M250 16 L250 42"
                  stroke="#FFF4CC"
                  strokeWidth="1.1"
                  strokeOpacity="0.75"
                />
                {/* Left & Right Curling Paisley Scrolls */}
                <path
                  d="M246 42 C236 32, 224 38, 226 49 C228 57, 237 56, 239 50 C240 46, 235 45, 233 48"
                  fill="none"
                  stroke="url(#nkCrownGold)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M254 42 C264 32, 276 38, 274 49 C272 57, 263 56, 261 50 C260 46, 265 45, 267 48"
                  fill="none"
                  stroke="url(#nkCrownGold)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Secondary Leaf Flames */}
                <path
                  d="M241 51 C231 50, 222 57, 220 66 C228 65, 236 60, 244 57 Z"
                  fill="url(#nkBevelGold)"
                />
                <path
                  d="M259 51 C269 50, 278 57, 280 66 C272 65, 264 60, 256 57 Z"
                  fill="url(#nkBevelGold)"
                />
                {/* Diamond Clasp on Ring Rim */}
                <path
                  d="M250 63 L256 71 L250 79 L244 71 Z"
                  fill="#F0D99A"
                  stroke="#8F6512"
                  strokeWidth="1"
                />
              </g>
            )
          })}

          {/* Primary Bevelled Outer Metallic Gold Rim */}
          <circle
            cx="250"
            cy="250"
            r="178"
            fill="none"
            stroke="url(#nkBevelGold)"
            strokeWidth="7.5"
          />
          <circle
            cx="250"
            cy="250"
            r="182"
            fill="none"
            stroke="#FFF2C4"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
          <circle
            cx="250"
            cy="250"
            r="172"
            fill="none"
            stroke="#6B480A"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />
        </g>
      </svg>

      {/* Layer 2: Inner Engraved Geometric Mandala Band (Slow Counterclockwise Rotation) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="nk-orbit-ccw pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="nkInnerEngrave" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F0D99A" />
            <stop offset="38%" stopColor="#D4AF37" />
            <stop offset="72%" stopColor="#A67C1E" />
            <stop offset="100%" stopColor="#F0D99A" />
          </linearGradient>
        </defs>

        {/* Engraved Dark Plum Channel Ring */}
        <circle
          cx="250"
          cy="250"
          r="158"
          fill="none"
          stroke="#1A082A"
          strokeWidth="22"
          strokeOpacity="0.85"
        />

        {/* Double Filigree Border Around Engraved Frieze */}
        <circle
          cx="250"
          cy="250"
          r="168"
          fill="none"
          stroke="url(#nkInnerEngrave)"
          strokeWidth="2.2"
        />
        <circle
          cx="250"
          cy="250"
          r="147"
          fill="none"
          stroke="url(#nkInnerEngrave)"
          strokeWidth="2.2"
        />

        {/* 24 Symmetrical Engraved Indian Chevron / Lotus Lattice Motifs */}
        {TWENTYFOUR_FACETS.map((deg) => (
          <g key={`facet-${deg}`} transform={`rotate(${deg} 250 250)`}>
            <path
              d="M238 98 L250 86 L262 98 L250 101 Z"
              fill="none"
              stroke="url(#nkInnerEngrave)"
              strokeWidth="1.25"
              strokeOpacity="0.88"
            />
            <circle cx="250" cy="94" r="1.4" fill="#F0D99A" fillOpacity="0.82" />
            <line
              x1="250"
              y1="82"
              x2="250"
              y2="86"
              stroke="#D4AF37"
              strokeWidth="1"
              strokeOpacity="0.7"
            />
          </g>
        ))}

        {/* Fine Beaded Pearl Ring */}
        <circle
          cx="250"
          cy="250"
          r="140"
          fill="none"
          stroke="#F0D99A"
          strokeWidth="1.2"
          strokeDasharray="1.6 7.5"
          strokeOpacity="0.7"
        />
      </svg>

      {/* Layer 3: Stationary Specular Light-Catch Bezel */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="nkSpecularRing" x1="15%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#FFF5D1" stopOpacity="0.95" />
            <stop offset="22%" stopColor="#D4AF37" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#A67C1E" stopOpacity="0.22" />
            <stop offset="78%" stopColor="#D4AF37" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFF5D1" stopOpacity="0.92" />
          </linearGradient>
          <radialGradient id="nkFlareGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#F0D99A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="250"
          cy="250"
          r="134"
          fill="none"
          stroke="url(#nkSpecularRing)"
          strokeWidth="2.4"
        />

        {/* Subtle Top-Left & Bottom-Right Metallic Light Reflections matching Reference */}
        <circle cx="155" cy="155" r="26" fill="url(#nkFlareGlow)" />
        <circle cx="345" cy="345" r="24" fill="url(#nkFlareGlow)" />
      </svg>

      {/* Layer 4: Stationary Deep Purple Center & Original NK Spices Logo */}
      <div className="relative z-10 flex h-[52.5%] w-[52.5%] items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[radial-gradient(circle_at_38%_30%,rgba(42,14,66,0.94)_0%,rgba(20,8,32,0.98)_65%,#0C0414_100%)] shadow-[0_18px_42px_rgba(6,2,10,0.85),inset_0_0_28px_rgba(212,175,55,0.12)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(240,217,154,0.12) 0%, transparent 65%)',
          }}
        />
        <img
          src="/images/nk-logo.png"
          alt="NK Spices Authoritative Logo"
          className="relative z-10 h-auto w-[76%] max-w-[180px] object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)] sm:max-w-[215px]"
        />
      </div>
    </div>
  )
}
