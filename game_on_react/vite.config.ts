import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Critical for itch.io iframe and static asset serving
  base: './',
  server: {
    port: 5175,
    host: true
  }
})

