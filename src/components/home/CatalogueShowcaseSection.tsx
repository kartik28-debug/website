import { Link } from 'react-router-dom'
import { BookOpen, ArrowRight } from 'lucide-react'

export function CatalogueShowcaseSection() {
  return (
    <section className="reveal-section relative overflow-hidden bg-[#140820] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="luxury-surface relative overflow-hidden rounded-lg px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(212,175,55,0.65) 0%, transparent 70%)',
            }}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/30 bg-[#210D35]/80 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#F0D99A]">
                <BookOpen className="h-3.5 w-3.5 text-[#D4AF37]" />
                Interactive Brand Lookbook
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#FFF8EA] sm:text-5xl">
                Explore Our Complete Masala Collection
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[#FFF8EA]/75">
                Step inside the official NK Spices Digital Catalogue. Flip through every page with
                magazine-grade clarity, zoom in on packaging details, or download the complete
                four-page reference PDF.
              </p>

              <div className="pt-2">
                <Link
                  to="/catalogue"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-[#140820] shadow-lg transition-all"
                >
                  View Digital Catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                to="/catalogue"
                className="group relative block overflow-hidden rounded-md border border-[#D4AF37]/35 bg-[#210D35] p-3 transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div className="grid grid-cols-2 gap-3">
                  <img
                    src="/images/products/sambhar-masala.png"
                    alt="Sambhar Masala in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-sm object-cover"
                  />
                  <img
                    src="/images/products/biryani-mixed-masala-powder.png"
                    alt="Biryani Mixed Masala Powder in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-sm object-cover"
                  />
                  <img
                    src="/images/products/garam-masala.png"
                    alt="Garam Masala in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-sm object-cover"
                  />
                  <img
                    src="/images/products/haldi-powder.png"
                    alt="Haldi Powder in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-sm object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-xs tracking-[0.16em] uppercase text-[#F0D99A]">
                  <span>4-Page Official PDF</span>
                  <span className="transition-transform group-hover:translate-x-1">Open &rarr;</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
