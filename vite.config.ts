import { defineConfig } from 'vite'            // fungsi bantu untuk menulis config Vite
import react from '@vitejs/plugin-react'       // plugin supaya Vite paham React
import tailwindcss from '@tailwindcss/vite'    // plugin supaya Vite paham Tailwind

export default defineConfig({
  plugins: [react(), tailwindcss()],           // daftarkan kedua plugin
})