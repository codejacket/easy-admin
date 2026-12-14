import { mergeConfig } from 'vite'
import type { UserConfig, ConfigEnv } from 'vite'

import { loadDefaultApplicationPlugins } from '../plugins'
import { resolvePath } from '../utils'
import { getCommonDefaultConfig } from '../utils/default'

async function defineApplicationConfig(config: UserConfig, env: ConfigEnv): Promise<UserConfig> {
  const { command } = env

  const applicationConfig: UserConfig = {
    server: {
      host: true,
      warmup: {
        // 预热文件
        clientFiles: [
          './index.html',
          './src/{views,layouts,router,store,api}/*',
        ],
      },
    },
    build: {
      rolldownOptions: {
        output: {
          assetFileNames: '[ext]/[name]-[hash].[ext]',
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'jse/index-[name]-[hash].js',
          minify: command === 'build'
            ? {
              compress: {
                dropDebugger: true,
              },
            }
            : false,
        },
      },
      target: 'es2015',
    },
    resolve: {
      alias: {
        '@': resolvePath('./src'),
      },
      // 自动补全的扩展名
      extensions: ['.js', '.ts', '.vue'],
    },
    plugins: config.plugins ? [] : await loadDefaultApplicationPlugins()
  }

  return mergeConfig(
    mergeConfig(
      await getCommonDefaultConfig(),
      applicationConfig
    ),
    config
  )
}

export { defineApplicationConfig }
