import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 1. Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          // 2. Use the variable from .env, or fall back to 5001
          target: env.VITE_API_BASE_URL || 'http://localhost:5001', 
          changeOrigin: true,
          secure: false,
        }
      }
    }
  }
})