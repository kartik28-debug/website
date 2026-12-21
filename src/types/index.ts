export interface ProductVariant {
  id: number
  product_id: number
  weight_label: string
  weight_grams: number
  price_inr: number
  sku: string
  in_stock: boolean
  is_default: boolean
}

export interface Product {
  id: number
  slug: string
  name: string
  category: string
  description: string
  culinary_note: string
  image_url: string
  accent_color: string
  featured: boolean
  sort_order: number
  is_active: boolean
  variants: ProductVariant[]
}

export interface CartItem {
  key: string
  productId: number
  slug: string
  name: string
  imageUrl: string
  variantId: number
  weightLabel: string
  priceInr: number
  quantity: number
}

export interface OrderItemRecord {
  id: number
  order_id: number
  product_id: number | null
  variant_id: number | null
  product_name: string
  weight_label: string
  unit_price_inr: number
  quantity: number
  line_total_inr: number
}

export interface OrderRecord {
  id: number
  order_code: string
  customer_name: string
  customer_phone: string
  customer_email: string
  delivery_address: string
  notes: string
  total_inr: number
  payment_status: string
  order_status: string
  created_at: string
  updated_at: string
  items: OrderItemRecord[]
}

export interface CreatedOrderConfirmation {
  id: number
  orderCode: string
  customerName: string
  phone: string
  email: string
  deliveryAddress: string
  notes: string
  totalInr: number
  paymentStatus: string
  orderStatus: string
  createdAt: string
  items: Array<{
    product_id: number
    variant_id: number
    product_name: string
    weight_label: string
    unit_price_inr: number
    quantity: number
    line_total_inr: number
  }>
}

export interface PartnerEnquiry {
  id: number
  business_name: string
  contact_person: string
  phone: string
  email: string
  city_state: string
  message: string
  status: string
  created_at: string
}

export interface AdminUser {
  id: number
  email: string
  name: string
}
