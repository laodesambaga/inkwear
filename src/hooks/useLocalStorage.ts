import { useEffect, useState } from 'react'

// Seperti useState biasa, tapi nilainya otomatis disimpan ke LocalStorage
export function useLocalStorage<T>(key: string, initial: T) {
  // Fungsi di dalam useState hanya dijalankan SEKALI, saat komponen pertama muncul
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)            // ambil teks yang tersimpan
      return raw ? (JSON.parse(raw) as T) : initial    // ada -> ubah jadi data; tidak ada -> pakai nilai awal
    } catch {
      return initial                                   // kalau datanya rusak, jangan crash
    }
  })

  // Setiap value berubah, simpan ulang ke LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value)) // LocalStorage hanya bisa simpan teks, jadi diubah ke JSON
    } catch {
      /* penyimpanan penuh atau diblokir: abaikan */
    }
  }, [key, value])

  return [value, setValue] as const
}