import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
// Trigger restart for theme-change
export default defineConfig({
  plugins: [react()],
})
