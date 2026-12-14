import type { UserConfig } from 'vite'
import type { Options as PwaOptions } from 'vite-plugin-pwa'

async function getCommonDefaultConfig(): Promise<UserConfig> {
  return {
    build: {
      // 超过 2MB 再警告
      chunkSizeWarningLimit: 2000,
      // 不报告压缩后的大小
      reportCompressedSize: false,
      // 不生成源码映射
      sourcemap: false,
    },
  }
}

function getPwaDefaultConfig(): Partial<PwaOptions> {
  return {
    injectRegister: false,
    workbox: {
      globPatterns: [],
    },
    manifest: {
      description: 'Easy-Admin',
      icons: [
        {
          sizes: '192x192',
          src: 'https://easy-admin.cn/source/pwa-icon-192.png',
          type: 'image/png',
        },
        {
          sizes: '512x512',
          src: 'https://easy-admin.cn/source/pwa-icon-512.png',
          type: 'image/png',
        },
      ],
      name: `Easy-Admin`,
      short_name: `Easy-Admin`,
      display: 'standalone',
      start_url: '/',
      theme_color: '#ffffff',
    },
  }
}

export {
  getCommonDefaultConfig,
  getPwaDefaultConfig
}
