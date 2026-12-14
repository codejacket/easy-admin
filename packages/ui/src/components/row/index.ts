import { withInstall, type SFCWithInstall } from '../../utils'
import Row from './src/index.vue'

export * from './src'

export const ERow: SFCWithInstall<typeof Row> = withInstall(Row)
