import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // relativní cesty, aby aplikace fungovala i v podsložce (např. GitHub Pages)
  base: './',
})
