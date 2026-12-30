import { CheckCircle2, Flame, Gem, Sparkles, UtensilsCrossed } from 'lucide-react'

const PILLARS = [
  {
    index: '01',
    icon: Gem,
    title: 'Quality',
    description:
      'Carefully selected spices prepared to preserve natural colour, richness, and clean culinary character in every pack.',
  },
  {
    index: '02',
    icon: Sparkles,
    title: 'Authenticity',
    description:
      'True-to-tradition taste profiles tailored for classic Indian regional recipes as well as contemporary dishes.',
  },
  {
    index: '03',
    icon: Flame,
    title: 'Aroma',
    description:
      'Harmoniously balanced masalas that release inviting warmth and layered fragrance the moment they meet the pan.',
  },
  {
    index: '04',
    icon: UtensilsCrossed,
    title: 'Flavour',
    description:
      'Vibrant, full-bodied spice notes crafted to bring depth and character to curries, biryanis, snacks, and everyday meals.',
  },
  {
    index: '05',
    icon: CheckCircle2,
    title: 'Consistency',
    description:
      'Dependable grind, colour, and seasoning balance across every pack so kitchens can cook with confidence every day.',
  },
]

export function WhyChooseSection() {
  return (
    <section className="reveal-section relative z-10 py-24 lg:py-32">
      <div className="hairline-gold-rule mb-24" />

      <div className="mx-auto max-w-6xl px-4 sm:px-8 md:px-16 lg:px-24 xl:px-28 2xl:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#F0D99A]">
            The NK Promise
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-5xl">
            Why Choose NK Spices
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="group relative flex flex-col rounded-[2px] border border-[#D4AF37]/22 border-t-[#D4AF37]/55 bg-[#210D35]/48 p-5 xl:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F0D99A]/50 hover:bg-[#210D35]/78"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D4AF37]/30 bg-[#140820] text-[#F0D99A] transition-colors group-hover:border-[#F0D99A]/60">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-serif text-lg font-medium text-[#D4AF37]/65">
                    {pillar.index}
                  </span>
                </div>
                <h3 className="font-serif text-xl xl:text-2xl font-semibold text-[#FFF8EA]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FFF8EA]/74">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
