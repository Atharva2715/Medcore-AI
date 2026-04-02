import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
      '/patients': 'http://localhost:8000',
      '/feed': 'http://localhost:8000',
      '/analyze': 'http://localhost:8000',
      '/dashboard': 'http://localhost:8000'
    }
  }
})
