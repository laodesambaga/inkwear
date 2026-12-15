import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Wishlist() {
  const { ids } = useWishlist()
  // Ubah daftar ID menjadi daftar produk lengkap
  const saved = products.filter((p) => ids.includes(p.id))

  if (saved.length === 0) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
        <Heart size={56} strokeWidth={1} />
        <h1 className="mt-4 font-display text-3xl font-bold">Wishlist masih kosong</h1>
        <p className="mt-1 text-steel">Tekan ikon hati di produk untuk menyimpannya di sini.</p>
        <Link to="/shop" className="mt-6 bg-ink px-6 py-3 font-bold text-paper hover:bg-volt hover:text-ink">Jelajahi Shop</Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Wishlist <span className="text-steel">({saved.length})</span></h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </main>
  )
}