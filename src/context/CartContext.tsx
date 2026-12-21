import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { CartItem, Product, ProductVariant } from '@/types'

const STORAGE_KEY = 'nk_spices_cart_v1'

interface CartContextValue {
  items: CartItem[]
  isDrawerOpen: boolean
  totalCount: number
  subtotalInr: number
  openDrawer: () => void
  closeDrawer: () => void
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void
  updateQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function loadStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (i) =>
        i &&
        typeof i.key === 'string' &&
        typeof i.productId === 'number' &&
        typeof i.variantId === 'number' &&
        typeof i.priceInr === 'number' &&
        typeof i.quantity === 'number' &&
        i.quantity > 0
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [items])

  const addItem = (product: Product, variant: ProductVariant, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(99, Math.floor(quantity)))
    const key = `${product.id}:${variant.id}`

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? {
                ...item,
                name: product.name,
                imageUrl: product.image_url,
                weightLabel: variant.weight_label,
                priceInr: variant.price_inr,
                quantity: Math.min(99, item.quantity + safeQty),
              }
            : item
        )
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          imageUrl: product.image_url,
          variantId: variant.id,
          weightLabel: variant.weight_label,
          priceInr: variant.price_inr,
          quantity: safeQty,
        },
      ]
    })

    setIsDrawerOpen(true)
  }

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key))
      return
    }
    const safeQty = Math.min(99, Math.floor(quantity))
    setItems((prev) => prev.map((item) => (item.key === key ? { ...item, quantity: safeQty } : item)))
  }

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
  }

  const clearCart = () => setItems([])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isDrawerOpen,
      totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotalInr: items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, isDrawerOpen]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
