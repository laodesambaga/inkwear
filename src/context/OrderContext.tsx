import { createContext, useContext, type ReactNode } from 'react'
import type { Order, OrderStatus, PaymentMethod } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'

export const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  bank: 'Transfer Bank', ewallet: 'E-Wallet', cod: 'COD (Bayar di Tempat)',
}
// Urutan tahap pesanan, dipakai untuk progress bar
export const STATUS_STEPS: OrderStatus[] = ['Menunggu Pembayaran', 'Diproses', 'Dikirim', 'Selesai']

// Nomor pesanan: INK-tahun/bulan/tanggal-4 angka acak, contoh INK-261213-4821
const makeId = () => {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `INK-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`
}

interface OrderContextValue {
  orders: Order[]
  addOrder: (data: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order
  updateStatus: (id: string, status: OrderStatus) => void   // dipakai admin di Tahap 7
}

const OrderContext = createContext<OrderContextValue | null>(null)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useLocalStorage<Order[]>('inkwear-orders', [])

  const addOrder: OrderContextValue['addOrder'] = (data) => {
    const order: Order = {
      ...data,
      id: makeId(),
      createdAt: new Date().toISOString(),
      // COD tidak perlu menunggu pembayaran, langsung diproses
      status: data.payment === 'cod' ? 'Diproses' : 'Menunggu Pembayaran',
    }
    setOrders((prev) => [order, ...prev])   // pesanan terbaru di paling atas
    return order
  }

  const updateStatus = (id: string, status: OrderStatus) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))

  return <OrderContext.Provider value={{ orders, addOrder, updateStatus }}>{children}</OrderContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrders harus dipakai di dalam OrderProvider')
  return ctx
}