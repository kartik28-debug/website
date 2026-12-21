import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function BrandIntroSection() {
  return (
    <section className="reveal-section relative overflow-hidden bg-[#140820] py-20 lg:py-28">
      <div className="hairline-gold-rule mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-md border border-[#D4AF37]/25 bg-[#210D35] shadow-2xl">
              <img
                src="/images/editorial/spice-heritage.png"
                alt="NK Spices signature masala collection in royal studio presentation"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#F0D99A]/15" />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
              The NK Spices Signature
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#FFF8EA] sm:text-5xl">
              Tradition in Every Blend. <br />
              <span className="text-gold-metallic">Excellence in Every Taste.</span>
            </h2>
            <p className="text-base leading-relaxed text-[#FFF8EA]/78">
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

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D99A] transition-colors hover:text-[#FFF8EA]"
              >
                Explore Our Culinary Philosophy
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
