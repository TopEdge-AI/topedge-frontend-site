import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  server: { port: 5195, strictPort: true, host: '127.0.0.1', open: false, hmr: false, fs: { allow: ['../..'] } },
});
