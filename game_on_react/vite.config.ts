import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Critical for itch.io iframe and static asset serving
  base: './',
  server: {
    port: 5174,
    host: true
  }
})

