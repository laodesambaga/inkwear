import { createContext, useContext, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

interface WishlistContextValue {
  ids: string[]                    // daftar ID produk yang di-wishlist
  has: (id: string) => boolean     // apakah produk ini sudah di-wishlist?
  toggle: (id: string) => void     // sudah ada -> hapus; belum -> tambah
}

const WishlistContext = createContext<WishlistContextValue | null>(null)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<string[]>('inkwear-wishlist', [])

  const has = (id: string) => ids.includes(id)
  const toggle = (id: string) =>
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return <WishlistContext.Provider value={{ ids, has, toggle }}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist harus dipakai di dalam WishlistProvider')
  return ctx
}