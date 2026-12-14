import { withInstall, type SFCWithInstall } from '../../utils'
import Table from './src/index.vue'

export * from './src'

export const ETable: SFCWithInstall<typeof Table> = withInstall(Table)
