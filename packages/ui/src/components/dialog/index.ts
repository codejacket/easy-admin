import { withInstall, type SFCWithInstall } from '../../utils'
import Dialog from './src/index.vue'

export * from './src'

export const EDialog: SFCWithInstall<typeof Dialog> = withInstall(Dialog)
