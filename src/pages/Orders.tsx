import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PackageSearch, Search } from 'lucide-react'
import { useOrders, STATUS_STEPS } from '../context/OrderContext'
import { formatRupiah } from '../utils/format'

export default function Orders() {
  const { orders } = useOrders()
  const [q, setQ] = useState('')
  const list = orders.filter((o) => o.id.toLowerCase().includes(q.trim().toLowerCase()))

  if (orders.length === 0) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
        <PackageSearch size={56} strokeWidth={1} />
        <h1 className="mt-4 font-display text-3xl font-bold">Belum ada pesanan</h1>
        <Link to="/shop" className="mt-6 bg-ink px-6 py-3 font-bold text-paper hover:bg-volt hover:text-ink">Mulai belanja</Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Status Pesanan</h1>
      <div className="relative mt-6">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nomor pesanan, contoh INK-2612"
          className="w-full border border-smoke bg-white py-3 pl-10 pr-3 outline-none focus:border-ink" />
      </div>

      <div className="mt-6 space-y-4">
        {list.length === 0 && <p className="text-steel">Nomor pesanan tidak ditemukan.</p>}
        {list.map((o) => {
          const step = STATUS_STEPS.indexOf(o.status)   // posisi status saat ini (0 sampai 3)
          return (
            <article key={o.id} className="border border-smoke bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link to={`/order-success/${o.id}`} className="font-display text-lg font-bold underline">{o.id}</Link>
                <span className="text-xs text-steel">{new Date(o.createdAt).toLocaleString('id-ID')}</span>
              </div>
              <p className="mt-1 text-sm text-steel">
                {o.lines.reduce((s, l) => s + l.qty, 0)} pcs · {formatRupiah(o.total)}
              </p>

              {/* Progress bar 4 tahap: tahap yang sudah dicapai berwarna lime */}
              <div className="mt-4 grid grid-cols-4 gap-1">
                {STATUS_STEPS.map((s, i) => (
                  <div key={s}>
                    <div className={`h-2 ${i <= step ? 'bg-volt' : 'bg-smoke'}`} />
                    <p className={`mt-1 text-[11px] leading-tight ${i === step ? 'font-bold' : 'text-steel'}`}>{s}</p>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}