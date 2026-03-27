import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev server port (default 5173); 3000 matches backend CORS in Program.cs.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
})
