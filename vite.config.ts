import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: './frontend', // Defines frontend/ as the root for Vite
  publicDir: 'public',
  build: {
    outDir: '../dist', // Builds to a dist folder in the project root
    emptyOutDir: true,
  },
  server: {
    port: 5173
  }
});