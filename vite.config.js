import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' + hash routing => the production build works from any folder
// (root domain, sub-folder or even opened straight from disk).
export default defineConfig({
  base: './',
  plugins: [react()],
})
