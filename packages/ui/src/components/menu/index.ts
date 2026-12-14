import { withInstall, type SFCWithInstall } from '../../utils'
import Menu from './src/index.vue'

export * from './src'

export const EMenu: SFCWithInstall<typeof Menu> = withInstall(Menu)
