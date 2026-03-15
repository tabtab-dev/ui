import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  dts: true,
  clean: true,
  deps: {
    neverBundle: [
      '@clack/prompts',
      '@manypkg/get-packages',
      'chalk',
      'consola',
      'execa',
      'find-up',
      'picocolors',
    ],
  },
  target: 'esnext',
  shims: true,
})
