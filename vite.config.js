import { defineConfig } from 'vite';
import { resolve } from 'path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  base: '/', // Root-relative paths ensure both / and /homecoming/ load shared assets cleanly
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        homecoming: resolve(__dirname, 'homecoming/index.html')
      },
      output: {
        manualChunks: {
          lucide: ['lucide']
        }
      }
    }
  }
});
