import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'   // ← ye line zaroori hai

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),   // ← ye bhi
  ],
})