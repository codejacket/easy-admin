import { EasyComponentType, EasyComponentResolver, EasyPluginResolver } from '@easy/ui/resolver'
import { defineConfig, loadPlugins, resolvePath } from '@easy/vite-config'
import unocss from 'unocss/vite'

export default defineConfig(async () => {
  return {
    server: {
      port: 8082,
      open: true,
    },
    plugins: [
      ...await loadPlugins({
        vue: true,
        jsx: true,
        i18n: [{
          include: [resolvePath('./src/**/locales/*.json')],
        }],
        iconify: [{
          iconPath: 'src/assets/svg',
        }],
        devtools: true,
        inspect: true,
        printConsole: [{
          before: (chalk) => {
            // https://patorjk.com/software/taag/#p=display&f=Slant&t=HSOJ-Admin%0A&x=none&v=4&h=1&w=80&we=false
            const banner = [
              '     ______                            ___        __            _      ',
              '    / ____/____ _ _____ __  __        /   |  ____/ /____ ___   (_)____ ',
              '   / __/  / __ `// ___// / / /______ / /| | / __  // __ `__ \\ / // __ \\',
              '  / /___ / /_/ /(__  )/ /_/ //_____// ___ |/ /_/ // / / / / // // / / /',
              ' /_____/ \\__,_//____/ \\__, /       /_/  |_|\\__,_//_/ /_/ /_//_//_/ /_/ ',
              '                     /____/                                            ',
              '',
            ].join('\n')
            return [
              chalk.hex('#4772f5')(banner),
              chalk.green('  🚀 HSOJ 启动成功')
            ].join('\n')
          }
        }],
        visualizer: true,
        autoImport: [{
          imports: [
            'vue', 'pinia', 'vue-router',
            EasyPluginResolver()
          ],
          dts: './auto-imports.d.ts',
        }],
        components: [{
          resolvers: [
            EasyComponentResolver()
          ],
          types: [
            EasyComponentType,
          ]
        }],
      }),
      unocss()
    ],
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/assets/style/mixin.scss" as *;`,
        },
      },
    },
    optimizeDeps: {
      exclude: ['@easy/ui'],
    },
    resolve: {
      alias: {
        '@store': resolvePath('./src/store/modules'),
      }
    },
  }
})
