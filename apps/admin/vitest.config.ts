import { fileURLToPath } from 'node:url'

import { resolveConfig } from '@easy/vite-config'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'

import viteConfig from './vite.config'

export default defineConfig(async (env) => {
  const baseConfig = await resolveConfig(viteConfig, env)
  return mergeConfig(baseConfig, {
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
    }
  })
})
