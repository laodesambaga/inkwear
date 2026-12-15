import { createContext, useContext, type ReactNode } from 'react'
import type { CartItem } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { products } from '../data/products'
import { calcCustomUnit } from '../utils/pricing'

// Item custom selalu dianggap baris sendiri karena membawa custom.id
export const lineKey = (i: Pick<CartItem, 'productId' | 'color' | 'size' | 'custom'>) =>
  `${i.productId}|${i.color}|${i.size}|${i.custom?.id ?? ''}`

// Harga per pcs: custom dihitung lewat rumus (ikut berubah saat qty berubah), reguler pakai harga katalog
export const unitPriceOf = (i: CartItem) => {
  const p = products.find((x) => x.id === i.productId)
  if (!p) return 0
  return i.custom ? calcCustomUnit(p.price, i.custom.method, i.custom.position, i.qty) : p.price
}

interface CartContextValue {
  items: CartItem[]
  addItem: (item: CartItem) => void
  updateQty: (item: CartItem, qty: number) => void
  removeItem: (item: CartItem) => void
  clearCart: () => void
  totalQty: number   // jumlah semua pcs (untuk badge navbar)
  subtotal: number   // total harga sebelum ongkir
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  // 'inkwear-cart' = nama laci di LocalStorage
  const [items, setItems] = useLocalStorage<CartItem[]>('inkwear-cart', [])

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const exists = prev.some((i) => lineKey(i) === lineKey(item))
      if (exists) {
        // Sudah ada -> cukup tambah jumlahnya
        return prev.map((i) => (lineKey(i) === lineKey(item) ? { ...i, qty: i.qty + item.qty } : i))
      }
      return [...prev, item] // belum ada -> tambah baris baru
    })
  }

  const updateQty = (item: CartItem, qty: number) => {
    if (qty < 1) return // jumlah minimal 1; untuk membuang pakai removeItem
    setItems((prev) => prev.map((i) => (lineKey(i) === lineKey(item) ? { ...i, qty } : i)))
  }

  const removeItem = (item: CartItem) =>
    setItems((prev) => prev.filter((i) => lineKey(i) !== lineKey(item)))

  const clearCart = () => setItems([])

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0)

    const subtotal = items.reduce((sum, i) => sum + unitPriceOf(i) * i.qty, 0)

      return (
        <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, totalQty, subtotal }}>
          {children}
        </CartContext.Provider>
      )
    }

// Hook pintas supaya komponen cukup menulis useCart()
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart harus dipakai di dalam CartProvider')
  return ctx
}