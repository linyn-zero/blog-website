import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base works for both:
// - https://linyn-zero.github.io/blog-website/
// - https://linyn.xin/ (custom domain at site root)
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    // Windows 上默认常只绑 [::1]，127.0.0.1 会连不上
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
})
