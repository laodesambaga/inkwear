import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart, lineKey, unitPriceOf } from '../context/CartContext'
import { products } from '../data/products'
import { formatRupiah } from '../utils/format'
import { calcShipping, FREE_SHIPPING_MIN, PRINT_METHODS, POSITIONS } from '../utils/pricing'
import ShirtMockup from '../components/ShirtMockup'

export default function Cart() {
  const { items, updateQty, removeItem, clearCart, totalQty, subtotal } = useCart()
  const shipping = calcShipping(subtotal)
  const total = subtotal + shipping

  // Keranjang kosong -> tampilan khusus dengan ajakan belanja
  if (items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
        <ShoppingBag size={56} strokeWidth={1} />
        <h1 className="mt-4 font-display text-3xl font-bold">Keranjangmu masih kosong</h1>
        <p className="mt-1 text-steel">Yuk pilih kaos dulu atau buat desain custom.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/shop" className="bg-ink px-6 py-3 font-bold text-paper hover:bg-volt hover:text-ink">Ke Shop</Link>
          <Link to="/custom-order" className="border border-ink px-6 py-3 font-bold hover:bg-volt">Custom Order</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-end justify-between">
        <h1 className="font-display text-4xl font-bold">Keranjang <span className="text-steel">({totalQty} item)</span></h1>
        <button onClick={clearCart} className="text-sm text-steel underline hover:text-ink">Kosongkan</button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* ===== Daftar item ===== */}
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => {
            const product = products.find((p) => p.id === item.productId)
            if (!product) return null   // produk sudah dihapus dari katalog -> lewati
            const hex = product.colors.find((c) => c.name === item.color)?.hex ?? product.colors[0].hex

            return (
              <div key={lineKey(item)}
                className="flex gap-4 border border-smoke bg-white p-4">
                <Link to={`/product/${product.id}`} className="h-24 w-24 shrink-0 bg-smoke p-2">
                  <ShirtMockup productId={product.id} colorName={item.color} color={hex} oversized={product.fit === 'oversized'} className="w-full" />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold">{product.name}</h3>
                      <p className="text-sm text-steel">{item.color} · {item.size}</p>
                        {item.custom && (
                          <p className="mt-1 text-xs text-steel">
                            Custom · {PRINT_METHODS[item.custom.method].label} · {POSITIONS[item.custom.position].label}
                            <br />Desain: {item.custom.fileName}
                          </p>
                        )}
                    </div>
                    <button onClick={() => removeItem(item)} aria-label="Hapus"
                      className="self-start p-1 text-steel hover:text-ink"><Trash2 size={18} /></button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center border border-smoke">
                      <button onClick={() => updateQty(item, item.qty - 1)} className="p-2 hover:bg-smoke" aria-label="Kurangi"><Minus size={14} /></button>
                      <span className="w-10 text-center text-sm font-bold">{item.qty}</span>
                      <button onClick={() => updateQty(item, item.qty + 1)} className="p-2 hover:bg-smoke" aria-label="Tambah"><Plus size={14} /></button>
                    </div>
                    <p className="font-bold">{formatRupiah(unitPriceOf(item) * item.qty)}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ===== Ringkasan ===== */}
        <aside className="h-fit border border-ink bg-white p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold">Ringkasan</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-steel">Subtotal</dt><dd>{formatRupiah(subtotal)}</dd></div>
            <div className="flex justify-between">
              <dt className="text-steel">Ongkir (simulasi)</dt>
              <dd>{shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</dd>
            </div>
          </dl>
          {shipping > 0 && (
            <p className="mt-3 bg-volt/30 p-2 text-xs">
              Tambah {formatRupiah(FREE_SHIPPING_MIN - subtotal)} lagi untuk gratis ongkir.
            </p>
          )}
          <div className="mt-4 flex justify-between border-t border-smoke pt-4 font-display text-lg font-bold">
            <span>Total</span><span>{formatRupiah(total)}</span>
          </div>
          <Link to="/checkout"
            className="mt-6 block bg-ink py-4 text-center font-display font-bold text-paper transition hover:bg-volt hover:text-ink">
            Lanjut Checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm underline">Lanjut belanja</Link>
        </aside>
      </div>
    </main>
  )
}