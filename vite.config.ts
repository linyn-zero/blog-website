import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Custom domain (linyn.xin) serves from site root.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
