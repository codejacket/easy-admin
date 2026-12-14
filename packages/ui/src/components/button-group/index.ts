import { withInstall, type SFCWithInstall } from '../../utils'
import ButtonGroup from './src/index.vue'

export * from './src'

export const EButtonGroup: SFCWithInstall<typeof ButtonGroup> = withInstall(ButtonGroup)
