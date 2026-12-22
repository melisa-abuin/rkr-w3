import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@/assets': resolve(__dirname, '../../packages/gauss/src/assets'),
      '@/components': resolve(__dirname, '../../packages/gauss/src/components'),
      '@/constants': resolve(__dirname, '../../packages/gauss/src/constants'),
      '@/hooks': resolve(__dirname, '../../packages/gauss/src/hooks'),
      '@/interfaces': resolve(__dirname, '../../packages/gauss/src/interfaces'),
      '@/mocks': resolve(__dirname, '../../packages/gauss/src/mocks'),
      '@/utils': resolve(__dirname, '../../packages/gauss/src/utils'),
      '@': resolve(__dirname, '.'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    passWithNoTests: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['**/__tests__/**/*.{ts,tsx}', '**/*.{test,spec}.{ts,tsx}'],
    css: {
      modules: {
        classNameStrategy: 'non-scoped',
      },
    },
  },
})
