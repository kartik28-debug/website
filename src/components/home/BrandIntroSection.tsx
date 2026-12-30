import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function BrandIntroSection() {
  return (
    <section className="reveal-section relative z-10 overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 md:px-16 lg:px-24 xl:px-28 2xl:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="reveal-image relative overflow-hidden rounded-[2px] border border-[#D4AF37]/30 bg-[#0C0414]/90 p-2.5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]">
              <img
                src="/images/editorial/heritage-spices.jpg"
                alt="Authentic Indian whole and ground spices in hammered brass bowls on royal purple silk"
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-[#D4AF37]/20 px-2 pt-3 pb-1 text-[10px] font-medium tracking-[0.22em] uppercase text-[#F0D99A]/80">
                <span>Authentic Indian Spices</span>
                <span>Where Quality Matters</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4AF37]/75" />
              <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#F0D99A]">
                The NK Spices Signature
              </p>
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#FFF8EA] sm:text-5xl">
              Tradition in Every Blend.{' '}
              <span className="mt-1 block text-gold-metallic">Excellence in Every Taste.</span>
            </h2>

            <div className="h-px w-20 bg-gradient-to-r from-[#D4AF37]/75 to-transparent" />

            <p className="text-base leading-relaxed text-[#FFF8EA]/80">
              Every Indian meal begins with the warmth of aroma rising from carefully balanced
              spices. At NK Spices, each blend and single-origin ground powder is prepared with
              attention to vibrant colour, lingering fragrance, and dependable taste in every
              spoonful.
            </p>
            <p className="text-base leading-relaxed text-[#FFF8EA]/72">
              From comforting everyday dals and rich traditional curries to lively street snacks
              and contemporary favourites, our twelve-product masala collection is thoughtfully
              crafted for modern kitchens that value timeless flavour.
            </p>

            <div className="pt-3">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 border-b border-[#D4AF37]/45 pb-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D99A] transition-colors hover:border-[#F0D99A] hover:text-[#FFF8EA]"
              >
                Explore Our Culinary Philosophy
                <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
