import { withInstall, type SFCWithInstall } from '../../utils'
import Tabs from './src/index.vue'

export * from './src'

export const ETabs: SFCWithInstall<typeof Tabs> = withInstall(Tabs)
