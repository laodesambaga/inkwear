import { Link } from 'react-router-dom'
import { Mail, MessageCircle, MapPin } from 'lucide-react'
import InstagramIcon from './InstagramIcon'

export default function Footer() {
  return (
    <footer className="bg-ink text-smoke">
      {/* grid: 1 kolom di mobile, 4 kolom di desktop */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold text-paper">
            INK<span className="bg-volt px-1 text-ink">WEAR</span>
          </p>
          <p className="mt-3 text-sm text-steel">
            Layanan sablon kaos custom online. Desainmu, cetakan kami.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-display font-bold text-paper">Menu</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-volt">Shop</Link></li>
            <li><Link to="/custom-order" className="hover:text-volt">Custom Order</Link></li>
            <li><Link to="/about" className="hover:text-volt">About</Link></li>
            <li><Link to="/contact" className="hover:text-volt">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display font-bold text-paper">Bantuan</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/orders" className="hover:text-volt">Status Pesanan</Link></li>
            <li><Link to="/wishlist" className="hover:text-volt">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-volt">Keranjang</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display font-bold text-paper">Kontak</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MessageCircle size={16} />
              <a href="https://wa.me/6285885208059?text=Halo%20INKWEAR%2C%20saya%20mau%20tanya%20soal%20custom%20order"
                target="_blank" rel="noreferrer" className="hover:text-volt">
                0858-8520-8059
              </a>
            </li>
            <li className="flex items-center gap-2"><Mail size={16} /> halo@inkwear.id</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> Tangerang Selatan, Banten</li>
            <li className="flex items-center gap-2 text-steel">
              <InstagramIcon size={16} />
              <span>Instagram: <a href="https://instagram.com/inkwear_id" target="_blank" rel="noreferrer" className="hover:text-volt">@inkwear_id</a></span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-steel">
        © 2026 INKWEAR. Website fiktif untuk tugas Digital Entrepreneurship.
      </div>
    </footer>
  )
}