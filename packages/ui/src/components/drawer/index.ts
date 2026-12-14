import { withInstall, type SFCWithInstall } from '../../utils'
import Drawer from './src/index.vue'

export * from './src'

export const EDrawer: SFCWithInstall<typeof Drawer> = withInstall(Drawer)
