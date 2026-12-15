import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Clock, Minus, Plus, ChevronRight, Heart, ShoppingBag, Check } from 'lucide-react'
import { products } from '../data/products'
import { formatRupiah } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import ShirtMockup from '../components/ShirtMockup'
import ProductCard from '../components/ProductCard'

const views = ['front', 'back', 'detail'] as const
const viewLabel = { front: 'Depan', back: 'Belakang', detail: 'Detail' }

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  // Semua hook harus dipanggil SEBELUM return awal
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const [colorIdx, setColorIdx] = useState(0)
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<(typeof views)[number]>('front')
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Produk tidak ditemukan</h1>
        <Link to="/shop" className="mt-4 inline-block underline">Kembali ke Shop</Link>
      </main>
    )
  }

  const color = product.colors[colorIdx]
  const oversized = product.fit === 'oversized'
  const related = products.filter((p) => p.id !== product.id).slice(0, 3)
  const wished = has(product.id)

  const handleAdd = () => {
    addItem({ productId: product.id, color: color.name, size, qty })  // masukkan pilihan pelanggan ke keranjang
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-6 flex items-center gap-1 text-sm text-steel">
        <Link to="/" className="hover:text-ink">Home</Link><ChevronRight size={14} />
        <Link to="/shop" className="hover:text-ink">Shop</Link><ChevronRight size={14} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="overflow-hidden bg-smoke p-8">
            <ShirtMockup productId={product.id} colorName={color.name} color={color.hex} view={view} oversized={oversized} className="w-full" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {views.map((v) => (
              <button key={v} onClick={() => setView(v)}
                className={`overflow-hidden border-2 bg-smoke p-2 transition ${view === v ? 'border-ink' : 'border-transparent hover:border-steel'}`}>
                <ShirtMockup productId={product.id} colorName={color.name} color={color.hex} view={v} oversized={oversized} className="w-full" />
                <span className="text-xs font-medium">{viewLabel[v]}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-steel">{product.category}</p>
          <h1 className="font-display text-4xl font-bold">{product.name}</h1>
          <p className="mt-2 font-display text-2xl font-bold">{formatRupiah(product.price)}</p>
          <p className="mt-4 text-steel">{product.description}</p>
          <p className="mt-2 text-sm"><b>Bahan:</b> {product.material}</p>

          <p className="mt-6 text-sm font-bold">Warna: <span className="font-normal">{color.name}</span></p>
          <div className="mt-2 flex gap-3">
            {product.colors.map((c, i) => (
              <button key={c.name} onClick={() => setColorIdx(i)} title={c.name} aria-label={c.name}
                className={`h-9 w-9 rounded-full border-2 transition ${colorIdx === i ? 'border-ink ring-2 ring-volt ring-offset-2' : 'border-smoke'}`}
                style={{ background: c.hex }} />
            ))}
          </div>

          <p className="mt-6 text-sm font-bold">Ukuran</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)}
                className={`h-10 w-12 border text-sm font-bold transition ${size === s ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white hover:border-ink'}`}>
                {s}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm font-bold">Jumlah</p>
          <div className="mt-2 inline-flex items-center border border-smoke bg-white">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-smoke" aria-label="Kurangi"><Minus size={16} /></button>
            <span className="w-12 text-center font-bold">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-smoke" aria-label="Tambah"><Plus size={16} /></button>
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-steel">
            <Clock size={16} /> Estimasi pengerjaan {product.leadTimeDays} hari kerja
          </p>
          <p className="mt-2 text-lg font-bold">Subtotal: {formatRupiah(product.price * qty)}</p>

          {/* Tombol aksi: Add to Cart + Wishlist */}
          <div className="mt-6 flex gap-3">
            <button onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 bg-ink py-4 font-display font-bold text-paper transition hover:bg-volt hover:text-ink">
              {added ? <Check size={18} /> : <ShoppingBag size={18} />}
              {added ? 'Ditambahkan ke keranjang' : 'Add to Cart'}
            </button>
            <button onClick={() => toggle(product.id)} aria-label="Wishlist"
              className="border border-ink px-5 transition hover:bg-volt">
              <Heart size={20} fill={wished ? 'currentColor' : 'none'} />
            </button>
          </div>
          {added && (
            <Link to="/cart" className="mt-3 inline-block text-sm font-medium underline">
              Lihat keranjang →
            </Link>
          )}
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-2xl font-bold">Produk Lainnya</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  )
}