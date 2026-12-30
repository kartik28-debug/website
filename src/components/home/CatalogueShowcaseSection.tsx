import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Download } from 'lucide-react'

export function CatalogueShowcaseSection() {
  return (
    <section className="reveal-section relative z-10 overflow-hidden py-24 lg:py-32">
      <div className="hairline-gold-rule mb-24" />

      <div className="mx-auto max-w-6xl px-4 sm:px-8 md:px-16 lg:px-24 xl:px-28 2xl:px-16">
        <div className="luxury-surface relative overflow-hidden rounded-[2px] px-6 py-12 sm:px-12 lg:px-14 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#140820]/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#F0D99A]">
                <BookOpen className="h-3.5 w-3.5 text-[#D4AF37]" />
                Official Brand Lookbook
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#FFF8EA] sm:text-5xl">
                Explore Our Complete Masala Collection
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[#FFF8EA]/78">
                Step inside the official NK Spices Digital Catalogue. Flip through every page with
                magazine-grade clarity, zoom in on packaging details, or download the complete
                four-page reference PDF.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <Link
                  to="/catalogue"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gold-metallic bg-gold-metallic-hover px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-[#0C0414] shadow-[0_12px_28px_-14px_rgba(212,175,55,0.5)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  View Digital Catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="/catalog/nk-spices-catalogue.pdf"
                  download="NK-Spices-Official-Catalogue.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#140820]/70 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A] transition-all duration-300 hover:border-[#F0D99A] hover:bg-[#210D35]"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                to="/catalogue"
                className="group relative block overflow-hidden rounded-[2px] border border-[#D4AF37]/30 bg-[#140820] p-3 transition-all duration-500 hover:-translate-y-1 hover:border-[#F0D99A]/50"
              >
                <div className="grid grid-cols-2 gap-3">
                  <img
                    src="/images/products/sambhar-masala.png"
                    alt="Sambhar Masala in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-[2px] object-cover"
                  />
                  <img
                    src="/images/products/biryani-mixed-masala-powder.png"
                    alt="Biryani Mixed Masala Powder in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-[2px] object-cover"
                  />
                  <img
                    src="/images/products/garam-masala.png"
                    alt="Garam Masala in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-[2px] object-cover"
                  />
                  <img
                    src="/images/products/haldi-powder.png"
                    alt="Haldi Powder in NK Spices Catalogue"
                    loading="lazy"
                    className="aspect-square w-full rounded-[2px] object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#D4AF37]/15 px-1 pt-2.5 text-[11px] tracking-[0.18em] uppercase text-[#F0D99A]">
                  <span>4-Page Official PDF</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    Open &rarr;
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
