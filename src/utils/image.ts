// Mengecilkan gambar (maks 300px) supaya muat di LocalStorage
export function makeThumbnail(file: File, max = 300): Promise<string | undefined> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)          // alamat sementara untuk membaca file
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height)) // jangan diperbesar
      const canvas = document.createElement('canvas')                  // "kertas gambar" tak terlihat
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)                                         // bebaskan memori
      resolve(canvas.toDataURL('image/png'))                           // hasil: gambar berbentuk teks
    }
    img.onerror = () => { URL.revokeObjectURL(url); resolve(undefined) }
    img.src = url
  })
}