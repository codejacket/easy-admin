import { withInstall, type SFCWithInstall } from '../../utils'
import TabPane from './src/index.vue'

export * from './src'

export const ETabPane: SFCWithInstall<typeof TabPane> = withInstall(TabPane)
