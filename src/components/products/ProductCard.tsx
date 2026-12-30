import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, ShoppingBag, Check } from 'lucide-react'
import type { Product } from '@/types'
import { formatInr } from '@/lib/format'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const variants = product.variants.length > 0 ? product.variants : []
  const defaultVariant = variants.find((v) => v.is_default) || variants[0]
  const [selectedVariantId, setSelectedVariantId] = useState<number>(defaultVariant?.id ?? 0)
  const [justAdded, setJustAdded] = useState(false)

  const activeVariant = variants.find((v) => v.id === selectedVariantId) || defaultVariant

  const handleAdd = () => {
    if (!activeVariant || !activeVariant.in_stock) return
    addItem(product, activeVariant, 1)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="luxury-card group flex flex-col overflow-hidden rounded-[2px]">
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-[#0C0414]"
      >
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(240,217,154,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="absolute left-3.5 top-3.5">
          <span className="inline-block rounded-[2px] border border-[#D4AF37]/30 bg-[#0C0414]/88 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#F0D99A] backdrop-blur-sm">
            {product.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <Link to={`/products/${product.slug}`}>
            <h3 className="font-serif text-2xl font-semibold text-[#FFF8EA] transition-colors group-hover:text-[#F0D99A]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#FFF8EA]/70">
            {product.description}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {/* Weight Variants & Price Row */}
          <div className="flex items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {variants.map((v) => {
                const selected = activeVariant?.id === v.id
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`rounded-sm px-2.5 py-1 text-xs font-medium tracking-wide transition-all ${
                      selected
                        ? 'border border-[#F0D99A] bg-[#381653] text-[#F0D99A]'
                        : 'border border-[#D4AF37]/20 bg-[#140820]/70 text-[#FFF8EA]/70 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {v.weight_label}
                  </button>
                )
              })}
            </div>

            {activeVariant && (
              <span className="font-serif text-2xl font-semibold text-[#F0D99A] tabular-nums">
                {formatInr(activeVariant.price_inr)}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#D4AF37]/35 bg-transparent px-3 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F0D99A] transition-colors hover:border-[#F0D99A] hover:bg-[#381653]/50"
            >
              <Eye className="h-3.5 w-3.5" />
              View Details
            </Link>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!activeVariant || !activeVariant.in_stock}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-3 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#140820] transition-all disabled:cursor-not-allowed disabled:opacity-50"
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {activeVariant?.in_stock ? 'Add to Cart' : 'Out of Stock'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
