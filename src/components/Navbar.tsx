import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/custom-order', label: 'Custom Order' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// Komponen kecil untuk bulatan angka di pojok ikon. Kalau jumlahnya 0, tidak tampil.
function Badge({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center bg-volt px-1 text-[11px] font-bold text-ink">
      {count}
    </span>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { totalQty } = useCart()          // jumlah pcs di keranjang
  const { ids } = useWishlist()           // daftar wishlist

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium pb-1 transition hover:text-ink ${
      isActive ? 'text-ink border-b-2 border-volt' : 'text-steel border-b-2 border-transparent'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-smoke bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          INK<span className="bg-volt px-1">WEAR</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <Link to="/wishlist" aria-label="Wishlist" className="relative">
            <Heart size={20} />
            <Badge count={ids.length} />
          </Link>
          <Link to="/cart" aria-label="Keranjang" className="relative">
            <ShoppingBag size={20} />
            <Badge count={totalQty} />
          </Link>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-smoke bg-paper px-4 py-4 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}
              onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}