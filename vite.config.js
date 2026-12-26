import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // node-llama-cpp must never be bundled into the renderer bundle.
  optimizeDeps: { exclude: ['node-llama-cpp'] },
  build: { rollupOptions: { external: ['node-llama-cpp'] } }
})
