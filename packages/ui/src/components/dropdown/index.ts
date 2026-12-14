import { withInstall, type SFCWithInstall } from '../../utils'
import Dropdown from './src/index.vue'

export * from './src'

export const EDropdown: SFCWithInstall<typeof Dropdown> = withInstall(Dropdown)
