import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Split stable vendor libraries into separate cacheable chunks
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/')
          if (!norm.includes('node_modules')) return undefined
          if (
            norm.includes('/react-router') ||
            norm.includes('/react/') ||
            norm.includes('/react-dom/')
          ) {
            return 'vendor-react'
          }
          if (
            norm.includes('react-hook-form') ||
            norm.includes('@hookform/resolvers') ||
            norm.includes('/zod/')
          ) {
            return 'vendor-forms'
          }
          if (norm.includes('@phosphor-icons')) {
            return 'vendor-icons'
          }
          return undefined
        },
      },
    },
  },
})
