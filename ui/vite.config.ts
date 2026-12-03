import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Library build loaded by the Kiro Crew dashboard. React, lucide-react and the
// app SDK are provided by the host import map, so they stay external.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/App.tsx',
      formats: ['es'],
      fileName: () => 'index.mjs',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react', /^@kirocrew\/app-sdk/],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})
