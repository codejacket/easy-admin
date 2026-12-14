import { provideGlobalConfig } from 'element-plus'
import type { App, Plugin } from 'vue'

import type { ConfigProviderProps } from '../components/config-provider'

interface ConfigProviderContext extends ConfigProviderProps { }

export function makeInstaller(plugins: Plugin[] = []) {
  return {
    install(app: App, options?: ConfigProviderContext) {
      plugins.forEach((plugin) => app.use(plugin))
      if (options) {
        provideGlobalConfig(options, app, true)
      }
    }
  }
}
