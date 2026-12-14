import { withInstall, type SFCWithInstall } from '../../utils'
import Scope from './src/index.vue'

export * from './src'

export const EScope: SFCWithInstall<typeof Scope> = withInstall(Scope)
