import type {
  AdminUser,
  CreatedOrderConfirmation,
  OrderRecord,
  PartnerEnquiry,
  Product,
  ProductVariant,
} from '@/types'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const isFormData = init?.body instanceof FormData
  const res = await fetch(url, {
    credentials: 'include',
    ...init,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(init?.headers || {}),
    },
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`)
  }
  return data as T
}

export const api = {
  getProducts(params?: { featured?: boolean; category?: string }) {
    const qs = new URLSearchParams()
    if (params?.featured) qs.set('featured', 'true')
    if (params?.category && params.category !== 'All') qs.set('category', params.category)
    const q = qs.toString()
    return request<{ products: Product[] }>(`/api/products${q ? `?${q}` : ''}`)
  },

  getProductBySlug(slug: string) {
    return request<{ product: Product }>(`/api/products/${encodeURIComponent(slug)}`)
  },

  createOrder(payload: {
    customerName: string
    phone: string
    email: string
    deliveryAddress: string
    notes?: string
    items: Array<{ productId: number; variantId: number; quantity: number }>
  }) {
    return request<{ order: CreatedOrderConfirmation }>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  submitPartnerEnquiry(payload: {
    businessName: string
    contactPerson: string
    phone: string
    email: string
    cityState: string
    message: string
  }) {
    return request<{ enquiry: { id: number; businessName: string; contactPerson: string; createdAt: string } }>(
      '/api/partners',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    )
  },

  admin: {
    me() {
      return request<{ admin: AdminUser }>('/api/admin/me')
    },
    login(email: string, password: string) {
      return request<{ admin: AdminUser }>('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
    },
    logout() {
      return request<{ ok: boolean }>('/api/admin/logout', { method: 'POST' })
    },
    uploadImage(file: File) {
      const fd = new FormData()
      fd.append('image', file)
      return request<{ imageUrl: string }>('/api/admin/upload', {
        method: 'POST',
        body: fd,
      })
    },
    getProducts() {
      return request<{ products: Product[] }>('/api/admin/products')
    },
    createProduct(payload: {
      name: string
      category: string
      description: string
      culinaryNote: string
      imageUrl: string
      accentColor: string
      featured: boolean
      initialWeight: string
      initialWeightGrams: number
      initialPrice: number
    }) {
      return request<{ product: Product }>('/api/admin/products', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
    },
    updateProduct(
      id: number,
      payload: {
        name?: string
        category?: string
        description?: string
        culinaryNote?: string
        imageUrl?: string
        accentColor?: string
        featured?: boolean
        isActive?: boolean
      }
    ) {
      return request<{ product: Product }>(`/api/admin/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      })
    },
    deleteProduct(id: number) {
      return request<{ ok: boolean }>(`/api/admin/products/${id}`, { method: 'DELETE' })
    },
    addVariant(
      productId: number,
      payload: { weightLabel: string; weightGrams: number; priceInr: number; inStock?: boolean; isDefault?: boolean }
    ) {
      return request<{ variant: ProductVariant }>(`/api/admin/products/${productId}/variants`, {
        method: 'POST',
        body: JSON.stringify(payload),
      })
    },
    updateVariant(
      variantId: number,
      payload: { weightLabel?: string; weightGrams?: number; priceInr?: number; inStock?: boolean; isDefault?: boolean }
    ) {
      return request<{ variant: ProductVariant }>(`/api/admin/variants/${variantId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      })
    },
    deleteVariant(variantId: number) {
      return request<{ ok: boolean }>(`/api/admin/variants/${variantId}`, { method: 'DELETE' })
    },
    getOrders() {
      return request<{ orders: OrderRecord[] }>('/api/admin/orders')
    },
    updateOrderStatus(id: number, orderStatus: string) {
      return request<{ order: OrderRecord }>(`/api/admin/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ orderStatus }),
      })
    },
    getPartners() {
      return request<{ enquiries: PartnerEnquiry[] }>('/api/admin/partners')
    },
    updatePartnerStatus(id: number, status: string) {
      return request<{ enquiry: PartnerEnquiry }>(`/api/admin/partners/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
    },
  },
}
