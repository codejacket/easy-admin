import { withInstall, type SFCWithInstall } from '../../utils'
import DropdownPanel from './src/index.vue'

export * from './src'

export const EDropdownPanel: SFCWithInstall<typeof DropdownPanel> = withInstall(DropdownPanel)
