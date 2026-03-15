import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  dts: true,
  clean: true,
  deps: {
    neverBundle: ['vite', '@vitejs/plugin-vue', '@tailwindcss/vite', 'vite-plus'],
  },
  target: 'esnext',
})
