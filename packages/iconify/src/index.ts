import * as path from 'node:path'
import { fileURLToPath } from 'node:url'

import { resolvePath } from '@easy/node-utils'
import type { IconifyJSON } from '@iconify/vue'
import type { Plugin } from 'vite'

import { loadLocalIconify } from './load'

export interface PluginIconifyOptions {
  iconPath?: string  // 加载图标的目录
  enableBuiltIn?: boolean  // 是否需要内置的图标
}

export default function (options: PluginIconifyOptions): Plugin {
  const {
    iconPath,
    enableBuiltIn = true
  } = options

  const virtualId = 'virtual:iconify'
  const collections: IconifyJSON[] = []

  // 加载内置的图标
  if (enableBuiltIn) {
    const __dirname = path.dirname(fileURLToPath(import.meta.url))
    collections.push(...loadLocalIconify(path.resolve(__dirname, 'assets/svg')))
  }

  // 加载自定义的图标
  if (iconPath) {
    collections.push(...loadLocalIconify(resolvePath(iconPath)))
  }

  return {
    name: 'vite-plugin-iconify',
    resolveId(id: string) {
      if (id === virtualId) {
        return id
      }
    },
    load(id: string) {
      if (id === virtualId) {
        return `export default ${JSON.stringify(collections)}`
      }
    }
  }
}
