// Mengubah angka 85000 menjadi teks "Rp 85.000"
export const formatRupiah = (n: number) =>
  new Intl.NumberFormat('id-ID', {        // Intl = fitur bawaan browser untuk format angka lokal
    style: 'currency',                    // tampilkan sebagai mata uang
    currency: 'IDR',                      // Rupiah
    maximumFractionDigits: 0,             // tanpa koma desimal
  }).format(n)