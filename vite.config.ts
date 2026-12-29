import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths let the same build run at a domain root or under a GitHub Pages subpath.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    sourcemap: false,
  },
})
