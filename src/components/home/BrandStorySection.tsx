import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function BrandStorySection() {
  return (
    <section
      id="brand-story"
      className="reveal-section relative z-10 overflow-hidden py-24 lg:py-32"
    >
      <div className="hairline-gold-rule mb-24" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8 md:px-16 lg:px-24 xl:px-28 2xl:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6 lg:order-2">
            <div className="reveal-image relative overflow-hidden rounded-[2px] border border-[#D4AF37]/30 bg-[#0C0414]/90 p-2.5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]">
              <img
                src="/images/editorial/spice-heritage.png"
                alt="NK Spices Garam Masala, Sambhar Masala, and Biryani Mixed Masala Powder heritage collection"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-[#D4AF37]/20 px-2 pt-3 pb-1 text-[10px] font-medium tracking-[0.22em] uppercase text-[#F0D99A]/80">
                <span>Heritage Masalas</span>
                <span>Crafted With Care</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-1 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4AF37]/75" />
              <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#F0D99A]">
                Our Brand Story
              </p>
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#FFF8EA] sm:text-5xl">
              Crafted for Authentic{' '}
              <span className="text-gold-metallic">Indian Kitchens</span>
            </h2>

            {/* Thin Gold Diamond Separator */}
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rotate-45 border border-[#F0D99A]/85 bg-[#D4AF37]/30" />
              <span className="h-px w-20 bg-gradient-to-r from-[#D4AF37]/75 to-transparent" />
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#FFF8EA]/80">
              <p>
                NK Spices stands for one enduring promise —{' '}
                <span className="italic text-[#F0D99A]">Where Quality Matters</span>. Inspired by
                the vibrant traditions of Indian home cooking, every blend in our range is created
                to capture honest aroma, balanced warmth, and unmistakable culinary depth.
              </p>
              <p className="text-[#FFF8EA]/72">
                We focus on consistency and care across every pack, ensuring that familiar
                everyday dishes as well as festive recipes carry the rich, natural character of
                authentic spices. Whether simmering a comforting pot of sambhar, layering fragrant
                biryani, or adding a lively finish to chaat and snacks, NK Spices brings
                dependable flavour to every table.
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#210D35]/55 px-7 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A] transition-all duration-300 hover:border-[#F0D99A] hover:bg-[#210D35]"
              >
                Read More About NK Spices
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
