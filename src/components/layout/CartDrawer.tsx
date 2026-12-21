import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { formatInr } from '@/lib/format'

export function CartDrawer() {
  const { items, isDrawerOpen, subtotalInr, closeDrawer, updateQuantity, removeItem } = useCart()

  if (!isDrawerOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#08020e]/75 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-label="Shopping Cart"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/25 bg-[#140820] text-[#FFF8EA] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#D4AF37]/20 px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#F0D99A]" />
            <h2 className="font-serif text-2xl font-semibold tracking-wide text-[#FFF8EA]">
              Your Selection
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping cart"
            className="rounded p-1.5 text-[#FFF8EA]/70 transition-colors hover:bg-[#381653] hover:text-[#F0D99A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#210D35]">
                <ShoppingBag className="h-7 w-7 text-[#F0D99A]/80" />
              </div>
              <p className="font-serif text-2xl text-[#FFF8EA]">Your spice chest is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#FFF8EA]/65">
                Explore our signature Indian spice blends and pure ground powders to add to your order.
              </p>
              <Link
                to="/products"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded bg-gold-metallic bg-gold-metallic-hover px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#140820] transition-all"
              >
                Explore Masala Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 rounded border border-[#D4AF37]/18 bg-[#210D35]/65 p-3.5"
                >
                  <Link
                    to={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded border border-[#D4AF37]/20 bg-[#140820]"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-serif text-lg font-medium text-[#FFF8EA] hover:text-[#F0D99A] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs tracking-wider uppercase text-[#F0D99A]/80">
                          Pack: {item.weightLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name} (${item.weightLabel})`}
                        className="text-[#FFF8EA]/45 hover:text-rose-300 transition-colors p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded border border-[#D4AF37]/25 bg-[#140820]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-[#F0D99A] hover:bg-[#381653]/60"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-[#F0D99A] hover:bg-[#381653]/60"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#F0D99A] tabular-nums">
                        {formatInr(item.priceInr * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#D4AF37]/20 bg-[#0c0414]/90 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#FFF8EA]/70 tracking-wide uppercase text-xs">Order Subtotal</span>
              <span className="font-serif text-2xl font-semibold text-[#F0D99A] tabular-nums">
                {formatInr(subtotalInr)}
              </span>
            </div>
            <p className="text-[11px] text-[#FFF8EA]/55">
              Orders are confirmed directly by NK Spices. Online payment gateway integration will be
              enabled in a future update.
            </p>
            <Link
              to="/checkout"
              onClick={closeDrawer}
              className="flex w-full items-center justify-center gap-2 rounded bg-gold-metallic bg-gold-metallic-hover px-6 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-[#140820] shadow-lg transition-all"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  )
}
