import { formatRupiah } from '../utils/format'

export interface Voucher {
  code: string
  label: string
  type: 'percent' | 'shipping'   // potongan persen, atau gratis ongkir
  value: number
  minQty?: number                // syarat minimal pcs (opsional)
  minSubtotal?: number           // syarat minimal belanja (opsional)
}

export const vouchers: Voucher[] = [
  { code: 'INKWEAR15', label: 'Diskon 15% untuk 24+ pcs', type: 'percent', value: 15, minQty: 24 },
  { code: 'WELCOME10', label: 'Diskon 10% pelanggan baru', type: 'percent', value: 10, minSubtotal: 100000 },
  { code: 'GRATISONGKIR', label: 'Gratis ongkir', type: 'shipping', value: 0, minSubtotal: 100000 },
]

export interface VoucherResult {
  valid: boolean
  message: string
  discount: number        // potongan dalam Rupiah
  freeShipping: boolean
}

// Memeriksa kode voucher terhadap isi keranjang
export function applyVoucher(code: string, subtotal: number, qty: number): VoucherResult {
  const fail = (message: string): VoucherResult => ({ valid: false, message, discount: 0, freeShipping: false })
  const v = vouchers.find((x) => x.code === code.trim().toUpperCase())   // abaikan huruf besar/kecil
  if (!v) return fail('Kode voucher tidak ditemukan')
  if (v.minQty && qty < v.minQty) return fail(`Voucher ini butuh minimal ${v.minQty} pcs`)
  if (v.minSubtotal && subtotal < v.minSubtotal) return fail(`Voucher ini butuh belanja minimal ${formatRupiah(v.minSubtotal)}`)
  if (v.type === 'shipping') return { valid: true, message: `${v.label} terpasang`, discount: 0, freeShipping: true }
  return { valid: true, message: `${v.label} terpasang`, discount: Math.round((subtotal * v.value) / 100), freeShipping: false }
}