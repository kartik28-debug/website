import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/types'
import { ProductCard } from '@/components/products/ProductCard'

interface FeaturedProductsSectionProps {
  products: Product[]
  loading: boolean
}

export function FeaturedProductsSection({ products, loading }: FeaturedProductsSectionProps) {
  return (
    <section className="reveal-section relative z-10 py-24 lg:py-32">
      <div className="hairline-gold-rule mb-24" />

      <div className="mx-auto max-w-6xl px-4 sm:px-8 md:px-16 lg:px-24 xl:px-28 2xl:px-16">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#D4AF37]/20 pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4AF37]/75" />
              <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#F0D99A]">
                Curated Masala Collection
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-5xl">
              Featured Spice Blends
            </h2>
          </div>

          <Link
            to="/products"
            className="group inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#210D35]/65 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A] transition-all duration-300 hover:border-[#F0D99A] hover:bg-[#210D35]"
          >
            View All 12 Products
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[460px] animate-pulse rounded-[2px] border border-[#D4AF37]/15 bg-[#210D35]/40"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
