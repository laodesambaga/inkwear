import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, FileText, X } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatRupiah } from '../utils/format'
import { PRINT_METHODS, POSITIONS, qtyDiscount, calcCustomUnit } from '../utils/pricing'
import { makeThumbnail } from '../utils/image'
import type { PrintMethod, PrintPosition } from '../types'
import ShirtMockup from '../components/ShirtMockup'

const MAX_MB = 5
const ACCEPT = ['image/png', 'image/jpeg', 'application/pdf']
const inputCls = 'w-full border border-smoke bg-white px-3 py-3 outline-none focus:border-ink'

// Pembungkus kecil: label + isi + pesan error merah, dipakai berulang
function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <span className="mb-1 block text-sm font-bold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </div>
  )
}

export default function CustomOrder() {
  const navigate = useNavigate()
  const { addItem } = useCart()

  // ----- state: semua isian form -----
  const [name, setName] = useState('')
  const [wa, setWa] = useState('')
  const [productId, setProductId] = useState(products[0].id)
  const [colorName, setColorName] = useState('')          // kosong = pakai warna pertama produk
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [method, setMethod] = useState<PrintMethod>('plastisol')
  const [position, setPosition] = useState<PrintPosition>('front')
  const [note, setNote] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState('')
  const [view, setView] = useState<'front' | 'back'>('front')
  const [submitted, setSubmitted] = useState(false)       // error baru ditampilkan setelah tombol ditekan

  // Bebaskan memori preview lama setiap preview berganti / halaman ditutup
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl) }, [previewUrl])

  // ----- nilai turunan (dihitung ulang tiap render) -----
  const product = products.find((p) => p.id === productId)!
  const color = product.colors.find((c) => c.name === colorName) ?? product.colors[0]
  const shownView = position === 'both' ? view : position   // sisi yang sedang dipreview
  const validQty = Number.isInteger(qty) && qty >= 1 && qty <= 999
  const safeQty = validQty ? qty : 1
  const unit = calcCustomUnit(product.price, method, position, safeQty)
  const discount = qtyDiscount(safeQty)
  const total = validQty ? unit * qty : 0

  // ----- validasi -----
  const errors = {
    name: name.trim().length < 3 ? 'Nama minimal 3 huruf' : '',
    wa: /^(\+62|62|0)8\d{8,11}$/.test(wa.replace(/[\s-]/g, ''))
      ? '' : 'Nomor WhatsApp tidak valid (contoh: 081234567890)',
    qty: validQty ? '' : 'Jumlah harus 1 sampai 999',
    file: uploadError || (file ? '' : 'Desain wajib diunggah'),
  }
  const hasError = Object.values(errors).some(Boolean)
  const show = (msg: string) => (submitted ? msg : '')    // tampilkan error hanya setelah submit

  // ----- upload -----
  const onFile = (f?: File) => {
    if (!f) return
    if (!ACCEPT.includes(f.type)) return setUploadError('Format harus PNG, JPG, atau PDF')
    if (f.size > MAX_MB * 1024 * 1024) return setUploadError(`Ukuran maksimal ${MAX_MB} MB`)
    setUploadError('')
    setFile(f)
    setPreviewUrl(f.type.startsWith('image/') ? URL.createObjectURL(f) : null) // PDF tidak punya preview gambar
  }
  const removeFile = () => { setFile(null); setPreviewUrl(null); setUploadError('') }

  // ----- kirim ke keranjang -----
  const submit = async (goTo: string) => {
    setSubmitted(true)
    if (hasError) return                                  // berhenti kalau masih ada error
    const preview = file && file.type.startsWith('image/') ? await makeThumbnail(file) : undefined
    addItem({
      productId, color: color.name, size, qty,
      custom: {
        id: `c-${Date.now().toString(36)}`, method, position,
        fileName: file!.name, preview, note: note.trim(),
        customerName: name.trim(), whatsapp: wa.trim(),
      },
    })
    navigate(goTo)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Custom Order</h1>
      <p className="mt-1 text-steel">Upload desainmu, pilih metode sablon, harga langsung terhitung.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {/* ================= FORM ================= */}
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nama pelanggan" error={show(errors.name)}>
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </Field>
            <Field label="Nomor WhatsApp" error={show(errors.wa)}>
              <input value={wa} onChange={(e) => setWa(e.target.value)} inputMode="tel"
                placeholder="08xxxxxxxxxx" className={inputCls} />
            </Field>
          </div>

          <Field label="Jenis kaos">
            <select value={productId} className={inputCls}
              onChange={(e) => { setProductId(e.target.value); setColorName('') }}>   {/* ganti produk -> reset warna */}
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({formatRupiah(p.price)})</option>
              ))}
            </select>
          </Field>

          <Field label={`Warna: ${color.name}`}>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <button key={c.name} onClick={() => setColorName(c.name)} title={c.name} aria-label={c.name}
                  className={`h-9 w-9 rounded-full border-2 ${color.name === c.name ? 'border-ink ring-2 ring-volt ring-offset-2' : 'border-smoke'}`}
                  style={{ background: c.hex }} />
              ))}
            </div>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ukuran">
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} onClick={() => setSize(s)}
                    className={`h-10 w-12 border text-sm font-bold ${size === s ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white hover:border-ink'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Jumlah pesanan (pcs)" error={show(errors.qty)}>
              <input type="number" min={1} max={999} value={qty || ''}
                onChange={(e) => setQty(Number(e.target.value))} className={inputCls} />
            </Field>
          </div>

          <Field label="Metode sablon">
            <div className="grid gap-2 sm:grid-cols-2">
              {(Object.keys(PRINT_METHODS) as PrintMethod[]).map((k) => (
                <button key={k} onClick={() => setMethod(k)}
                  className={`border p-3 text-left text-sm transition ${method === k ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white hover:border-ink'}`}>
                  <b>{PRINT_METHODS[k].label}</b> <span className="opacity-70">+{formatRupiah(PRINT_METHODS[k].price)}/sisi</span>
                  <br /><span className="opacity-70">{PRINT_METHODS[k].desc}</span>
                </button>
              ))}
            </div>
          </Field>

          <Field label="Posisi desain">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(POSITIONS) as PrintPosition[]).map((k) => (
                <button key={k} onClick={() => setPosition(k)}
                  className={`border px-4 py-2 text-sm font-bold ${position === k ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white hover:border-ink'}`}>
                  {POSITIONS[k].label}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Upload desain (PNG, JPG, PDF, maks 5 MB)" error={show(errors.file)}>
            {file ? (
              <div className="flex items-center justify-between border border-ink bg-white p-3">
                <span className="flex items-center gap-2 text-sm"><FileText size={18} /> {file.name}</span>
                <button onClick={removeFile} aria-label="Hapus file"><X size={18} /></button>
              </div>
            ) : (
              // <label> membungkus input tersembunyi: klik area ini = membuka dialog pilih file
              <label className="flex cursor-pointer flex-col items-center gap-2 border-2 border-dashed border-smoke bg-white p-8 text-sm text-steel hover:border-ink">
                <UploadCloud size={28} />
                Klik untuk memilih file desain
                <input type="file" accept=".png,.jpg,.jpeg,.pdf" className="hidden"
                  onChange={(e) => onFile(e.target.files?.[0])} />
              </label>
            )}
          </Field>

          <Field label="Catatan tambahan (opsional)">
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3}
              placeholder="Contoh: logo di dada kiri, ukuran 8 cm" className={inputCls} />
          </Field>
        </div>

        {/* ================= PREVIEW + RINGKASAN ================= */}
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="bg-smoke p-8">
            {/* relative hanya membungkus SVG, jadi posisi desain akurat terhadap kaos */}
            <div className="relative">
              <ShirtMockup productId={product.id} colorName={color.name} color={color.hex} view={shownView} oversized={product.fit === 'oversized'}
                hideText={!!previewUrl} className="w-full" />
              {previewUrl && (
                <img src={previewUrl} alt="Preview desain"
                  className={`pointer-events-none absolute object-contain ${
                    shownView === 'back' ? 'left-[30%] top-[22%] h-[40%] w-[40%]' : 'left-[36%] top-[24%] h-[28%] w-[28%]'
                  }`} />
              )}
            </div>
            {file && !previewUrl && (
              <p className="mt-3 text-center text-xs text-steel">File PDF tidak bisa dipratinjau di kaos. Tim kami cek manual.</p>
            )}
          </div>

          {position === 'both' && (
            <div className="grid grid-cols-2 gap-2">
              {(['front', 'back'] as const).map((v) => (
                <button key={v} onClick={() => setView(v)}
                  className={`border py-2 text-sm font-bold ${view === v ? 'border-ink bg-ink text-paper' : 'border-smoke bg-white'}`}>
                  {v === 'front' ? 'Lihat Depan' : 'Lihat Belakang'}
                </button>
              ))}
            </div>
          )}

          <div className="border border-ink bg-white p-6">
            <h2 className="font-display text-xl font-bold">Ringkasan Pesanan</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-steel">Kaos</dt><dd>{product.name}</dd></div>
              <div className="flex justify-between"><dt className="text-steel">Warna / Ukuran</dt><dd>{color.name} / {size}</dd></div>
              <div className="flex justify-between"><dt className="text-steel">Jumlah</dt><dd>{validQty ? qty : '-'} pcs</dd></div>
              <div className="flex justify-between"><dt className="text-steel">Sablon</dt><dd>{PRINT_METHODS[method].label}, {POSITIONS[position].label}</dd></div>
              <div className="flex justify-between"><dt className="text-steel">Harga per pcs</dt><dd>{formatRupiah(unit)}</dd></div>
              {discount > 0 && (
                <div className="flex justify-between"><dt className="text-steel">Diskon jumlah</dt><dd>{discount * 100}%</dd></div>
              )}
            </dl>
            <p className="mt-3 text-xs text-steel">Diskon jumlah: 12+ pcs 10%, 24+ pcs 15%, 50+ pcs 20%.</p>
            <div className="mt-4 flex justify-between border-t border-smoke pt-4 font-display text-lg font-bold">
              <span>Estimasi total</span><span>{formatRupiah(total)}</span>
            </div>

            {submitted && hasError && (
              <p className="mt-3 text-sm text-red-600">Periksa lagi isian yang bertanda merah.</p>
            )}
            <button onClick={() => submit('/checkout')}
              className="mt-4 w-full bg-ink py-4 font-display font-bold text-paper transition hover:bg-volt hover:text-ink">
              Lanjut ke Checkout
            </button>
            <button onClick={() => submit('/cart')}
              className="mt-2 w-full border border-ink py-3 text-sm font-bold transition hover:bg-volt">
              Tambah ke Keranjang
            </button>
          </div>
        </aside>
      </div>
    </main>
  )
}