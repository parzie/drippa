export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'

export type PaymentCurrency = 'usd' | 'cop'
export type PaymentProvider = 'stripe' | 'wompi'

export interface Product {
  id: string
  slug: string
  name_en: string
  name_es: string
  description_en: string | null
  description_es: string | null
  price_usd: number
  price_cop: number
  images: string[]
  stock: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  customer_email: string
  customer_name: string
  shipping_address: Json
  status: OrderStatus
  currency: PaymentCurrency
  provider: PaymentProvider
  total_amount: number
  payment_intent_id: string | null
  locale: string
  notes: string | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
  currency: PaymentCurrency
  created_at: string
}
