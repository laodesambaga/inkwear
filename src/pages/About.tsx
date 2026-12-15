import { Link } from 'react-router-dom'
import { Target, Rocket, Heart, ShieldCheck, Palette, Users } from 'lucide-react'

const missions = [
  'Membuat sablon kaos custom mudah diakses siapa saja, dari satu pcs sampai partai besar.',
  'Menjaga kualitas bahan dan hasil cetak yang awet dan konsisten.',
  'Memberi harga transparan lewat estimasi otomatis sebelum pelanggan memesan.',
  'Mendukung komunitas dan brand lokal tumbuh lewat produk yang rapi dan tepat waktu.',
]

const reasons = [
  { icon: Palette, title: 'Desain bebas', desc: 'Kamu yang menentukan desain, kami yang mencetak.' },
  { icon: ShieldCheck, title: 'Kualitas terjaga', desc: 'Cotton combed pilihan dan pengecekan sebelum kirim.' },
  { icon: Users, title: 'Untuk semua kebutuhan', desc: 'Satuan, komunitas, event, hingga perusahaan.' },
]

export default function About() {
  return (
    <main>
      <section className="bg-ink py-20 text-paper">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-xs font-bold uppercase tracking-widest text-volt">Tentang Kami</p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-tight">
            Dari ide kecil jadi <span className="bg-volt px-2 text-ink">kaos nyata.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-smoke/80">
            INKWEAR lahir dari kebutuhan sederhana: memesan kaos dengan desain sendiri seharusnya tidak ribet.
            Kami layanan sablon kaos custom berbasis online untuk mahasiswa, komunitas, brand clothing lokal,
            dan perusahaan. Pilih kaos, unggah desain, lihat harga langsung, lalu kami yang mengerjakan.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl gap-6 px-4 py-16 md:grid-cols-2">
        <div className="border border-smoke bg-white p-6">
          <Target className="mb-3" />
          <h2 className="font-display text-xl font-bold">Visi</h2>
          <p className="mt-2 text-sm text-steel">
            Menjadi layanan sablon kaos custom online yang paling dipercaya anak muda dan komunitas di Indonesia.
          </p>
        </div>
        <div className="border border-smoke bg-white p-6">
          <Rocket className="mb-3" />
          <h2 className="font-display text-xl font-bold">Misi</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-steel">
            {missions.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="font-display text-3xl font-bold">Kenapa memilih INKWEAR?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <div key={title}>
                <span className="mb-3 inline-flex h-12 w-12 items-center justify-center bg-ink text-volt"><Icon size={22} /></span>
                <h3 className="font-display font-bold">{title}</h3>
                <p className="mt-1 text-sm text-steel">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-volt py-12 text-center">
        <Heart className="mx-auto mb-2" />
        <p className="font-display text-2xl font-bold">Siap bikin kaos pertamamu?</p>
        <Link to="/custom-order" className="mt-4 inline-block bg-ink px-6 py-3 font-bold text-paper hover:bg-paper hover:text-ink">
          Start Customizing
        </Link>
      </section>
    </main>
  )
}