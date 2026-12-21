import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Box, Check, Image as ImageIcon, Minus, Plus, ShoppingBag } from 'lucide-react'
import type { Product } from '@/types'
import { api } from '@/lib/api'
import { formatInr } from '@/lib/format'
import { useCart } from '@/context/CartContext'
import { PageMeta } from '@/components/layout/PageMeta'
import { ProductCard } from '@/components/products/ProductCard'

const Product3DBoxCanvas = lazy(() =>
  import('@/components/three/Product3DBoxCanvas').then((m) => ({
    default: m.Product3DBoxCanvas,
  }))
)

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { addItem } = useCart()

  const [product, setProduct] = useState<Product | null>(null)
  const [related, setRelated] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedVariantId, setSelectedVariantId] = useState<number>(0)
  const [quantity, setQuantity] = useState(1)
  const [viewMode, setViewMode] = useState<'studio' | '3d'>('studio')
  const [addedFeedback, setAddedFeedback] = useState(false)

  useEffect(() => {
    if (!slug) return
    let active = true
    setLoading(true)
    setQuantity(1)
    setViewMode('studio')

    Promise.all([api.getProductBySlug(slug), api.getProducts()])
      .then(([detailRes, allRes]) => {
        if (!active) return
        const prod = detailRes.product
        setProduct(prod)
        const def = prod.variants.find((v) => v.is_default) || prod.variants[0]
        setSelectedVariantId(def?.id ?? 0)
        setRelated(allRes.products.filter((p) => p.slug !== prod.slug).slice(0, 3))
        setError(null)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Product not found.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#140820] pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="aspect-square animate-pulse rounded-lg border border-[#D4AF37]/20 bg-[#210D35]/60" />
            <div className="space-y-6">
              <div className="h-8 w-44 animate-pulse rounded bg-[#210D35]" />
              <div className="h-14 w-3/4 animate-pulse rounded bg-[#210D35]" />
              <div className="h-28 w-full animate-pulse rounded bg-[#210D35]" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#140820] pt-32 pb-24">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h1 className="font-serif text-4xl text-[#FFF8EA]">Product Unavailable</h1>
          <p className="mt-3 text-sm text-[#FFF8EA]/70">{error || 'This spice could not be found.'}</p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-sm bg-gold-metallic px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#140820]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0]

  const handleAddToCart = () => {
    if (!activeVariant || !activeVariant.in_stock) return
    addItem(product, activeVariant, quantity)
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1400)
  }

  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-24">
      <PageMeta
        title={`${product.name} | NK Spices`}
        description={product.description}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A]/85 transition-colors hover:text-[#F0D99A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Masala Range
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Studio Mockup & Interactive 3D Switcher */}
          <div className="lg:col-span-6 space-y-4">
            <div className="luxury-surface relative aspect-square overflow-hidden rounded-lg">
              {viewMode === 'studio' ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-[#F0D99A]">
                      Loading 3D Packaging...
                    </div>
                  }
                >
                  <Product3DBoxCanvas
                    productName={product.name}
                    weightLabel={activeVariant?.weight_label || '100g'}
                    accentColor={product.accent_color || '#B8281E'}
                    imageUrl={product.image_url}
                    className="h-full w-full"
                  />
                </Suspense>
              )}

              <div className="absolute left-4 top-4 rounded-sm border border-[#D4AF37]/35 bg-[#140820]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F0D99A] backdrop-blur-sm">
                {product.category}
              </div>
            </div>

            {/* Mode Switch */}
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex rounded border border-[#D4AF37]/30 bg-[#210D35] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('studio')}
                  className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    viewMode === 'studio'
                      ? 'bg-gold-metallic text-[#140820]'
                      : 'text-[#FFF8EA]/75 hover:text-[#F0D99A]'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Studio Packaging
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    viewMode === '3d'
                      ? 'bg-gold-metallic text-[#140820]'
                      : 'text-[#FFF8EA]/75 hover:text-[#F0D99A]'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  Interactive 3D
                </button>
              </div>
              <p className="text-[11px] text-[#FFF8EA]/55">
                Website packaging mockup representation
              </p>
            </div>
          </div>

          {/* Right: Details & Variant Selector */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F0D99A]">
                NK Spices Official Range
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#FFF8EA] sm:text-5xl">
                {product.name}
              </h1>
            </div>

            {activeVariant && (
              <div className="flex items-baseline gap-4 border-y border-[#D4AF37]/20 py-4">
                <span className="font-serif text-4xl font-semibold text-[#F0D99A] tabular-nums">
                  {formatInr(activeVariant.price_inr)}
                </span>
                <span className="text-xs tracking-[0.18em] uppercase text-[#FFF8EA]/70">
                  Pack Size: {activeVariant.weight_label}
                </span>
              </div>
            )}

            <p className="text-base leading-relaxed text-[#FFF8EA]/82">
              {product.description}
            </p>

            {product.culinary_note && (
              <div className="rounded-md border border-[#D4AF37]/20 bg-[#210D35]/60 p-4">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F0D99A]">
                  Culinary Use
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#FFF8EA]/75">
                  {product.culinary_note}
                </p>
              </div>
            )}

            {/* Dynamic Weight Variants */}
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A]">
                Select Weight
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const selected = activeVariant?.id === variant.id
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex flex-col items-start rounded-sm border px-4 py-2.5 text-left transition-all ${
                        selected
                          ? 'border-[#F0D99A] bg-[#381653] text-[#FFF8EA] shadow-md'
                          : 'border-[#D4AF37]/25 bg-[#210D35]/60 text-[#FFF8EA]/75 hover:border-[#D4AF37]/60'
                      }`}
                    >
                      <span className="text-sm font-semibold">{variant.weight_label}</span>
                      <span className="text-xs text-[#F0D99A] tabular-nums">
                        {formatInr(variant.price_inr)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="inline-flex items-center rounded-sm border border-[#D4AF37]/35 bg-[#210D35]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-3 text-[#F0D99A] hover:bg-[#381653]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-12 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3.5 py-3 text-[#F0D99A] hover:bg-[#381653]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!activeVariant || !activeVariant.in_stock}
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-8 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-[#140820] shadow-lg transition-all disabled:opacity-50"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    {activeVariant?.in_stock ? 'Add to Cart' : 'Currently Out of Stock'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24 border-t border-[#D4AF37]/20 pt-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F0D99A]">
                  Continue Exploring
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FFF8EA]">
                  More From NK Spices
                </h2>
              </div>
              <Link
                to="/products"
                className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A] hover:underline"
              >
                View All &rarr;
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
