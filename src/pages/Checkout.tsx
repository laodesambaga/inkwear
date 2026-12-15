import { useState, type ChangeEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Landmark, Wallet, Truck, Tag, ShoppingBag } from 'lucide-react'
import { useCart, unitPriceOf } from '../context/CartContext'
import { useOrders, PAYMENT_LABEL } from '../context/OrderContext'
import { products } from '../data/products'
import { applyVoucher } from '../data/vouchers'
import { formatRupiah } from '../utils/format'
import { calcShipping, PRINT_METHODS, POSITIONS } from '../utils/pricing'
import type { PaymentMethod, OrderLine } from '../types'
import Field, { inputCls } from '../components/Field'

const payOptions: { key: PaymentMethod; icon: typeof Landmark; desc: string }[] = [
  { key: 'bank', icon: Landmark, desc: 'Transfer ke rekening INKWEAR' },
  { key: 'ewallet', icon: Wallet, desc: 'GoPay, OVO, DANA, dll.' },
  { key: 'cod', icon: Truck, desc: 'Bayar tunai saat kaos tiba' },
]

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, totalQty, clearCart } = useCart()
  const { addOrder } = useOrders()

  const [form, setForm] = useState({ name: '', whatsapp: '', email: '', address: '', note: '' })
  const [payment, setPayment] = useState<PaymentMethod>('bank')
  const [codeInput, setCodeInput] = useState('')       // isi kotak voucher
  const [appliedCode, setAppliedCode] = useState('')   // kode yang sudah lolos validasi
  const [voucherMsg, setVoucherMsg] = useState('')
  const [submitted, setSubmitted] = useState(false)

  // Satu fungsi untuk semua kolom teks: set('name') menghasilkan handler untuk kolom "name"
  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })

  // Ubah isi keranjang menjadi baris pesanan (snapshot nama dan harga)
  const lines: OrderLine[] = items.flatMap((i) => {
    const p = products.find((x) => x.id === i.productId)
    if (!p) return []
    return [{
      name: p.name, color: i.color, size: i.size, qty: i.qty, unitPrice: unitPriceOf(i),
      detail: i.custom
        ? `Custom ${PRINT_METHODS[i.custom.method].label}, ${POSITIONS[i.custom.position].label}, desain: ${i.custom.fileName}`
        : undefined,
    }]
  })

  // Hitungan harga: voucher dinilai ulang setiap render
  const voucher = appliedCode ? applyVoucher(appliedCode, subtotal, totalQty) : null
  const discount = voucher?.valid ? voucher.discount : 0
  const shipping = voucher?.valid && voucher.freeShipping ? 0 : calcShipping(subtotal)
  const total = subtotal - discount + shipping

  const errors = {
    name: form.name.trim().length < 3 ? 'Nama minimal 3 huruf' : '',
    whatsapp: /^(\+62|62|0)8\d{8,11}$/.test(form.whatsapp.replace(/[\s-]/g, '')) ? '' : 'Nomor WhatsApp tidak valid',
    email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Format email tidak valid',
    address: form.address.trim().length < 10 ? 'Alamat minimal 10 karakter (jalan, kota, kode pos)' : '',
  }
  const hasError = Object.values(errors).some(Boolean)
  const show = (m: string) => (submitted ? m : '')

  const tryVoucher = () => {
    const r = applyVoucher(codeInput, subtotal, totalQty)
    setVoucherMsg(r.message)
    setAppliedCode(r.valid ? codeInput.trim().toUpperCase() : '')
  }

  const submit = () => {
    setSubmitted(true)
    if (hasError) return
    const order = addOrder({
      customer: { name: form.name.trim(), whatsapp: form.whatsapp.trim(), email: form.email.trim(),
        address: form.address.trim(), note: form.note.trim() },
      payment, lines, subtotal, discount, shipping, total,
      voucher: voucher?.valid ? appliedCode : undefined,
    })
    clearCart()
    navigate(`/order-success/${order.id}`, { replace: true })   // replace: tombol Back tidak kembali ke checkout
  }

  // Dicek SETELAH semua hook, sesuai aturan React
  if (items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
        <ShoppingBag size={56} strokeWidth={1} />
        <h1 className="mt-4 font-display text-3xl font-bold">Tidak ada yang di-checkout</h1>
        <Link to="/shop" className="mt-6 bg-ink px-6 py-3 font-bold text-paper hover:bg-volt hover:text-ink">Ke Shop</Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Checkout</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        {/* ===== Form ===== */}
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nama lengkap" error={show(errors.name)}>
              <input value={form.name} onChange={set('name')} className={inputCls} />
            </Field>
            <Field label="Nomor WhatsApp" error={show(errors.whatsapp)}>
              <input value={form.whatsapp} onChange={set('whatsapp')} inputMode="tel" placeholder="08xxxxxxxxxx" className={inputCls} />
            </Field>
          </div>
          <Field label="Email" error={show(errors.email)}>
            <input type="email" value={form.email} onChange={set('email')} className={inputCls} />
          </Field>
          <Field label="Alamat pengiriman" error={show(errors.address)}>
            <textarea value={form.address} onChange={set('address')} rows={3} className={inputCls} />
          </Field>
          <Field label="Catatan pesanan (opsional)">
            <textarea value={form.note} onChange={set('note')} rows={2} className={inputCls} />
          </Field>

          <Field label="Metode pembayaran (simulasi)">
            <div className="grid gap-3 sm:grid-cols-3">
              {payOptions.map(({ key, icon: Icon, desc }) => (
                <button key={key} onClick={() => setPayment(key)}
                  className={`border p-4 text-left transition ${payment === key ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white hover:border-ink'}`}>
                  <Icon size={22} />
                  <p className="mt-2 text-sm font-bold">{PAYMENT_LABEL[key]}</p>
                  <p className="text-xs opacity-70">{desc}</p>
                </button>
              ))}
            </div>
          </Field>
        </div>

        {/* ===== Ringkasan ===== */}
        <aside className="h-fit border border-ink bg-white p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold">Ringkasan</h2>
          <ul className="mt-4 space-y-3 border-b border-smoke pb-4 text-sm">
            {lines.map((l, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span>{l.name} <span className="text-steel">({l.color}, {l.size}) × {l.qty}</span></span>
                <span className="shrink-0">{formatRupiah(l.unitPrice * l.qty)}</span>
              </li>
            ))}
          </ul>

          {/* Voucher */}
          <div className="mt-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel" />
                <input value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="Kode voucher"
                  className="w-full border border-smoke py-2 pl-9 pr-2 text-sm uppercase outline-none focus:border-ink" />
              </div>
              <button onClick={tryVoucher} className="bg-ink px-4 text-sm font-bold text-paper hover:bg-volt hover:text-ink">Pakai</button>
            </div>
            {voucherMsg && (
              <p className={`mt-1 text-xs ${voucher?.valid ? 'text-green-700' : 'text-red-600'}`}>{voucherMsg}</p>
            )}
          </div>

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-steel">Subtotal</dt><dd>{formatRupiah(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between"><dt className="text-steel">Diskon voucher</dt><dd>-{formatRupiah(discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-steel">Ongkir (simulasi)</dt><dd>{shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</dd></div>
          </dl>
          <div className="mt-4 flex justify-between border-t border-smoke pt-4 font-display text-lg font-bold">
            <span>Total</span><span>{formatRupiah(total)}</span>
          </div>

          {submitted && hasError && <p className="mt-3 text-sm text-red-600">Periksa lagi isian yang bertanda merah.</p>}
          <button onClick={submit}
            className="mt-4 w-full bg-ink py-4 font-display font-bold text-paper transition hover:bg-volt hover:text-ink">
            Buat Pesanan
          </button>
          <p className="mt-3 text-xs text-steel">Simulasi untuk keperluan tugas. Tidak ada pembayaran yang diproses.</p>
        </aside>
      </div>
    </main>
  )
}