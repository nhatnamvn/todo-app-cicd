import { defineConfig, configDefaults } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Cấu hình Vite tích hợp Vitest; loại bỏ thư mục e2e/ để Vitest không chạy nhầm test Playwright
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    exclude: [...configDefaults.exclude, 'e2e/**'],
  },
})
