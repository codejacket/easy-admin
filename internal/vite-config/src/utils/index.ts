import { loadEnv } from 'vite'
import type { ConfigEnv, UserConfigExport } from 'vite'
import { parseLoadedEnv } from 'vite-plugin-env-parse'

export { resolvePath } from '@easy/node-utils'

export function resolveConfig(config: UserConfigExport, env: ConfigEnv) {
  return unwrap(config, env)
}

export function unwrap(value: any, ...args: any[]) {
  return typeof value === 'function' ? value(...args) : value
}

export function loadAndParseEnv(...args: Parameters<typeof loadEnv>) {
  return parseLoadedEnv(loadEnv(...args))
}
