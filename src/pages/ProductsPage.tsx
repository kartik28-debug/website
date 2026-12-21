import { useEffect, useMemo, useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import type { Product } from '@/types'
import { api } from '@/lib/api'
import { PageMeta } from '@/components/layout/PageMeta'
import { ProductCard } from '@/components/products/ProductCard'

const CATEGORIES = [
  'All',
  'Traditional Blends',
  'Pure Ground Spices',
  'Continental & Snack Blends',
]

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    api
      .getProducts()
      .then((res) => {
        if (active) {
          setProducts(res.products)
          setError(null)
        }
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load products.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return products.filter((p) => {
      const catOk = selectedCategory === 'All' || p.category === selectedCategory
      const queryOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      return catOk && queryOk
    })
  }, [products, selectedCategory, searchTerm])

  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-24">
      <PageMeta
        title="Shop & Masala Collection | NK Spices"
        description="Shop NK Spices — Sambhar Masala, Biryani Mixed Masala Powder, Peri Peri Masala, Chowmein Masala, Pasta Masala, Haldi Powder, Mirch Powder, Chicken Masala, Meat Masala, Dhania Powder, Garam Masala, and Chaat Masala."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#D4AF37]/20 pb-10">
          <div className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/30 bg-[#210D35]/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#F0D99A]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Complete Collection
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#FFF8EA] sm:text-6xl">
            Our Masala Range
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FFF8EA]/75">
            Explore every blend and pure ground spice from the official NK Spices collection.
            Select your pack weight and add directly to your order.
          </p>

          {/* Filter & Search Bar */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                    selectedCategory === category
                      ? 'bg-gold-metallic text-[#140820] shadow-md'
                      : 'border border-[#D4AF37]/25 bg-[#210D35]/70 text-[#FFF8EA]/75 hover:border-[#F0D99A] hover:text-[#F0D99A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]/75" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search blends or spices..."
                aria-label="Search spices"
                className="w-full rounded-sm border border-[#D4AF37]/30 bg-[#210D35]/80 py-2.5 pl-10 pr-4 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/45 focus:border-[#F0D99A] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-[460px] animate-pulse rounded-md border border-[#D4AF37]/15 bg-[#210D35]/40"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-16 rounded-md border border-rose-500/35 bg-rose-950/30 p-8 text-center">
            <p className="text-rose-200">{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-16 rounded-md border border-[#D4AF37]/20 bg-[#210D35]/40 p-12 text-center">
            <p className="font-serif text-2xl text-[#FFF8EA]">No matching spices found</p>
            <p className="mt-2 text-sm text-[#FFF8EA]/65">
              Try selecting a different category or clearing your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                setSearchTerm('')
              }}
              className="mt-6 rounded-sm bg-gold-metallic px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#140820]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
