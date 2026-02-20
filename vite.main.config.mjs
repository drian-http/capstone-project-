import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig({
  build: {
    rollupOptions: {
      external: [
        'koffi',
        'serialport',
        '@serialport/bindings-cpp',
        'better-sqlite3',
        'sql.js',
        'electron',
        'electron-squirrel-startup'
      ]
    }
  }
});
