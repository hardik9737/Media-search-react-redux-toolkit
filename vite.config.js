import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: "/Media-search-react-redux-toolkit/",
  plugins: [react(),
  tailwindcss()],
})
