import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base works for both:
// - https://linyn-zero.github.io/blog-website/
// - https://linyn.xin/ (custom domain at site root)
export default defineConfig({
  plugins: [react()],
  base: './',
})
