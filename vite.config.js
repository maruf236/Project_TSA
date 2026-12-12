import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development the browser talks to Vite (port 5173) and Vite forwards /api to the Flask backend,
// so there are no CORS problems. Change the target if your backend runs elsewhere.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4000', '/health': 'http://localhost:4000' },
  },
  preview: { proxy: { '/api': 'http://localhost:4000', '/health': 'http://localhost:4000' } },   // `npm run preview` tests the production build against the local backend
  build: { sourcemap: false },                                                                     // do not publish the readable source
})
