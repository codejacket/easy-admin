import { withInstall, type SFCWithInstall } from '../../utils'
import ConfigProvider from './src/index.vue'

export * from './src'

export const EConfigProvider: SFCWithInstall<typeof ConfigProvider> = withInstall(ConfigProvider)
