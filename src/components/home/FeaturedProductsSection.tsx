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
    <section className="reveal-section relative bg-[#1a0a2b] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#D4AF37]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F0D99A]">
              Curated Masala Collection
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-5xl">
              Featured Spice Blends
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/40 bg-[#210D35]/70 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A] transition-all hover:border-[#F0D99A] hover:bg-[#381653]"
          >
            View All 12 Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[460px] animate-pulse rounded-md border border-[#D4AF37]/15 bg-[#210D35]/50"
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
