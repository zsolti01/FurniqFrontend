import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ['://furniqproject.com', 'furniqproject.com', 'combinations-hrs-expanded-bean.trycloudflare.com', 'ctrl-pipe-priest-requirement.trycloudflare.com']
  }
})
