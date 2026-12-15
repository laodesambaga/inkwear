// Satu pilihan warna: nama untuk ditampilkan, hex untuk mewarnai
export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  fit: 'regular' | 'oversized';
  colors: ProductColor[];
  sizes: string[];
  description: string;
  material: string;
  leadTimeDays: string;
}

// Satu baris item di keranjang (dipakai di Tahap 4)
export interface CartItem {
  productId: string;
  color: string;
  size: string;
  qty: number;
  custom?: CustomDesign;   // diisi hanya kalau item berasal dari Custom Order
}

export type OrderStatus = 'Menunggu Pembayaran' | 'Diproses' | 'Dikirim' | 'Selesai';

export type PrintMethod = 'plastisol' | 'rubber' | 'dtf' | 'polyflex';
export type PrintPosition = 'front' | 'back' | 'both';

// Data khusus pesanan sablon custom
export interface CustomDesign {
  id: string;             // pembeda antar pesanan custom
  method: PrintMethod;
  position: PrintPosition;
  fileName: string;
  preview?: string;       // thumbnail gambar (kosong kalau file PDF)
  note: string;
  customerName: string;
  whatsapp: string;
}

export type PaymentMethod = 'bank' | 'ewallet' | 'cod';

export interface Customer {
  name: string;
  whatsapp: string;
  email: string;
  address: string;
  note: string;
}

// Satu baris barang di pesanan. Nama dan harga DISALIN (snapshot) saat checkout,
// jadi kalau harga katalog berubah nanti, pesanan lama tidak ikut berubah.
export interface OrderLine {
  name: string;
  color: string;
  size: string;
  qty: number;
  unitPrice: number;
  detail?: string;       // keterangan sablon untuk item custom
}

export interface Order {
  id: string;
  createdAt: string;     // waktu dalam format ISO
  customer: Customer;
  payment: PaymentMethod;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  voucher?: string;
  status: OrderStatus;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}