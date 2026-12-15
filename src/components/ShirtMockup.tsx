import { useState } from 'react'

interface Props {
  productId: string;
  colorName: string;
  color: string;                           // kode hex warna kaos
  view?: 'front' | 'back' | 'detail';      // sudut pandang untuk galeri
  oversized?: boolean;                     // true = kaos digambar lebih lebar
  className?: string;
  hideText?: boolean;
}

const photoFamilies: Record<string, string> = {
  'basic-cotton': 'basic-cotton',
  oversized: 'oversized',
  'premium-cotton': 'premium-cotton',
  komunitas: 'basic-cotton',
  event: 'basic-cotton',
}

const colorSlugs: Record<string, string> = {
  Hitam: 'black',
  Putih: 'white',
  'Abu-abu': 'gray',
  Navy: 'navy',
  Sand: 'sand',
}

// Menentukan apakah warna kaos terang, supaya teks di dada tetap terbaca
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)                    // ubah "#aabbcc" jadi angka
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255      // pisahkan merah, hijau, biru
  return (r * 299 + g * 587 + b * 114) / 1000 > 150       // rumus kecerahan standar
}

export default function ShirtMockup({
  productId,
  colorName,
  color,
  view = 'front',
  oversized = false,
  className = '',
  hideText = false,
}: Props) {
  const [failedImage, setFailedImage] = useState('')
  const family = photoFamilies[productId]
  const colorSlug = colorSlugs[colorName]
  const imageSrc = view !== 'back' && family && colorSlug
    ? `/images/${family}-${colorSlug}-front.jpeg`
    : ''
  const usePhoto = imageSrc !== '' && failedImage !== imageSrc

  if (usePhoto) {
    return (
      <img
        src={imageSrc}
        alt={`Kaos ${colorName}, tampak depan`}
        className={`block object-contain ${view === 'detail' ? 'scale-[1.8]' : ''} ${className}`}
        onError={() => setFailedImage(imageSrc)}
      />
    )
  }

  const textColor = isLight(color) ? '#0a0a0a' : '#fafafa'
  const zoom = view === 'detail' ? 1.8 : 1                 // tampilan detail = di-zoom
  const scaleX = oversized ? zoom * 1.12 : zoom            // oversized = melebar ke samping

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`Mockup kaos ${colorName}, tampak ${view === 'back' ? 'belakang' : 'depan'}`}>
      {/* transform: pindah ke tengah -> skala -> kembalikan, supaya zoom terjadi di pusat */}
      <g transform={`translate(100 100) scale(${scaleX} ${zoom}) translate(-100 -100)`}>
        {/* Badan kaos */}
        <path
          d="M70 20 L40 35 L10 70 L35 90 L55 75 L55 180 L145 180 L145 75 L165 90 L190 70 L160 35 L130 20 Q100 42 70 20 Z"
          fill={color} stroke="#0a0a0a" strokeOpacity="0.2" strokeWidth="1.5"
        />
        {/* Garis kerah */}
        <path d="M70 20 Q100 42 130 20" fill="none" stroke="#0a0a0a" strokeOpacity="0.25" strokeWidth="2" />
        {/* Contoh hasil sablon: kecil di dada (depan), besar di tengah (belakang) */}
        <text
          x="100" y={view === 'back' ? 95 : 62} textAnchor="middle"
          fontFamily="Space Grotesk, sans-serif" fontWeight="700"
          fontSize={view === 'back' ? 18 : 9} fill={textColor} opacity={hideText ? 0 : 1}
        >
          INKWEAR
        </text>
      </g>
    </svg>
  )
}