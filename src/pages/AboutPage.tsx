import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Flame, Gem, Sparkles, UtensilsCrossed } from 'lucide-react'
import { PageMeta } from '@/components/layout/PageMeta'

const VALUES = [
  {
    icon: Gem,
    title: 'Focused on Quality',
    body: 'True to our motto — Where Quality Matters — each spice blend is prepared with care to uphold vibrant natural appearance, clean aroma, and dependable flavour.',
  },
  {
    icon: Sparkles,
    title: 'Rooted in Authentic Indian Taste',
    body: 'Our recipes take inspiration from classic Indian culinary traditions, balancing warm whole-spice notes with bold, satisfying character.',
  },
  {
    icon: Flame,
    title: 'Aromatic Consistency',
    body: 'Consistent grinding and harmonious blending ensure every pack brings familiar richness whether preparing daily family meals or festive dishes.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Versatile Everyday Collection',
    body: 'From foundational haldi, mirch, and dhania powders to signature blends like sambhar, biryani, garam, and chaat masala, NK Spices completes the pantry.',
  },
]

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-24">
      <PageMeta
        title="About Us | NK Spices — Where Quality Matters"
        description="Discover NK Spices — an Indian spice and masala brand dedicated to authentic flavours, aromatic blends, and everyday culinary excellence."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <div className="grid grid-cols-1 items-center gap-12 border-b border-[#D4AF37]/20 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
              About NK Spices
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#FFF8EA] sm:text-6xl">
              Where Quality <span className="text-gold-metallic">Matters.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#FFF8EA]/80 sm:text-lg">
              NK Spices is an Indian spice and masala brand built around a simple culinary
              belief: memorable food starts with authentic, aromatic spices prepared with
              consistency and care.
            </p>
            <p className="text-base leading-relaxed text-[#FFF8EA]/72">
              Every kitchen carries its own rhythm — from morning preparations and comforting
              everyday curries to lively evening snacks and celebratory feasts. Our twelve-product
              masala collection is thoughtfully crafted to bring rich, reliable Indian flavour to
              every dish.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-6 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#140820]"
              >
                Explore Our Spices
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/catalogue"
                className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/40 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A] hover:border-[#F0D99A] hover:bg-[#381653]/60"
              >
                <BookOpen className="h-4 w-4" />
                Digital Catalogue
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="luxury-surface overflow-hidden rounded-lg p-3">
              <img
                src="/images/editorial/spice-heritage.png"
                alt="NK Spices packaging collection"
                className="h-auto w-full rounded-sm object-cover"
              />
            </div>
          </div>
        </div>

        {/* Brand Philosophy Grid */}
        <section className="py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
              Our Culinary Standards
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-5xl">
              Tradition in Every Blend
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VALUES.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="luxury-surface rounded-md p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#140820] text-[#F0D99A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FFF8EA]/75">{item.body}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Range Overview */}
        <section className="luxury-surface rounded-lg p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F0D99A]">
                Twelve Essential Packs
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-4xl">
                Designed for Every Kitchen &amp; Retail Partner
              </h2>
              <p className="text-sm leading-relaxed text-[#FFF8EA]/75 sm:text-base">
                Our range spans everyday single spices (Haldi Powder, Mirch Powder, Dhania Powder),
                celebrated Indian blends (Sambhar Masala, Biryani Mixed Masala Powder, Chicken
                Masala, Meat Masala, Garam Masala), and popular snack seasonings (Peri Peri
                Masala, Chowmein Masala, Pasta Masala, Chaat Masala).
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/become-a-partner"
                className="inline-flex items-center gap-2 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#140820]"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
