import { Flame, Gem, Sparkles, UtensilsCrossed } from 'lucide-react'

const PILLARS = [
  {
    icon: Gem,
    title: 'Quality Ingredients',
    description:
      'Carefully selected spices prepared to preserve natural colour, richness, and clean culinary character in every pack.',
  },
  {
    icon: Sparkles,
    title: 'Authentic Flavours',
    description:
      'True-to-tradition taste profiles tailored for classic Indian regional recipes as well as contemporary dishes.',
  },
  {
    icon: Flame,
    title: 'Aromatic Spice Blends',
    description:
      'Harmoniously balanced masalas that release inviting warmth and layered fragrance the moment they meet the pan.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Everyday Cooking Excellence',
    description:
      'Reliable consistency designed to elevate daily family meals, celebratory feasts, and quick snacks alike.',
  },
]

export function WhyChooseSection() {
  return (
    <section className="reveal-section relative bg-[#210D35] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
            The NK Promise
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-5xl">
            Why Choose NK Spices
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="luxury-surface group flex flex-col rounded-md p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#140820] text-[#F0D99A] transition-colors group-hover:border-[#F0D99A]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FFF8EA]/72">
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
