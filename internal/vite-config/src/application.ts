import type { ProxyOptions } from 'vite-plus'
import path from 'node:path'
import { defineConfig } from 'vite-plus'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'

export interface ApplicationOptions {
  port?: number
  proxy?: Record<string, string | ProxyOptions>
}

export function defineApplicationConfig(options: ApplicationOptions = {}) {
  const { port = 3000, proxy } = options
  const cwd = process.cwd()
  const root = path.resolve(cwd, '../..')

  return defineConfig({
    plugins: [vue(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(cwd, './src'),
        '@tabtab/ui': path.resolve(root, 'packages/ui/src'),
        '@tabtab/utils': path.resolve(root, 'packages/utils/src'),
      },
    },
    server: {
      port,
      host: true,
      proxy,
    },
    optimizeDeps: {
      exclude: ['@tabtab/ui', '@tabtab/utils', '@tabtab/styles'],
    },
  })
}
