import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  build: {
    emptyOutDir: false,
    lib: {
      entry: fileURLToPath(new URL('./bundle.js', import.meta.url)),
      name: 'iiNe',
      formats: ['es', 'umd'],
      fileName: format => format === 'es' ? 'iine.js' : 'iine.umd.cjs'
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: { vue: 'Vue' }
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
