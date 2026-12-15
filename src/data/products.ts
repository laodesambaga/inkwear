import type { Product, ProductColor } from '../types'

// Palet warna dipakai ulang di banyak produk, jadi ditulis sekali di sini
const BLACK: ProductColor = { name: 'Hitam', hex: '#0a0a0a' }
const WHITE: ProductColor = { name: 'Putih', hex: '#fafafa' }
const GRAY: ProductColor = { name: 'Abu-abu', hex: '#9ca3af' }
const NAVY: ProductColor = { name: 'Navy', hex: '#1e3a5f' }
const SAND: ProductColor = { name: 'Sand', hex: '#d6c7a1' }

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

export const products: Product[] = [
  {
    id: 'basic-cotton', name: 'Basic Cotton T-Shirt', price: 65000,
    category: 'Basic', fit: 'regular', colors: [BLACK, WHITE, GRAY, NAVY], sizes: SIZES,
    description: 'Kaos harian dengan potongan regular. Ringan dan nyaman, cocok untuk sablon satuan.',
    material: 'Cotton combed 24s, 140 gsm', leadTimeDays: '3-5',
  },
  {
    id: 'oversized', name: 'Oversized T-Shirt', price: 85000,
    category: 'Oversized', fit: 'oversized', colors: [BLACK, WHITE, SAND], sizes: SIZES,
    description: 'Potongan longgar ala streetwear dengan bahu turun. Pas untuk desain besar di punggung.',
    material: 'Cotton combed 20s, 180 gsm', leadTimeDays: '4-6',
  },
  {
    id: 'premium-cotton', name: 'Premium Cotton T-Shirt', price: 110000,
    category: 'Premium', fit: 'regular', colors: [BLACK, WHITE, NAVY], sizes: SIZES,
    description: 'Bahan tebal dan halus dengan jahitan rapi. Pilihan untuk brand clothing lokal.',
    material: 'Cotton combed 30s, 200 gsm', leadTimeDays: '5-7',
  },
  {
    id: 'komunitas', name: 'Kaos Custom Komunitas', price: 75000,
    category: 'Komunitas', fit: 'regular', colors: [BLACK, WHITE, GRAY, NAVY], sizes: SIZES,
    description: 'Paket kaos seragam komunitas, minimal 12 pcs. Desain dan nama bisa dikustom.',
    material: 'Cotton combed 24s, 160 gsm', leadTimeDays: '7-10',
  },
  {
    id: 'event', name: 'Kaos Custom Event', price: 70000,
    category: 'Event', fit: 'regular', colors: [BLACK, WHITE, NAVY], sizes: SIZES,
    description: 'Kaos panitia dan peserta acara. Cocok untuk partai besar dengan deadline jelas.',
    material: 'Cotton combed 24s, 150 gsm', leadTimeDays: '7-10',
  },
]

// ===== Perubahan dari admin (disimpan di LocalStorage) =====
const OVERRIDE_KEY = 'inkwear-product-overrides'
type Override = Partial<Pick<Product, 'price' | 'description'>>

// Simpan nilai ASLI dulu, dipakai untuk tombol "Reset"
const originals = products.map((p) => ({ id: p.id, price: p.price, description: p.description }))

const readOverrides = (): Record<string, Override> => {
  try { return JSON.parse(localStorage.getItem(OVERRIDE_KEY) ?? '{}') } catch { return {} }
}

// Saat file ini pertama dimuat, terapkan perubahan admin yang tersimpan
const saved = readOverrides()
products.forEach((p) => Object.assign(p, saved[p.id]))   // Object.assign = timpa field yang diubah saja

export function updateProduct(id: string, patch: Override) {
  const p = products.find((x) => x.id === id)
  if (!p) return
  Object.assign(p, patch)                                 // ubah langsung objek produk
  localStorage.setItem(OVERRIDE_KEY, JSON.stringify({ ...readOverrides(), [id]: { ...readOverrides()[id], ...patch } }))
}

export function resetProducts() {
  originals.forEach((o) => {
    const p = products.find((x) => x.id === o.id)
    if (p) Object.assign(p, { price: o.price, description: o.description })
  })
  localStorage.removeItem(OVERRIDE_KEY)
}