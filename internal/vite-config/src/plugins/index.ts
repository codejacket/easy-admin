import iconify from '@easy/iconify'
import i18n from '@intlify/unplugin-vue-i18n/vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'
import { visualizer } from 'rollup-plugin-visualizer'
import autoImport from 'unplugin-auto-import/vite'
import dts from 'unplugin-dts/vite'
import components from 'unplugin-vue-components/vite'
import type { PluginOption } from 'vite'
import inspect from 'vite-plugin-inspect'
import { VitePWA as pwa } from 'vite-plugin-pwa'
import devtools from 'vite-plugin-vue-devtools'
import setup from 'vite-plugin-vue-setup-extend'

import { getPwaDefaultConfig } from '../utils/default'
import disableDevtool from './disable-devtool'
import printConsole from './print-console'

type PluginConfig<T extends (...args: any) => any> = Parameters<T> | boolean

export interface LoadPluginConfig {
  // 核心 Vue 官方插件
  vue?: PluginConfig<typeof vue>
  jsx?: PluginConfig<typeof jsx>
  // Vue 语法扩展
  setup?: PluginConfig<typeof setup>
  // 国际化
  i18n?: PluginConfig<typeof i18n>
  // 图标
  iconify?: PluginConfig<typeof iconify>
  // 开发工具
  devtools?: PluginConfig<typeof devtools>
  inspect?: PluginConfig<typeof inspect>
  // 打印控制台
  printConsole?: PluginConfig<typeof printConsole>
  // 禁用开发工具
  disableDevtool?: PluginConfig<typeof disableDevtool>
  // 打包分析
  visualizer?: PluginConfig<typeof visualizer>
  // 类型声明
  dts?: PluginConfig<typeof dts>
  // PWA 插件
  pwa?: PluginConfig<typeof pwa>
  // 自动导入
  autoImport?: PluginConfig<typeof autoImport>
  components?: PluginConfig<typeof components>
}

const options: Record<string, (...args: any[]) => any> = {
  vue,
  jsx,
  setup,
  i18n,
  iconify,
  devtools,
  inspect,
  printConsole,
  disableDevtool,
  visualizer,
  dts,
  pwa,
  autoImport,
  components,
}

const defaultPluginConfig: LoadPluginConfig = {
  vue: [],
  jsx: [],
  setup: [],
  i18n: [],
  iconify: [{
    iconPath: 'src/assets/svg',
  }],
  devtools: [],
  inspect: [],
  printConsole: [{
    after: (chalk) => {
      return chalk.green('🎯 Easy-Admin 启动成功')
    },
  }],
  disableDevtool: [],
  visualizer: [],
  dts: [],
  pwa: [getPwaDefaultConfig()],
  autoImport: [{
    imports: ['vue', 'pinia'],
    dts: './auto-imports.d.ts',
  }],
  components: [],
}

async function loadPlugins(config: LoadPluginConfig): Promise<PluginOption[]> {
  return Object.entries(config)
    .filter(([_, val]) => Boolean(val))
    .map(([key, val]) => {
      const pluginKey = key as keyof typeof options
      if (val === true) {
        const args = defaultPluginConfig[key as keyof LoadPluginConfig]
        return options[pluginKey]!(...args as any[])
      } else if (Array.isArray(val)) {
        return options[pluginKey]!(...val)
      }
    })
}

async function loadDefaultApplicationPlugins() {
  return await loadPlugins({
    vue: true,
    jsx: true,
    devtools: true,
    inspect: true,
    printConsole: true,
    visualizer: true,
    autoImport: [{
      imports: ['vue', 'pinia'],
      dts: './auto-imports.d.ts',
    }],
  })
}

async function loadDefaultLibraryPlugins() {
  return await loadPlugins({
    vue: true,
    jsx: true,
  })
}

export {
  loadPlugins,
  loadDefaultApplicationPlugins,
  loadDefaultLibraryPlugins
}
