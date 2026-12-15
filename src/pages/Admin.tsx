import { useState } from 'react'
import { Lock } from 'lucide-react'
import { useOrders, STATUS_STEPS, PAYMENT_LABEL } from '../context/OrderContext'
import { products, updateProduct, resetProducts } from '../data/products'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { formatRupiah } from '../utils/format'
import Field, { inputCls } from '../components/Field'
import type { ContactMessage, OrderStatus } from '../types'

const PIN = 'admin123'   // PIN simulasi. Ini BUKAN keamanan sungguhan (kode frontend bisa dibaca siapa saja)

// ---------- Gerbang login ----------
export default function Admin() {
  const [ok, setOk] = useState(() => sessionStorage.getItem('inkwear-admin') === '1')
  const [pin, setPin] = useState('')
  const [err, setErr] = useState('')

  if (ok) return <Dashboard onLogout={() => { sessionStorage.removeItem('inkwear-admin'); setOk(false) }} />

  const login = () => {
    if (pin === PIN) { sessionStorage.setItem('inkwear-admin', '1'); setOk(true) }
    else setErr('PIN salah')
  }
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-sm flex-col justify-center gap-4 px-4">
      <Lock size={40} strokeWidth={1.5} />
      <h1 className="font-display text-3xl font-bold">Admin INKWEAR</h1>
      <Field label="PIN admin" error={err}>
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && login()} className={inputCls} />
      </Field>
      <button onClick={login} className="bg-ink py-3 font-bold text-paper hover:bg-volt hover:text-ink">Masuk</button>
      <p className="text-xs text-steel">PIN demo: admin123</p>
    </main>
  )
}

// ---------- Satu baris edit produk ----------
function ProductRow({ id }: { id: string }) {
  const p = products.find((x) => x.id === id)!
  const [price, setPrice] = useState(String(p.price))
  const [desc, setDesc] = useState(p.description)
  const [msg, setMsg] = useState('')

  const save = () => {
    const n = Number(price)
    if (!Number.isInteger(n) || n < 1000) return setMsg('Harga minimal Rp 1.000 (angka bulat)')
    if (desc.trim().length < 10) return setMsg('Deskripsi minimal 10 karakter')
    updateProduct(id, { price: n, description: desc.trim() })
    setMsg('Tersimpan')
  }

  return (
    <div className="grid gap-3 border border-smoke bg-white p-4 md:grid-cols-[1fr_140px_2fr_auto]">
      <div><p className="font-bold">{p.name}</p><p className="text-xs text-steel">{p.category}</p></div>
      <input value={price} onChange={(e) => { setPrice(e.target.value); setMsg('') }} inputMode="numeric" className={inputCls} aria-label="Harga" />
      <textarea value={desc} onChange={(e) => { setDesc(e.target.value); setMsg('') }} rows={2} className={inputCls} aria-label="Deskripsi" />
      <div className="flex flex-col items-start gap-1">
        <button onClick={save} className="bg-ink px-4 py-2 text-sm font-bold text-paper hover:bg-volt hover:text-ink">Simpan</button>
        {msg && <span className={`text-xs ${msg === 'Tersimpan' ? 'text-green-700' : 'text-red-600'}`}>{msg}</span>}
      </div>
    </div>
  )
}

// ---------- Dashboard ----------
const tabs = [['orders', 'Pesanan'], ['products', 'Produk'], ['messages', 'Pesan']] as const

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { orders, updateStatus } = useOrders()
  const [messages] = useLocalStorage<ContactMessage[]>('inkwear-messages', [])
  const [tab, setTab] = useState<(typeof tabs)[number][0]>('orders')
  const [tick, setTick] = useState(0)   // dinaikkan saat reset, untuk memaksa baris produk dibuat ulang

  const revenue = orders.reduce((s, o) => s + o.total, 0)
  const pending = orders.filter((o) => o.status === 'Menunggu Pembayaran').length

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl font-bold">Dashboard Admin</h1>
        <button onClick={onLogout} className="text-sm underline">Keluar</button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[['Total pesanan', String(orders.length)], ['Omzet (simulasi)', formatRupiah(revenue)], ['Menunggu pembayaran', String(pending)]].map(([k, v]) => (
          <div key={k} className="border border-ink bg-white p-4">
            <p className="text-xs uppercase tracking-widest text-steel">{k}</p>
            <p className="font-display text-2xl font-bold">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-2">
        {tabs.map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`border px-4 py-2 text-sm font-bold ${tab === key ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white hover:border-ink'}`}>
            {label}{key === 'messages' ? ` (${messages.length})` : ''}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {tab === 'orders' && (orders.length === 0
          ? <p className="text-steel">Belum ada pesanan.</p>
          : orders.map((o) => (
            <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 border border-smoke bg-white p-4">
              <div>
                <p className="font-display font-bold">{o.id}</p>
                <p className="text-sm text-steel">{o.customer.name} · {o.customer.whatsapp}</p>
                <p className="text-xs text-steel">{PAYMENT_LABEL[o.payment]} · {formatRupiah(o.total)} · {o.lines.reduce((s, l) => s + l.qty, 0)} pcs</p>
              </div>
              <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
                className="border border-ink bg-white px-3 py-2 text-sm font-bold">
                {STATUS_STEPS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          )))}

        {tab === 'products' && (
          <>
            <p className="text-sm text-steel">Perubahan langsung terlihat di katalog dan keranjang.</p>
            {products.map((p) => <ProductRow key={`${p.id}-${tick}`} id={p.id} />)}
            <button onClick={() => { resetProducts(); setTick(tick + 1) }}
              className="border border-ink px-4 py-2 text-sm font-bold hover:bg-volt">Reset ke data awal</button>
          </>
        )}

        {tab === 'messages' && (messages.length === 0
          ? <p className="text-steel">Belum ada pesan masuk.</p>
          : messages.map((m) => (
            <div key={m.id} className="border border-smoke bg-white p-4">
              <p className="font-bold">{m.name} <span className="text-sm font-normal text-steel">· {m.email}</span></p>
              <p className="text-xs text-steel">{new Date(m.createdAt).toLocaleString('id-ID')}</p>
              <p className="mt-2 text-sm">{m.message}</p>
            </div>
          )))}
      </div>
    </main>
  )
}