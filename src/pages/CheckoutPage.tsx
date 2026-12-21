import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Clock, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { api } from '@/lib/api'
import { formatDateTime, formatInr } from '@/lib/format'
import type { CreatedOrderConfirmation } from '@/types'
import { PageMeta } from '@/components/layout/PageMeta'

export function CheckoutPage() {
  const { items, subtotalInr, updateQuantity, removeItem, clearCart } = useCart()

  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<CreatedOrderConfirmation | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return
    setError(null)
    setSubmitting(true)

    try {
      const res = await api.createOrder({
        customerName,
        phone,
        email,
        deliveryAddress,
        notes,
        items: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
        })),
      })
      setConfirmation(res.order)
      clearCart()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit order.')
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmation) {
    return (
      <div className="min-h-screen bg-[#140820] pt-32 pb-24">
        <PageMeta
          title={`Order Confirmed ${confirmation.orderCode} | NK Spices`}
          description="Your NK Spices order has been saved and assigned a unique order ID."
        />
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="luxury-surface rounded-lg p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#F0D99A]">
              <CheckCircle2 className="h-8 w-8 text-[#D4AF37]" />
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase">
                  Order Recorded
                </p>
                <h1 className="font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-4xl">
                  Thank You, {confirmation.customerName}
                </h1>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-md border border-[#D4AF37]/25 bg-[#140820]/75 p-5 sm:grid-cols-3">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#FFF8EA]/55">
                  Order Reference
                </p>
                <p className="mt-1 font-mono text-base font-bold text-[#F0D99A]">
                  {confirmation.orderCode}
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#FFF8EA]/55">
                  Order Status
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#FFF8EA]">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {confirmation.orderStatus}
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#FFF8EA]/55">
                  Placed On
                </p>
                <p className="mt-1 text-sm text-[#FFF8EA]/85">
                  {formatDateTime(confirmation.createdAt)}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-md border border-[#D4AF37]/20 bg-[#210D35]/45 p-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A]">
                Payment &amp; Fulfillment Note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#FFF8EA]/78">
                Your order has been saved with our team under reference{' '}
                <span className="font-mono text-[#F0D99A]">{confirmation.orderCode}</span>.
                Online payment gateway checkout has not been activated yet; our team will follow
                up regarding dispatch and payment coordination.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#D4AF37]/20 pt-6">
              <h2 className="font-serif text-2xl text-[#FFF8EA]">Order Summary</h2>
              {confirmation.items.map((line, i) => (
                <div
                  key={`${line.variant_id}-${i}`}
                  className="flex items-center justify-between text-sm text-[#FFF8EA]/85"
                >
                  <span>
                    {line.product_name} ({line.weight_label}) &times; {line.quantity}
                  </span>
                  <span className="font-semibold text-[#F0D99A] tabular-nums">
                    {formatInr(line.line_total_inr)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-[#D4AF37]/20 pt-4">
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FFF8EA]/70">
                  Order Total
                </span>
                <span className="font-serif text-3xl font-semibold text-[#F0D99A] tabular-nums">
                  {formatInr(confirmation.totalInr)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="rounded-sm bg-gold-metallic px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-[#140820]"
              >
                Continue Exploring Spices
              </Link>
              <Link
                to="/"
                className="rounded-sm border border-[#D4AF37]/35 px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-24">
      <PageMeta
        title="Checkout | NK Spices"
        description="Complete your NK Spices order details and review your spice selection."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A]/85 hover:text-[#F0D99A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Continue Shopping
        </Link>

        <h1 className="mt-4 font-serif text-4xl font-semibold text-[#FFF8EA] sm:text-5xl">
          Order Checkout
        </h1>

        {items.length === 0 ? (
          <div className="mt-10 luxury-surface rounded-lg p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#F0D99A]/70" />
            <h2 className="mt-4 font-serif text-2xl text-[#FFF8EA]">Your cart is currently empty</h2>
            <p className="mt-2 text-sm text-[#FFF8EA]/70">
              Select your preferred spice blends before checking out.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-block rounded-sm bg-gold-metallic px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-[#140820]"
            >
              Browse Masala Range
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Customer Details Form */}
            <form
              onSubmit={handleSubmit}
              className="luxury-surface lg:col-span-7 space-y-6 rounded-lg p-6 sm:p-8"
            >
              <div className="border-b border-[#D4AF37]/20 pb-4">
                <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
                  Customer &amp; Delivery Details
                </h2>
                <p className="mt-1 text-xs text-[#FFF8EA]/65">
                  Please provide your verified contact details for order confirmation.
                </p>
              </div>

              {error && (
                <div className="rounded border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                >
                  Email Address *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                >
                  Delivery Address *
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="House/Flat No., Street, Landmark, City, State & PIN Code"
                  className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D99A]"
                >
                  Order Notes (Optional)
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Delivery timing or special instructions"
                  className="mt-2 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#F0D99A] focus:outline-none"
                />
              </div>

              <div className="rounded border border-[#D4AF37]/25 bg-[#210D35]/65 p-4 text-xs leading-relaxed text-[#FFF8EA]/75">
                <strong className="text-[#F0D99A]">Checkout Notice:</strong> Online payment gateway
                integration is scheduled for a later phase. Submitting this form records your order
                with a unique confirmation ID for direct order processing.
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-sm bg-gold-metallic bg-gold-metallic-hover px-6 py-4 text-xs font-bold tracking-[0.18em] uppercase text-[#140820] shadow-lg transition-all disabled:opacity-60"
              >
                {submitting ? 'Submitting Order...' : `Confirm Order (${formatInr(subtotalInr)})`}
              </button>
            </form>

            {/* Order Summary */}
            <div className="luxury-surface lg:col-span-5 rounded-lg p-6 sm:p-8 space-y-5">
              <h2 className="border-b border-[#D4AF37]/20 pb-4 font-serif text-2xl font-semibold text-[#FFF8EA]">
                Order Summary
              </h2>

              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center gap-3.5 border-b border-[#D4AF37]/10 pb-4"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded border border-[#D4AF37]/20 object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-serif text-lg text-[#FFF8EA]">{item.name}</p>
                      <p className="text-xs text-[#F0D99A]/80">
                        {item.weightLabel} &bull; {formatInr(item.priceInr)}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="h-6 w-6 rounded border border-[#D4AF37]/25 text-xs text-[#F0D99A]"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="h-6 w-6 rounded border border-[#D4AF37]/25 text-xs text-[#F0D99A]"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-2 text-[#FFF8EA]/45 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-[#F0D99A] tabular-nums">
                      {formatInr(item.priceInr * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FFF8EA]/70">
                  Total Payable
                </span>
                <span className="font-serif text-3xl font-semibold text-[#F0D99A] tabular-nums">
                  {formatInr(subtotalInr)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
