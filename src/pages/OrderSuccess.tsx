import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, X } from 'lucide-react'
import { useOrders, PAYMENT_LABEL } from '../context/OrderContext'
import { formatRupiah } from '../utils/format'
import type { PaymentMethod } from '../types'

const howToPay: Record<PaymentMethod, string> = {
  bank: 'Transfer ke BCA 000-000-0000 a.n. INKWEAR (rekening fiktif). Pesanan diproses setelah pembayaran dikonfirmasi.',
  ewallet: 'Kirim ke nomor 0812-0000-0000 a.n. INKWEAR (nomor fiktif). Pesanan diproses setelah pembayaran dikonfirmasi.',
  cod: 'Siapkan uang tunai sebesar total pesanan saat kurir tiba. Pesanan langsung kami proses.',
}

export default function OrderSuccess() {
  const { id } = useParams()
  const { orders } = useOrders()
  const order = orders.find((o) => o.id === id)
  const [toast, setToast] = useState(true)   // notifikasi pop-up

  // Sembunyikan notifikasi otomatis setelah 5 detik; return = bersih-bersih saat halaman ditutup
  useEffect(() => {
    const t = setTimeout(() => setToast(false), 5000)
    return () => clearTimeout(t)
  }, [])

  if (!order) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Pesanan tidak ditemukan</h1>
        <Link to="/orders" className="mt-4 inline-block underline">Lihat semua pesanan</Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      {toast && (
        <div className="fixed right-4 top-20 z-50 flex items-center gap-3 bg-ink px-4 py-3 text-sm text-paper shadow-xl">
          <CheckCircle2 size={18} className="text-volt" />
          Pesanan {order.id} berhasil dibuat!
          <button onClick={() => setToast(false)} aria-label="Tutup"><X size={16} /></button>
        </div>
      )}

      <div className="text-center">
        <CheckCircle2 size={64} className="mx-auto" strokeWidth={1.5} />
        <h1 className="mt-4 font-display text-4xl font-bold">Pesanan berhasil dibuat</h1>
        <p className="mt-2 text-steel">Nomor pesanan</p>
        <p className="font-display text-3xl font-bold"><span className="bg-volt px-2">{order.id}</span></p>
      </div>

      <section className="mt-8 border border-ink bg-white p-6">
        <h2 className="font-display text-lg font-bold">Rincian</h2>
        <ul className="mt-3 space-y-3 text-sm">
          {order.lines.map((l, i) => (
            <li key={i}>
              <div className="flex justify-between gap-3">
                <span>{l.name} <span className="text-steel">({l.color}, {l.size}) × {l.qty}</span></span>
                <span>{formatRupiah(l.unitPrice * l.qty)}</span>
              </div>
              {l.detail && <p className="text-xs text-steel">{l.detail}</p>}
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-smoke pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-steel">Subtotal</dt><dd>{formatRupiah(order.subtotal)}</dd></div>
          {order.discount > 0 && <div className="flex justify-between"><dt className="text-steel">Diskon ({order.voucher})</dt><dd>-{formatRupiah(order.discount)}</dd></div>}
          <div className="flex justify-between"><dt className="text-steel">Ongkir</dt><dd>{order.shipping === 0 ? 'Gratis' : formatRupiah(order.shipping)}</dd></div>
          <div className="flex justify-between pt-2 font-display text-lg font-bold"><dt>Total</dt><dd>{formatRupiah(order.total)}</dd></div>
        </dl>
        <div className="mt-4 border-t border-smoke pt-4 text-sm">
          <p><b>Pengiriman ke:</b> {order.customer.name}, {order.customer.address}</p>
          <p className="mt-1"><b>Pembayaran:</b> {PAYMENT_LABEL[order.payment]}</p>
          <p className="mt-2 bg-volt/30 p-3 text-xs">{howToPay[order.payment]}</p>
        </div>
      </section>

      <p className="mt-3 text-center text-xs text-steel">Simulasi untuk tugas kuliah. Tidak ada transaksi sungguhan.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/orders" className="bg-ink px-6 py-3 font-bold text-paper hover:bg-volt hover:text-ink">Lihat Status Pesanan</Link>
        <Link to="/shop" className="border border-ink px-6 py-3 font-bold hover:bg-volt">Belanja Lagi</Link>
      </div>
    </main>
  )
}