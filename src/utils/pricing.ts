import type { PrintMethod, PrintPosition } from '../types'
export const SHIPPING_FEE = 15000        // ongkir flat (simulasi)

export const FREE_SHIPPING_MIN = 500000  // belanja segini ke atas gratis ongkir

// Keranjang kosong -> 0; sudah mencapai batas -> gratis; selain itu -> ongkir flat
export const calcShipping = (subtotal: number) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE

// Biaya sablon PER SISI kaos, per pcs
export const PRINT_METHODS: Record<PrintMethod, { label: string; price: number; desc: string }> = {
  plastisol: { label: 'Plastisol', price: 15000, desc: 'Klasik, awet, warna pekat' },
  rubber:    { label: 'Rubber',    price: 20000, desc: 'Timbul, lembut' },
  dtf:       { label: 'DTF',       price: 25000, desc: 'Full color, detail halus' },
  polyflex:  { label: 'Polyflex',  price: 30000, desc: 'Cocok untuk nama/nomor' },
}

// "sides" = berapa sisi yang disablon (mengalikan biaya sablon)
export const POSITIONS: Record<PrintPosition, { label: string; sides: number }> = {
  front: { label: 'Depan', sides: 1 },
  back:  { label: 'Belakang', sides: 1 },
  both:  { label: 'Depan + Belakang', sides: 2 },
}

// Semakin banyak pesanan, semakin besar diskon
export const qtyDiscount = (qty: number) =>
  qty >= 50 ? 0.2 : qty >= 24 ? 0.15 : qty >= 12 ? 0.1 : 0

// Harga per pcs = (kaos + sablon) dikurangi diskon, dibulatkan ke ratusan
export const calcCustomUnit = (base: number, method: PrintMethod, position: PrintPosition, qty: number) => {
  const raw = base + PRINT_METHODS[method].price * POSITIONS[position].sides
  return Math.round((raw * (1 - qtyDiscount(qty))) / 100) * 100
}