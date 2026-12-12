import { defineConfig } from 'vite'
export default defineConfig({
  publicDir: false,
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: 'build',
    lib: { entry: 'src/main.jsx', name: 'PesawatEmas', fileName: () => 'game.js', formats: ['iife'] },
    rollupOptions: { output: { assetFileNames: 'game.[ext]' } },
  },
})
