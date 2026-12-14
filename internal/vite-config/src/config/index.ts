import { existsSync } from 'node:fs'
import { join } from 'node:path'

import { defineConfig as viteDefineConfig } from 'vite'
import type { ConfigEnv, UserConfigExport } from 'vite'

import { resolveConfig } from '../utils'
import { defineApplicationConfig } from './application'
import { defineLibraryConfig } from './library'

export type ProjectType = 'application' | 'library' | 'auto'

function defineConfig(config: UserConfigExport, type: ProjectType = 'auto'): UserConfigExport {
  // 根据包是否存在 index.html,自动判断类型
  let projectType = type
  if (projectType === 'auto') {
    const htmlPath = join(process.cwd(), 'index.html')
    projectType = existsSync(htmlPath) ? 'application' : 'library'
  }
  return viteDefineConfig(async (userConfigCtx: ConfigEnv) => {
    // 解析配置
    const resolvedConfig = await resolveConfig(config, userConfigCtx)
    // 根据配置是否存在 application 或 library, 自动判断类型
    switch (projectType) {
      case 'application':
        return defineApplicationConfig(resolvedConfig, userConfigCtx)
      case 'library':
        return defineLibraryConfig(resolvedConfig, userConfigCtx)
      default:
        throw new Error(`UnSupported project type: ${projectType}`)
    }
  })
}

export { defineConfig }
