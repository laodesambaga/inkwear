import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Check } from 'lucide-react'
import type { Product } from '../types'
import { formatRupiah } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import ShirtMockup from './ShirtMockup'

export default function ProductCard({ product: p }: { product: Product }) {
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const [added, setAdded] = useState(false)   // true selama 1,5 detik setelah klik tambah
  const wished = has(p.id)

  const quickAdd = () => {
    addItem({ productId: p.id, color: p.colors[0].name, size: 'M', qty: 1 })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)   // kembalikan tampilan tombol setelah 1,5 detik
  }

  return (
    // relative = patokan posisi untuk tombol hati yang diletakkan absolute di pojok
    <article className="group relative flex flex-col border border-smoke bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <button onClick={() => toggle(p.id)} aria-label="Wishlist"
        className="absolute right-3 top-3 z-10 bg-white/90 p-2 transition hover:bg-volt">
        <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/product/${p.id}`} className="block bg-smoke p-6 transition group-hover:bg-volt/40">
        <ShirtMockup productId={p.id} colorName={p.colors[0].name} color={p.colors[0].hex} oversized={p.fit === 'oversized'} className="w-full" />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-bold uppercase tracking-widest text-steel">{p.category}</p>
        <h3 className="font-display text-lg font-bold">{p.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-steel">{p.description}</p>

        <div className="mt-3 flex items-center gap-2">
          {p.colors.map((c) => (
            <span key={c.name} title={c.name}
              className="h-4 w-4 rounded-full border border-smoke" style={{ background: c.hex }} />
          ))}
        </div>
        <p className="mt-2 text-xs text-steel">Ukuran: {p.sizes.join(', ')}</p>

        <div className="mt-auto pt-4">
          <p className="font-display text-lg font-bold">{formatRupiah(p.price)}</p>
          <div className="mt-3 flex gap-2">
            <Link to={`/product/${p.id}`}
              className="flex-1 bg-ink px-4 py-2 text-center text-sm font-bold text-paper transition hover:bg-volt hover:text-ink">
              Detail
            </Link>
            <button onClick={quickAdd}
              title="Tambah ke keranjang (warna pertama, ukuran M)"
              className="flex items-center gap-1 border border-ink px-3 py-2 text-sm font-bold transition hover:bg-volt">
              {added ? <Check size={16} /> : <ShoppingBag size={16} />}
              {added ? 'Masuk' : 'Tambah'}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}