import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Handshake,
  LogOut,
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import type { AdminUser, OrderRecord, PartnerEnquiry, Product, ProductVariant } from '@/types'
import { api } from '@/lib/api'
import { formatDateTime, formatInr } from '@/lib/format'
import { PageMeta } from '@/components/layout/PageMeta'

type AdminTab = 'products' | 'orders' | 'partners'

const CATEGORIES = [
  'Traditional Blends',
  'Pure Ground Spices',
  'Continental & Snack Blends',
]

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Dispatched', 'Delivered', 'Cancelled']
const PARTNER_STATUSES = ['New', 'Contacted', 'Reviewed', 'Archived']

export function AdminDashboardPage() {
  const navigate = useNavigate()
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [tab, setTab] = useState<AdminTab>('products')

  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [enquiries, setEnquiries] = useState<PartnerEnquiry[]>([])
  const [statusBanner, setStatusBanner] = useState<string | null>(null)
  const [errorBanner, setErrorBanner] = useState<string | null>(null)

  // New / Edit Product Modal State
  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [prodName, setProdName] = useState('')
  const [prodCategory, setProdCategory] = useState(CATEGORIES[0])
  const [prodDescription, setProdDescription] = useState('')
  const [prodCulinaryNote, setProdCulinaryNote] = useState('')
  const [prodImageUrl, setProdImageUrl] = useState('/images/products/sambhar-masala.png')
  const [prodAccentColor, setProdAccentColor] = useState('#B8281E')
  const [prodFeatured, setProdFeatured] = useState(false)
  const [prodActive, setProdActive] = useState(true)
  const [initWeight, setInitWeight] = useState('100g')
  const [initGrams, setInitGrams] = useState(100)
  const [initPrice, setInitPrice] = useState(75)
  const [uploadingImage, setUploadingImage] = useState(false)

  // Variant Manager Modal State
  const [variantModalProduct, setVariantModalProduct] = useState<Product | null>(null)
  const [newVarWeight, setNewVarWeight] = useState('')
  const [newVarGrams, setNewVarGrams] = useState(200)
  const [newVarPrice, setNewVarPrice] = useState(140)
  const [newVarDefault, setNewVarDefault] = useState(false)

  const flashSuccess = (msg: string) => {
    setErrorBanner(null)
    setStatusBanner(msg)
    window.setTimeout(() => setStatusBanner(null), 3500)
  }

  const loadAll = useCallback(async () => {
    const [pRes, oRes, eRes] = await Promise.all([
      api.admin.getProducts(),
      api.admin.getOrders(),
      api.admin.getPartners(),
    ])
    setProducts(pRes.products)
    setOrders(oRes.orders)
    setEnquiries(eRes.enquiries)

    setVariantModalProduct((prev) =>
      prev ? pRes.products.find((p) => p.id === prev.id) || null : null
    )
  }, [])

  useEffect(() => {
    let active = true
    api.admin
      .me()
      .then(async (res) => {
        if (!active) return
        setAdmin(res.admin)
        await loadAll()
      })
      .catch(() => {
        if (active) navigate('/admin/login', { replace: true })
      })
      .finally(() => {
        if (active) setCheckingAuth(false)
      })
    return () => {
      active = false
    }
  }, [navigate, loadAll])

  const handleLogout = async () => {
    await api.admin.logout()
    navigate('/admin/login', { replace: true })
  }

  const openCreateModal = () => {
    setEditingProduct(null)
    setProdName('')
    setProdCategory(CATEGORIES[0])
    setProdDescription('')
    setProdCulinaryNote('')
    setProdImageUrl('/images/products/sambhar-masala.png')
    setProdAccentColor('#B8281E')
    setProdFeatured(false)
    setProdActive(true)
    setInitWeight('100g')
    setInitGrams(100)
    setInitPrice(75)
    setShowProductForm(true)
  }

  const openEditModal = (product: Product) => {
    setEditingProduct(product)
    setProdName(product.name)
    setProdCategory(product.category)
    setProdDescription(product.description)
    setProdCulinaryNote(product.culinary_note)
    setProdImageUrl(product.image_url)
    setProdAccentColor(product.accent_color || '#B8281E')
    setProdFeatured(product.featured)
    setProdActive(product.is_active)
    setShowProductForm(true)
  }

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingImage(true)
    setErrorBanner(null)
    try {
      const res = await api.admin.uploadImage(file)
      setProdImageUrl(res.imageUrl)
      flashSuccess('Image uploaded successfully.')
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Image upload failed.')
    } finally {
      setUploadingImage(false)
    }
  }

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorBanner(null)
    try {
      if (editingProduct) {
        await api.admin.updateProduct(editingProduct.id, {
          name: prodName,
          category: prodCategory,
          description: prodDescription,
          culinaryNote: prodCulinaryNote,
          imageUrl: prodImageUrl,
          accentColor: prodAccentColor,
          featured: prodFeatured,
          isActive: prodActive,
        })
        flashSuccess(`Updated "${prodName}".`)
      } else {
        await api.admin.createProduct({
          name: prodName,
          category: prodCategory,
          description: prodDescription,
          culinaryNote: prodCulinaryNote,
          imageUrl: prodImageUrl,
          accentColor: prodAccentColor,
          featured: prodFeatured,
          initialWeight: initWeight,
          initialWeightGrams: initGrams,
          initialPrice: initPrice,
        })
        flashSuccess(`Created "${prodName}".`)
      }
      setShowProductForm(false)
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to save product.')
    }
  }

  const handleDeleteProduct = async (product: Product) => {
    if (!window.confirm(`Delete "${product.name}" and its weight variants?`)) return
    setErrorBanner(null)
    try {
      await api.admin.deleteProduct(product.id)
      flashSuccess(`Deleted "${product.name}".`)
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to delete product.')
    }
  }

  const handleAddVariant = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!variantModalProduct) return
    setErrorBanner(null)
    try {
      await api.admin.addVariant(variantModalProduct.id, {
        weightLabel: newVarWeight,
        weightGrams: newVarGrams,
        priceInr: newVarPrice,
        isDefault: newVarDefault,
      })
      setNewVarWeight('')
      setNewVarDefault(false)
      flashSuccess('Added weight variant.')
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to add variant.')
    }
  }

  const handleQuickUpdateVariant = async (variant: ProductVariant, nextPrice: number, inStock: boolean) => {
    setErrorBanner(null)
    try {
      await api.admin.updateVariant(variant.id, { priceInr: nextPrice, inStock })
      flashSuccess(`Updated ${variant.weight_label} variant.`)
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to update variant.')
    }
  }

  const handleSetDefaultVariant = async (variant: ProductVariant) => {
    setErrorBanner(null)
    try {
      await api.admin.updateVariant(variant.id, { isDefault: true })
      flashSuccess(`${variant.weight_label} set as default pack.`)
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to update default variant.')
    }
  }

  const handleDeleteVariant = async (variant: ProductVariant) => {
    setErrorBanner(null)
    try {
      await api.admin.deleteVariant(variant.id)
      flashSuccess(`Removed ${variant.weight_label} variant.`)
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to remove variant.')
    }
  }

  const handleOrderStatusChange = async (orderId: number, nextStatus: string) => {
    setErrorBanner(null)
    try {
      await api.admin.updateOrderStatus(orderId, nextStatus)
      flashSuccess('Order status updated.')
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to update order status.')
    }
  }

  const handlePartnerStatusChange = async (id: number, nextStatus: string) => {
    setErrorBanner(null)
    try {
      await api.admin.updatePartnerStatus(id, nextStatus)
      flashSuccess('Enquiry status updated.')
      await loadAll()
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Failed to update enquiry status.')
    }
  }

  if (checkingAuth || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#140820] pt-24">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#D4AF37]/30 border-t-[#F0D99A]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#140820] pt-28 pb-24">
      <PageMeta
        title="Admin Dashboard | NK Spices"
        description="Manage NK Spices products, weight variants, customer orders, and partner enquiries."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F0D99A]">
              Protected Administration
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#FFF8EA] sm:text-4xl">
              NK Spices Command Console
            </h1>
            <p className="mt-1 text-xs text-[#FFF8EA]/65">
              Signed in as {admin.name} ({admin.email})
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/35 bg-[#210D35] px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#F0D99A] hover:border-[#F0D99A]"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>

        {/* Notifications */}
        {statusBanner && (
          <div className="mt-6 rounded border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-200">
            {statusBanner}
          </div>
        )}
        {errorBanner && (
          <div className="mt-6 rounded border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
            {errorBanner}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-3 border-b border-[#D4AF37]/15 pb-4">
          <button
            type="button"
            onClick={() => setTab('products')}
            className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-all ${
              tab === 'products'
                ? 'bg-gold-metallic text-[#140820]'
                : 'border border-[#D4AF37]/25 bg-[#210D35] text-[#FFF8EA]/80 hover:border-[#F0D99A]'
            }`}
          >
            <Package className="h-4 w-4" />
            Products &amp; Variants ({products.length})
          </button>

          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-all ${
              tab === 'orders'
                ? 'bg-gold-metallic text-[#140820]'
                : 'border border-[#D4AF37]/25 bg-[#210D35] text-[#FFF8EA]/80 hover:border-[#F0D99A]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Orders ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => setTab('partners')}
            className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-all ${
              tab === 'partners'
                ? 'bg-gold-metallic text-[#140820]'
                : 'border border-[#D4AF37]/25 bg-[#210D35] text-[#FFF8EA]/80 hover:border-[#F0D99A]'
            }`}
          >
            <Handshake className="h-4 w-4" />
            Partner Enquiries ({enquiries.length})
          </button>
        </div>

        {/* Tab 1: Products */}
        {tab === 'products' && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
                Catalogue Products
              </h2>
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-2 rounded-sm bg-gold-metallic bg-gold-metallic-hover px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#140820]"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="luxury-surface flex flex-col justify-between gap-4 rounded-md p-5"
                >
                  <div className="flex gap-4">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="h-24 w-24 shrink-0 rounded border border-[#D4AF37]/25 object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-xl font-semibold text-[#FFF8EA]">
                          {p.name}
                        </h3>
                        {p.featured && (
                          <span className="rounded bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#F0D99A]">
                            Featured
                          </span>
                        )}
                        {!p.is_active && (
                          <span className="rounded bg-rose-900/50 px-2 py-0.5 text-[10px] font-semibold uppercase text-rose-200">
                            Hidden
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#F0D99A]/80">{p.category}</p>
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#FFF8EA]/70">
                        {p.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.variants.map((v) => (
                          <span
                            key={v.id}
                            className="rounded border border-[#D4AF37]/25 bg-[#140820] px-2 py-0.5 text-[11px] text-[#F0D99A]"
                          >
                            {v.weight_label}: {formatInr(v.price_inr)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#D4AF37]/15 pt-3">
                    <button
                      type="button"
                      onClick={() => setVariantModalProduct(p)}
                      className="rounded-sm border border-[#D4AF37]/35 px-3 py-1.5 text-xs font-semibold uppercase text-[#F0D99A] hover:bg-[#381653]"
                    >
                      Variants &amp; Pricing
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(p)}
                      className="inline-flex items-center gap-1 rounded-sm border border-[#D4AF37]/35 px-3 py-1.5 text-xs font-semibold uppercase text-[#FFF8EA] hover:bg-[#381653]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p)}
                      className="inline-flex items-center gap-1 rounded-sm border border-rose-500/35 px-3 py-1.5 text-xs font-semibold uppercase text-rose-300 hover:bg-rose-950/50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Orders */}
        {tab === 'orders' && (
          <div className="mt-8 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA]">Customer Orders</h2>
            {orders.length === 0 ? (
              <div className="luxury-surface rounded-md p-10 text-center text-sm text-[#FFF8EA]/70">
                No customer orders have been placed yet.
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="luxury-surface rounded-md p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D4AF37]/15 pb-4">
                      <div>
                        <p className="font-mono text-sm font-bold text-[#F0D99A]">
                          {order.order_code}
                        </p>
                        <p className="mt-1 font-serif text-xl text-[#FFF8EA]">
                          {order.customer_name} &bull; {order.customer_phone}
                        </p>
                        <p className="text-xs text-[#FFF8EA]/70">
                          {order.customer_email} &bull; {formatDateTime(order.created_at)}
                        </p>
                        <p className="mt-1 text-xs text-[#FFF8EA]/75">
                          Delivery: {order.delivery_address}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span className="font-serif text-2xl font-semibold text-[#F0D99A] tabular-nums">
                          {formatInr(order.total_inr)}
                        </span>
                        <select
                          value={order.order_status}
                          aria-label={`Update status for order ${order.order_code}`}
                          onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                          className="rounded-sm border border-[#D4AF37]/40 bg-[#140820] px-3 py-1.5 text-xs font-semibold text-[#F0D99A]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-[#FFF8EA]/80">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between">
                          <span>
                            {item.product_name} ({item.weight_label}) &times; {item.quantity}
                          </span>
                          <span className="text-[#F0D99A] tabular-nums">
                            {formatInr(item.line_total_inr)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Partner Enquiries */}
        {tab === 'partners' && (
          <div className="mt-8 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
              Distributor &amp; Retailer Enquiries
            </h2>
            {enquiries.length === 0 ? (
              <div className="luxury-surface rounded-md p-10 text-center text-sm text-[#FFF8EA]/70">
                No partner enquiries submitted yet.
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((enq) => (
                  <div key={enq.id} className="luxury-surface rounded-md p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
                          {enq.business_name}
                        </h3>
                        <p className="text-xs text-[#F0D99A]">
                          Contact: {enq.contact_person} &bull; {enq.city_state}
                        </p>
                        <p className="mt-1 text-xs text-[#FFF8EA]/75">
                          {enq.phone} &bull; {enq.email} &bull; {formatDateTime(enq.created_at)}
                        </p>
                        {enq.message && (
                          <p className="mt-3 rounded border border-[#D4AF37]/15 bg-[#140820]/70 p-3 text-sm text-[#FFF8EA]/80">
                            {enq.message}
                          </p>
                        )}
                      </div>

                      <select
                        value={enq.status}
                        aria-label={`Update status for enquiry ${enq.business_name}`}
                        onChange={(e) => handlePartnerStatusChange(enq.id, e.target.value)}
                        className="rounded-sm border border-[#D4AF37]/40 bg-[#140820] px-3 py-1.5 text-xs font-semibold text-[#F0D99A]"
                      >
                        {PARTNER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {showProductForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="luxury-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
                {editingProduct ? `Edit ${editingProduct.name}` : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                className="p-1 text-[#FFF8EA]/70 hover:text-[#F0D99A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3.5 py-2.5 text-sm text-[#FFF8EA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                    Category *
                  </label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3.5 py-2.5 text-sm text-[#FFF8EA]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3.5 py-2.5 text-sm text-[#FFF8EA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                  Culinary Use Note
                </label>
                <input
                  type="text"
                  value={prodCulinaryNote}
                  onChange={(e) => setProdCulinaryNote(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3.5 py-2.5 text-sm text-[#FFF8EA]"
                />
              </div>

              {/* Image Upload + URL */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                    Product Image URL
                  </label>
                  <input
                    type="text"
                    required
                    value={prodImageUrl}
                    onChange={(e) => setProdImageUrl(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3.5 py-2.5 text-sm text-[#FFF8EA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                    Upload Image File
                  </label>
                  <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed border-[#D4AF37]/45 bg-[#140820] px-3.5 py-2.5 text-xs font-semibold uppercase text-[#F0D99A] hover:bg-[#381653]/50">
                    <Upload className="h-4 w-4" />
                    {uploadingImage ? 'Uploading...' : 'Choose PNG / JPG'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {!editingProduct && (
                <div className="grid grid-cols-1 gap-4 border-t border-[#D4AF37]/20 pt-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                      Initial Weight *
                    </label>
                    <input
                      type="text"
                      required
                      value={initWeight}
                      onChange={(e) => setInitWeight(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3 py-2 text-sm text-[#FFF8EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                      Grams *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={initGrams}
                      onChange={(e) => setInitGrams(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3 py-2 text-sm text-[#FFF8EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-[#F0D99A]">
                      Price (INR) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={initPrice}
                      onChange={(e) => setInitPrice(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3 py-2 text-sm text-[#FFF8EA]"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-xs uppercase text-[#FFF8EA]">
                  <input
                    type="checkbox"
                    checked={prodFeatured}
                    onChange={(e) => setProdFeatured(e.target.checked)}
                    className="accent-[#D4AF37]"
                  />
                  Featured on Homepage
                </label>

                {editingProduct && (
                  <label className="inline-flex items-center gap-2 text-xs uppercase text-[#FFF8EA]">
                    <input
                      type="checkbox"
                      checked={prodActive}
                      onChange={(e) => setProdActive(e.target.checked)}
                      className="accent-[#D4AF37]"
                    />
                    Visible in Storefront
                  </label>
                )}

                <label className="inline-flex items-center gap-2 text-xs uppercase text-[#FFF8EA]">
                  Accent
                  <input
                    type="color"
                    value={prodAccentColor}
                    onChange={(e) => setProdAccentColor(e.target.value)}
                    className="h-6 w-8 cursor-pointer rounded border border-[#D4AF37]/30 bg-transparent"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#D4AF37]/20 pt-5">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="rounded-sm border border-[#D4AF37]/30 px-5 py-2.5 text-xs font-semibold uppercase text-[#FFF8EA]/80"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-sm bg-gold-metallic px-6 py-2.5 text-xs font-bold uppercase text-[#140820]"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Weight Variants Modal */}
      {variantModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="luxury-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#F0D99A]">
                  Weight &amp; Price Variants
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#FFF8EA]">
                  {variantModalProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setVariantModalProduct(null)}
                className="p-1 text-[#FFF8EA]/70 hover:text-[#F0D99A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {variantModalProduct.variants.map((v) => (
                <VariantRow
                  key={v.id}
                  variant={v}
                  canDelete={variantModalProduct.variants.length > 1}
                  onUpdate={handleQuickUpdateVariant}
                  onSetDefault={handleSetDefaultVariant}
                  onDelete={handleDeleteVariant}
                />
              ))}
            </div>

            <form
              onSubmit={handleAddVariant}
              className="mt-8 border-t border-[#D4AF37]/20 pt-6 space-y-4"
            >
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D99A]">
                Add New Weight Variant
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Weight label (e.g. 200g)"
                  value={newVarWeight}
                  onChange={(e) => setNewVarWeight(e.target.value)}
                  className="rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3 py-2 text-sm text-[#FFF8EA]"
                />
                <input
                  type="number"
                  required
                  min={1}
                  placeholder="Grams (e.g. 200)"
                  value={newVarGrams}
                  onChange={(e) => setNewVarGrams(Number(e.target.value))}
                  className="rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3 py-2 text-sm text-[#FFF8EA]"
                />
                <input
                  type="number"
                  required
                  min={1}
                  placeholder="Price INR"
                  value={newVarPrice}
                  onChange={(e) => setNewVarPrice(Number(e.target.value))}
                  className="rounded-sm border border-[#D4AF37]/30 bg-[#140820] px-3 py-2 text-sm text-[#FFF8EA]"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-xs text-[#FFF8EA]/80">
                  <input
                    type="checkbox"
                    checked={newVarDefault}
                    onChange={(e) => setNewVarDefault(e.target.checked)}
                    className="accent-[#D4AF37]"
                  />
                  Set as default pack size
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-gold-metallic px-5 py-2 text-xs font-bold uppercase text-[#140820]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Variant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function VariantRow({
  variant,
  canDelete,
  onUpdate,
  onSetDefault,
  onDelete,
}: {
  variant: ProductVariant
  canDelete: boolean
  onUpdate: (v: ProductVariant, price: number, inStock: boolean) => Promise<void>
  onSetDefault: (v: ProductVariant) => Promise<void>
  onDelete: (v: ProductVariant) => Promise<void>
}) {
  const [price, setPrice] = useState(variant.price_inr)
  const [inStock, setInStock] = useState(variant.in_stock)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[#D4AF37]/20 bg-[#140820]/75 px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-[#FFF8EA]">
          {variant.weight_label}{' '}
          {variant.is_default && (
            <span className="ml-1.5 rounded bg-[#D4AF37]/20 px-1.5 py-0.5 text-[10px] uppercase text-[#F0D99A]">
              Default
            </span>
          )}
        </p>
        <p className="font-mono text-[11px] text-[#FFF8EA]/50">{variant.sku}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1">
          <span className="text-xs text-[#F0D99A]">₹</span>
          <input
            type="number"
            min={1}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-20 rounded-sm border border-[#D4AF37]/30 bg-[#210D35] px-2 py-1 text-xs text-[#FFF8EA] tabular-nums"
          />
        </div>

        <label className="inline-flex items-center gap-1.5 text-xs text-[#FFF8EA]/80">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="accent-[#D4AF37]"
          />
          In Stock
        </label>

        <button
          type="button"
          onClick={() => onUpdate(variant, price, inStock)}
          className="rounded-sm border border-[#D4AF37]/40 px-2.5 py-1 text-[11px] font-semibold uppercase text-[#F0D99A] hover:bg-[#381653]"
        >
          Save
        </button>

        {!variant.is_default && (
          <button
            type="button"
            onClick={() => onSetDefault(variant)}
            className="rounded-sm border border-[#D4AF37]/25 px-2.5 py-1 text-[11px] text-[#FFF8EA]/75 hover:text-[#F0D99A]"
          >
            Make Default
          </button>
        )}

        {canDelete && (
          <button
            type="button"
            onClick={() => onDelete(variant)}
            aria-label={`Delete ${variant.weight_label}`}
            className="p-1 text-rose-300/75 hover:text-rose-200"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
