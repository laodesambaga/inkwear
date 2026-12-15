import { Outlet } from 'react-router-dom'   // Outlet = "lubang" tempat halaman aktif ditampilkan
import Navbar from './Navbar'
import Footer from './Footer'

// Analogi: Layout itu bingkai foto. Foto (halaman) boleh ganti-ganti, bingkainya tetap.
export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}