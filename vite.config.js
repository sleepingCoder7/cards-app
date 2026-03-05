import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5174, // choose a fixed port to match tunnel
    allowedHosts: true, // allow all hosts (including Cloudflare Tunnel)
    hmr: {
      clientPort: 443, // use 443 for HMR to work over Cloudflare Tunnel
    }
  },
})
