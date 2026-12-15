import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

// Daftar kategori dibuat otomatis dari data, jadi tidak perlu ditulis manual
const categories = ['Semua', ...new Set(products.map((p) => p.category))]

export default function Shop() {
  const [query, setQuery] = useState('')            // isi kotak pencarian
  const [category, setCategory] = useState('Semua') // kategori yang sedang dipilih

  // useMemo = "catat hasil hitungan". Daftar hanya dihitung ulang kalau query/category berubah.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()            // trim buang spasi, lowercase agar tidak peka huruf besar
    return products.filter((p) => {
      const matchCategory = category === 'Semua' || p.category === category
      const matchQuery = p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      return matchCategory && matchQuery            // lolos hanya kalau KEDUA syarat terpenuhi
    })
  }, [query, category])

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Shop</h1>
      <p className="mt-1 text-steel">Pilih kaos dasar, lalu sablon sesuai desainmu.</p>

      {/* Kotak pencarian */}
      <div className="relative mt-8 max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}   // setiap ketikan memperbarui state -> daftar ikut berubah
          placeholder="Cari produk..."
          className="w-full border border-smoke bg-white py-3 pl-10 pr-3 outline-none focus:border-ink"
        />
      </div>

      {/* Chip kategori */}
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)}
            className={`border px-4 py-1.5 text-sm font-medium transition ${
              category === c ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white hover:border-ink'
            }`}>
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-steel">{filtered.length} produk ditemukan</p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        // Tampilan saat tidak ada hasil, dengan tombol reset yang berfungsi
        <div className="mt-10 border border-dashed border-smoke p-10 text-center">
          <p className="font-display text-xl font-bold">Produk tidak ditemukan</p>
          <button onClick={() => { setQuery(''); setCategory('Semua') }}
            className="mt-4 bg-ink px-5 py-2 text-sm font-bold text-paper hover:bg-volt hover:text-ink">
            Reset pencarian
          </button>
        </div>
      )}
    </main>
  )
}