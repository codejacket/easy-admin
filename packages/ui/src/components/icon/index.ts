import { withInstall, type SFCWithInstall } from '../../utils'
import Icon from './src/index.vue'

export * from './src'

export const EIcon: SFCWithInstall<typeof Icon> = withInstall(Icon)
