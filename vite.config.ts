import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    hmr: {
      clientPort: 8080,  // Le client se connecte via nginx sur le port 8080
      path: '/__vite_hmr',
    },
    allowedHosts: ['localhost', 'frontend', 'cesi-shop.local'],
    watch: {
      usePolling: true,  // Pour Docker
    },
  },
})
