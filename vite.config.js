import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/reactjs_006/',
  build: {
    sourcemap: false, // Prevents users from reverse-engineering your exact React source code
  }
  
})
