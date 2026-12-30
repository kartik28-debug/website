function CornerScrollSvg({ idPrefix, flipY = false }: { idPrefix: string; flipY?: boolean }) {
  const gradId = `nkCornerGold-${idPrefix}`
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className={`h-24 w-24 lg:h-28 lg:w-28 xl:h-32 xl:w-32 ${flipY ? '-scale-y-100' : ''}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0D99A" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.54" />
          <stop offset="100%" stopColor="#A67C1E" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${gradId})`} strokeLinecap="round">
        <path d="M4 4 L96 4" strokeWidth="1.4" />
        <path d="M4 4 L4 96" strokeWidth="1.4" />
        <path d="M4 4 C28 4, 34 22, 16 28 C6 32, 4 18, 16 15" strokeWidth="1.5" />
        <path d="M30 10 C56 10, 64 28, 42 36 C28 40, 24 27, 36 24" strokeWidth="1.2" />
        <path d="M10 34 C24 44, 32 64, 15 78 C6 84, 4 70, 14 66" strokeWidth="1.2" />
        <path d="M62 4 C72 16, 84 18, 92 10" strokeWidth="1" />
        <path d="M4 62 C16 72, 18 84, 10 92" strokeWidth="1" />
        <circle cx="58" cy="10" r="1.6" fill="#F0D99A" fillOpacity="0.7" />
        <circle cx="10" cy="58" r="1.6" fill="#F0D99A" fillOpacity="0.7" />
      </g>
    </svg>
  )
}

function BotanicalSpraySvg({ idPrefix, variant = 'up' }: { idPrefix: string; variant?: 'up' | 'down' }) {
  const gradId = `nkBotanicalGold-${idPrefix}-${variant}`
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 220"
      className={`h-auto w-24 lg:w-28 xl:w-36 2xl:w-44 ${variant === 'down' ? '-scale-y-100' : ''}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0D99A" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#D4AF37" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#A67C1E" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${gradId})`} strokeLinecap="round" strokeLinejoin="round">
        {/* Main Stems */}
        <path d="M2 190 C28 156, 60 120, 108 72" strokeWidth="1.2" />
        <path d="M26 164 C52 160, 82 146, 114 128" strokeWidth="0.95" />

        {/* Veined Botanical Leaves */}
        <path d="M24 160 C14 134, 30 106, 54 96 C54 122, 42 146, 24 160 Z" strokeWidth="1" />
        <path d="M24 160 C35 138, 45 118, 54 96" strokeWidth="0.65" strokeOpacity="0.65" />
        <path d="M34 140 L45 134 M39 126 L50 120" strokeWidth="0.5" strokeOpacity="0.55" />

        <path d="M52 126 C52 98, 74 72, 100 66 C94 94, 76 116, 52 126 Z" strokeWidth="1" />
        <path d="M52 126 C70 106, 86 86, 100 66" strokeWidth="0.65" strokeOpacity="0.65" />

        <path d="M78 100 C86 76, 110 56, 134 52 C124 78, 104 96, 78 100 Z" strokeWidth="1" />
        <path d="M78 100 C100 84, 118 68, 134 52" strokeWidth="0.65" strokeOpacity="0.65" />

        <path d="M56 144 C78 152, 106 144, 126 124 C102 120, 76 128, 56 144 Z" strokeWidth="0.95" />
        <path d="M56 144 C82 138, 104 132, 126 124" strokeWidth="0.6" strokeOpacity="0.6" />

        <path d="M22 178 C42 192, 72 192, 92 176 C70 164, 44 164, 22 178 Z" strokeWidth="0.95" />
        <path d="M22 178 C48 178, 70 178, 92 176" strokeWidth="0.6" strokeOpacity="0.6" />

        {/* Subtle Blossom & Tendril Buds */}
        <circle cx="114" cy="68" r="2" fill="#F0D99A" fillOpacity="0.55" stroke="none" />
        <circle cx="130" cy="120" r="1.7" fill="#D4AF37" fillOpacity="0.5" stroke="none" />
        <path d="M12 196 C4 206, 14 214, 22 206" strokeWidth="0.9" />
      </g>
    </svg>
  )
}

function MedallionAccentSvg() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 64" className="h-14 w-10 opacity-70">
      <g fill="none" stroke="#D4AF37" strokeOpacity="0.55">
        <path d="M24 6 L34 32 L24 58 L14 32 Z" strokeWidth="1.1" fill="#140820" fillOpacity="0.8" />
        <path d="M24 16 L29 32 L24 48 L19 32 Z" strokeWidth="0.8" fill="#D4AF37" fillOpacity="0.22" />
        <circle cx="24" cy="32" r="2.2" fill="#F0D99A" fillOpacity="0.7" stroke="none" />
      </g>
    </svg>
  )
}

function SideRail({ mirror = false }: { mirror?: boolean }) {
  const sideKey = mirror ? 'right' : 'left'
  return (
    <div
      aria-hidden="true"
      className={`side-ornament-mask pointer-events-none fixed bottom-0 top-[74px] z-[5] hidden md:block md:w-14 lg:w-20 xl:w-32 2xl:w-44 ${
        mirror ? 'right-0 -scale-x-100' : 'left-0'
      }`}
    >
      {/* Crisp 1px Vertical Gold Framing Lines */}
      <div
        className="absolute bottom-4 left-3.5 top-4 w-px lg:left-5"
        style={{
          background:
            'linear-gradient(to bottom, rgba(212,175,55,0.45), rgba(240,217,154,0.28) 50%, rgba(212,175,55,0.45))',
        }}
      />
      <div
        className="absolute bottom-8 left-5 top-8 hidden w-px lg:block lg:left-7"
        style={{
          background:
            'linear-gradient(to bottom, transparent, rgba(212,175,55,0.18) 20%, rgba(212,175,55,0.18) 80%, transparent)',
        }}
      />

      {/* Top Corner Scroll Flourish */}
      <div className="absolute left-3 top-2.5 lg:left-4">
        <CornerScrollSvg idPrefix={`${sideKey}-top`} />
      </div>

      {/* Upper-Mid Botanical Spice Leaf Spray */}
      <div className="nk-gold-sheen absolute left-3 top-[22%] opacity-65 lg:left-4">
        <BotanicalSpraySvg idPrefix={sideKey} variant="up" />
      </div>

      {/* Mid-Viewport Heritage Diamond Medallion */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 lg:left-0.5">
        <MedallionAccentSvg />
      </div>

      {/* Lower-Mid Symmetrical Botanical Spray */}
      <div className="nk-gold-sheen absolute bottom-[16%] left-3 opacity-60 lg:left-4">
        <BotanicalSpraySvg idPrefix={sideKey} variant="down" />
      </div>

      {/* Bottom Corner Scroll Flourish */}
      <div className="absolute bottom-2.5 left-3 lg:left-4">
        <CornerScrollSvg idPrefix={`${sideKey}-bottom`} flipY />
      </div>
    </div>
  )
}

export function SideOrnamentalFrame() {
  return (
    <>
      <SideRail />
      <SideRail mirror />
    </>
  )
}
