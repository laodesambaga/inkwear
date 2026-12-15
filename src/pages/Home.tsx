import { Link } from 'react-router-dom'
import {
  ArrowRight, Shirt, Package, Users, CalendarDays,
  Palette, Clock, ShieldCheck, Truck, Star,
} from 'lucide-react'
import { formatRupiah } from '../utils/format'
import { products } from '../data/products'          // BARU: data produk asli
import ShirtMockup from '../components/ShirtMockup'  // BARU: gambar kaos SVG

const services = [
  { icon: Shirt, title: 'Custom Satuan', desc: 'Satu kaos pun kami layani.' },
  { icon: Package, title: 'Partai Besar', desc: 'Harga turun makin banyak jumlahnya.' },
  { icon: Users, title: 'Kaos Komunitas', desc: 'Seragam kompak untuk komunitasmu.' },
  { icon: CalendarDays, title: 'Kaos Event', desc: 'Panitia, acara, dan organisasi.' },
]

// (array "featured" sudah DIHAPUS, diganti data dari products.ts)

const whyUs = [
  { icon: Palette, title: 'Desain Bebas', desc: 'Upload desainmu sendiri, kami cetak.' },
  { icon: Clock, title: 'Pengerjaan Cepat', desc: 'Estimasi 3–7 hari kerja.' },
  { icon: ShieldCheck, title: 'Bahan Premium', desc: 'Cotton combed, sablon awet.' },
  { icon: Truck, title: 'Kirim ke Seluruh Indonesia', desc: 'Aman sampai tujuan.' },
]

const steps = [
  'Pilih kaos atau buka Custom Order',
  'Upload desain dan tentukan ukuran',
  'Cek ringkasan dan checkout',
  'Kaos dikerjakan lalu dikirim',
]

const testimonials = [
  { name: 'Rina, Mahasiswi', text: 'Hasil sablonnya rapi, warnanya tajam. Dipakai satu angkatan!' },
  { name: 'Bayu, Ketua Komunitas', text: 'Order 40 pcs lancar, estimasi harganya jelas dari awal.' },
  { name: 'Dita, Owner Clothing Lokal', text: 'Kualitas bahan konsisten, cocok buat brand saya.' },
]

export default function Home() {
  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-block border border-volt px-3 py-1 text-xs font-bold uppercase tracking-widest text-volt">
              Custom Apparel Studio
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl md:text-7xl">
              YOUR DESIGN,<br />
              OUR <span className="bg-volt px-2 text-ink">PRINT.</span>
            </h1>
            <p className="mt-6 max-w-md text-smoke/80">
              Sablon kaos custom satuan sampai partai besar. Pilih bahan, upload desain,
              lihat estimasi harga langsung.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop"
                className="inline-flex items-center gap-2 bg-volt px-6 py-3 font-display font-bold text-ink transition hover:bg-paper">
                Explore Collection <ArrowRight size={18} />
              </Link>
              <Link to="/custom-order"
                className="inline-flex items-center gap-2 border border-paper px-6 py-3 font-display font-bold transition hover:bg-paper hover:text-ink">
                Start Customizing
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex h-64 w-64 rotate-3 items-center justify-center border-2 border-volt bg-white/5 transition duration-500 hover:rotate-0 sm:h-80 sm:w-80 md:h-96 md:w-96">
              <Shirt size={200} strokeWidth={1} className="text-volt" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== KATEGORI LAYANAN ===== */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="font-display text-3xl font-bold">Layanan Kami</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, desc }) => (
            <Link key={title} to="/custom-order"
              className="group border border-smoke bg-white p-6 transition hover:-translate-y-1 hover:border-ink hover:shadow-lg">
              <Icon className="mb-4 transition group-hover:text-ink" />
              <h3 className="font-display font-bold">{title}</h3>
              <p className="mt-1 text-sm text-steel">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== PRODUK UNGGULAN (BAGIAN YANG BERUBAH) ===== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold">Produk Unggulan</h2>
            <Link to="/shop" className="text-sm font-medium underline hover:text-steel">Lihat semua</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group">
                <div className="bg-smoke p-6 transition group-hover:bg-volt">
                  <ShirtMockup
                    productId={p.id}
                    colorName={p.colors[0].name}
                    color={p.colors[0].hex}
                    oversized={p.fit === 'oversized'}
                    className="w-full"
                  />
                </div>
                <h3 className="mt-3 font-display font-bold">{p.name}</h3>
                <p className="text-sm text-steel">{formatRupiah(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== KEUNGGULAN ===== */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="font-display text-3xl font-bold">Kenapa INKWEAR?</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map(({ icon: Icon, title, desc }) => (
            <div key={title}>
              <span className="mb-3 inline-flex h-12 w-12 items-center justify-center bg-ink text-volt">
                <Icon size={22} />
              </span>
              <h3 className="font-display font-bold">{title}</h3>
              <p className="mt-1 text-sm text-steel">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CARA PESAN ===== */}
      <section className="bg-ink py-20 text-paper">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold">Cara Pesan</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s} className="border-t-2 border-volt pt-4">
                <p className="font-display text-4xl font-bold text-volt">0{i + 1}</p>
                <p className="mt-2 text-sm text-smoke">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONI ===== */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="font-display text-3xl font-bold">Kata Pelanggan</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="border border-smoke bg-white p-6">
              <div className="mb-3 flex gap-1 text-ink">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <blockquote className="text-sm">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-xs font-bold text-steel">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ===== BANNER PROMO ===== */}
      <section className="bg-volt">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
          <div>
            <p className="font-display text-2xl font-bold text-ink">DISKON 15% UNTUK ORDER 24+ PCS</p>
            <p className="text-sm text-ink/70">Gunakan kode <b>INKWEAR15</b> saat checkout.</p>
          </div>
          <Link to="/custom-order"
            className="bg-ink px-6 py-3 font-display font-bold text-paper transition hover:bg-paper hover:text-ink">
            Pesan Sekarang
          </Link>
        </div>
      </section>
    </main>
  )
}