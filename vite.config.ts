import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  publicDir: 'public',
  test: {
    setupFiles: ['./tests/setup.ts'],
    environmentOptions: {
      jsdom: {
        // Origin potrzebny do użytecznego localStorage w testach motywu.
        // (Trwałość wyboru testuje tests/setup.ts — stub na granicy systemu,
        // bo w Node 26 localStorage bywa wyłączony bez --localstorage-file.)
        url: 'http://localhost:5173/',
      },
    },
  },
})
